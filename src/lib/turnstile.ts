import { createHmac } from "node:crypto";
import { cookies } from "next/headers";
import type { NextRequest, NextResponse } from "next/server";
import { TURNSTILE_SECRET_KEY, TURNSTILE_TICKET_SECRET } from "@/config/env.config";
import { resolveRequestMeta } from "@/lib/requestContext";

const COOKIE_NAME = "turnstile_ok";
const TICKET_TTL_MS = 30 * 60 * 1000; // 30 minutes

export type TurnstileAction =
  | "signup"
  | "signin"
  | "verify-email"
  | "group-create"
  | "group-join"
  | "testimonial-submit"
  | "report-submit";

interface TicketPayload {
  action: string;
  exp: number;
  ipHash: string;
}

function signTicket(payload: TicketPayload): string {
  const data = JSON.stringify(payload);
  const hmac = createHmac("sha256", TURNSTILE_TICKET_SECRET).update(data).digest("hex");
  return `${Buffer.from(data).toString("base64url")}.${hmac}`;
}

function verifyTicket(ticket: string): TicketPayload | null {
  const [b64, hmac] = ticket.split(".");
  if (!b64 || !hmac) return null;
  const data = Buffer.from(b64, "base64url").toString("utf8");
  const expected = createHmac("sha256", TURNSTILE_TICKET_SECRET).update(data).digest("hex");
  if (expected !== hmac) return null;
  try {
    const payload = JSON.parse(data) as TicketPayload;
    if (payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

async function hashIp(ip: string): Promise<string> {
  const { createHash } = await import("node:crypto");
  return createHash("sha256").update(ip).digest("hex").slice(0, 16);
}

/**
 * Verify a Cloudflare Turnstile token with the siteverify API.
 * Returns true if the challenge was solved successfully.
 */
export async function verifyTurnstileToken(
  token: string,
  action?: string,
  remoteip?: string
): Promise<boolean> {
  if (!TURNSTILE_SECRET_KEY) {
    // In dev without a secret, treat all tokens as valid to avoid blocking devs.
    if (process.env.NODE_ENV !== "production") return true;
    return false;
  }
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret: TURNSTILE_SECRET_KEY,
        response: token,
        ...(action ? { action } : {}),
        ...(remoteip ? { remoteip } : {}),
      }).toString(),
    });
    const data = await res.json();
    return data.success === true;
  } catch {
    return false;
  }
}

/**
 * Issue a short-lived signed ticket cookie after successful Turnstile verification.
 */
export async function issueTurnstileTicket(
  response: NextResponse,
  action: TurnstileAction,
  ip: string
): Promise<void> {
  const ipHash = await hashIp(ip);
  const payload: TicketPayload = {
    action,
    exp: Date.now() + TICKET_TTL_MS,
    ipHash,
  };
  const ticket = signTicket(payload);
  response.cookies.set(COOKIE_NAME, ticket, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: Math.floor(TICKET_TTL_MS / 1000),
  });
}

/**
 * Check whether the request carries a valid, unexpired ticket for the given action.
 * If not, the caller should require a fresh Turnstile token.
 */
export async function hasValidTurnstileTicket(
  req: NextRequest,
  action: TurnstileAction
): Promise<boolean> {
  const ticket = (await cookies()).get(COOKIE_NAME)?.value;
  if (!ticket) return false;
  const payload = verifyTicket(ticket);
  if (!payload || payload.action !== action) return false;
  const meta = await resolveRequestMeta(req);
  const ipHash = await hashIp(meta.ip);
  if (payload.ipHash !== ipHash) return false;
  return true;
}

/**
 * Extract the Turnstile token from the request body (JSON or FormData).
 */
export async function extractTurnstileToken(req: NextRequest): Promise<string | null> {
  const ct = req.headers.get("content-type") || "";
  if (ct.includes("application/json")) {
    const body = await req.clone().json().catch(() => null);
    return typeof body?.turnstileToken === "string" ? body.turnstileToken : null;
  }
  if (ct.includes("multipart/form-data")) {
    const form = await req.clone().formData().catch(() => null);
    const val = form?.get("turnstileToken");
    return typeof val === "string" ? val : null;
  }
  return null;
}

/**
 * High-level guard: if the request has a valid ticket cookie, allow it.
 * Otherwise, require a Turnstile token in the body and verify it.
 * Returns { ok: true } or { ok: false, error: string }.
 */
export async function requireHuman(
  req: NextRequest,
  action: TurnstileAction
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (await hasValidTurnstileTicket(req, action)) {
    return { ok: true };
  }
  const token = await extractTurnstileToken(req);
  if (!token) {
    return { ok: false, error: "Human verification required" };
  }
  const meta = await resolveRequestMeta(req);
  const valid = await verifyTurnstileToken(token, action, meta.ip);
  if (!valid) {
    return { ok: false, error: "Human verification failed" };
  }
  return { ok: true };
}
