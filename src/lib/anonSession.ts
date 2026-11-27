import {
  randomBytes,
  createHmac,
  createCipheriv,
  createDecipheriv,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { cookies } from "next/headers";
import { JWT_SECRET, TOKEN_AUTH_IDENTITY } from "@/config/env.config";

/**
 * Anonymous (no-login) session — a deliberately separate model from the
 * Arkynox guest/account system.
 *
 * A non-authenticated visitor is identified by THREE encrypted cookies that are
 * all derived from one random `anonId` but hold different values and
 * cross-verify each other:
 *
 *   px_id   — AES-256-GCM( { id, iat, exp } )           → carries the id
 *   px_bind — AES-256-GCM( HMAC_B(id) )                 → binding token
 *   px_chk  — AES-256-GCM( HMAC_C(id | HMAC_B(id)) )    → chains id + binding
 *
 * On read we decrypt px_id to recover `id`, then recompute the binding and
 * check tokens from that id and compare them (in constant time) against the
 * decrypted px_bind / px_chk values. Any missing, tampered, or mixed-and-matched
 * token fails verification, so the triple cannot be forged without the server
 * secret and the three cookies cannot be used independently.
 *
 * These cookies never grant access to the dashboard: the anonymous id is not
 * resolved by `resolveIdentity`, so a visitor's uploads only surface once they
 * sign in and the anonymous library is merged into their account.
 */

export const ANON_ID_COOKIE = "px_id";
export const ANON_BIND_COOKIE = "px_bind";
export const ANON_CHECK_COOKIE = "px_chk";

const ANON_SESSION_TTL_MS = 365 * 24 * 60 * 60 * 1000; // 1 year

const SECRET = TOKEN_AUTH_IDENTITY || JWT_SECRET || "";

// Distinct 32-byte keys derived from the server secret. One for AES-256-GCM
// encryption, two for the HMAC-derived binding/check tokens.
const ENC_KEY = SECRET ? scryptSync(SECRET, "pikdb-anon-enc-v1", 32) : Buffer.alloc(0);
const MAC_KEY_B = SECRET ? scryptSync(SECRET, "pikdb-anon-bind-v1", 32) : Buffer.alloc(0);
const MAC_KEY_C = SECRET ? scryptSync(SECRET, "pikdb-anon-chk-v1", 32) : Buffer.alloc(0);

interface AnonPayload {
  id: string;
  iat: number;
  exp: number;
}

function encrypt(plain: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", ENC_KEY, iv);
  const ciphertext = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return [
    iv.toString("base64url"),
    ciphertext.toString("base64url"),
    tag.toString("base64url"),
  ].join(".");
}

function decrypt(token: string | null | undefined): string | null {
  if (!token) return null;
  const [ivPart, ctPart, tagPart] = token.split(".");
  if (!ivPart || !ctPart || !tagPart) return null;
  try {
    const decipher = createDecipheriv("aes-256-gcm", ENC_KEY, Buffer.from(ivPart, "base64url"));
    decipher.setAuthTag(Buffer.from(tagPart, "base64url"));
    const plain = Buffer.concat([
      decipher.update(Buffer.from(ctPart, "base64url")),
      decipher.final(),
    ]);
    return plain.toString("utf8");
  } catch {
    return null;
  }
}

function hmac(key: Buffer, value: string): string {
  return createHmac("sha256", key).update(value).digest("base64url");
}

function bindingToken(id: string): string {
  return hmac(MAC_KEY_B, id);
}

function checkToken(id: string): string {
  return hmac(MAC_KEY_C, `${id}|${bindingToken(id)}`);
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

/** Create a fresh random anonymous id (distinct namespace from Mongo ObjectIds). */
export function createAnonId(): string {
  return randomBytes(16).toString("hex");
}

/** Build the three related-but-different encrypted tokens for an anonymous id. */
export function buildAnonTokens(id: string): {
  idToken: string;
  bindToken: string;
  checkToken: string;
} {
  const now = Date.now();
  const payload: AnonPayload = { id, iat: now, exp: now + ANON_SESSION_TTL_MS };
  return {
    idToken: encrypt(JSON.stringify(payload)),
    bindToken: encrypt(bindingToken(id)),
    checkToken: encrypt(checkToken(id)),
  };
}

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: ANON_SESSION_TTL_MS / 1000,
};

/** Persist (or refresh) the three anonymous session cookies. */
export async function setAnonSession(id: string): Promise<void> {
  if (!SECRET) throw new Error("TOKEN_AUTH_IDENTITY or JWT_SECRET must be configured");
  const { idToken, bindToken, checkToken: chk } = buildAnonTokens(id);
  const store = await cookies();
  store.set(ANON_ID_COOKIE, idToken, COOKIE_OPTIONS);
  store.set(ANON_BIND_COOKIE, bindToken, COOKIE_OPTIONS);
  store.set(ANON_CHECK_COOKIE, chk, COOKIE_OPTIONS);
}

/**
 * Read and verify the anonymous session. Returns the anonymous id only when all
 * three tokens decrypt, are unexpired, and cross-verify; otherwise null.
 */
export async function readAnonSession(): Promise<string | null> {
  if (!SECRET) return null;
  const store = await cookies();
  const idToken = store.get(ANON_ID_COOKIE)?.value;
  const bindTokenRaw = store.get(ANON_BIND_COOKIE)?.value;
  const checkTokenRaw = store.get(ANON_CHECK_COOKIE)?.value;
  if (!idToken || !bindTokenRaw || !checkTokenRaw) return null;

  const idPlain = decrypt(idToken);
  if (!idPlain) return null;

  let payload: AnonPayload;
  try {
    payload = JSON.parse(idPlain) as AnonPayload;
  } catch {
    return null;
  }
  if (!payload?.id || typeof payload.id !== "string") return null;
  if (typeof payload.exp !== "number" || payload.exp < Date.now()) return null;

  const bindPlain = decrypt(bindTokenRaw);
  const checkPlain = decrypt(checkTokenRaw);
  if (!bindPlain || !checkPlain) return null;

  // Cross-verify: the binding and check tokens must match what this id produces.
  if (!safeEqual(bindPlain, bindingToken(payload.id))) return null;
  if (!safeEqual(checkPlain, checkToken(payload.id))) return null;

  return payload.id;
}

/** Remove the anonymous session cookies (e.g. after the uploads are claimed). */
export async function clearAnonSession(): Promise<void> {
  try {
    const store = await cookies();
    store.delete(ANON_ID_COOKIE);
    store.delete(ANON_BIND_COOKIE);
    store.delete(ANON_CHECK_COOKIE);
  } catch {
    // Cookies can only be mutated in a request context; ignore otherwise.
  }
}
