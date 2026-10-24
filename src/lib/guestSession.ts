import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { AUTH_SECRET, JWT_SECRET } from "@/config/env.config";

export const GUEST_SESSION_COOKIE = "pk_guest";
const GUEST_SESSION_TTL_MS = 365 * 24 * 60 * 60 * 1000;
const SECRET = AUTH_SECRET || JWT_SECRET || "";

interface GuestSessionPayload {
  id: string;
  username?: string;
  exp: number;
}

function signBody(body: string): string {
  return createHmac("sha256", SECRET).update(body).digest("base64url");
}

export function signGuestSession(id: string, username?: string): string {
  if (!SECRET) throw new Error("AUTH_SECRET or JWT_SECRET must be configured");
  const payload: GuestSessionPayload = {
    id,
    username,
    exp: Date.now() + GUEST_SESSION_TTL_MS,
  };
  const body = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  return `${body}.${signBody(body)}`;
}

export function verifyGuestSession(token: string | null | undefined): GuestSessionPayload | null {
  if (!SECRET || !token) return null;

  const [body, signature] = token.split(".");
  if (!body || !signature) return null;

  const expected = Buffer.from(signBody(body), "base64url");
  let provided: Buffer;
  try {
    provided = Buffer.from(signature, "base64url");
  } catch {
    return null;
  }

  if (provided.length !== expected.length || !timingSafeEqual(provided, expected)) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as GuestSessionPayload;
    if (!payload || typeof payload.id !== "string" || !payload.id) return null;
    if (typeof payload.exp !== "number" || payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function setGuestSession(id: string, username?: string): Promise<void> {
  const store = await cookies();
  store.set(GUEST_SESSION_COOKIE, signGuestSession(id, username), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: GUEST_SESSION_TTL_MS / 1000,
  });
}

export async function readGuestSession(): Promise<GuestSessionPayload | null> {
  const store = await cookies();
  return verifyGuestSession(store.get(GUEST_SESSION_COOKIE)?.value);
}

export async function clearGuestSession(): Promise<void> {
  try {
    const store = await cookies();
    store.delete(GUEST_SESSION_COOKIE);
  } catch {
    // Cookies can only be changed in a mutable request context.
  }
}
