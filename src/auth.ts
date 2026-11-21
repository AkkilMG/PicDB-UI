import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@/config/env.config";
import { findIdentityById, type UserIdentity } from "@/lib/userServer";

/**
 * Session shape — compatible with the previous NextAuth session.
 * `session.user` carries the fields that the rest of the app depends on.
 */
export interface SessionUser {
  id: string;
  email?: string | null;
  name?: string | null;
  image?: string | null;
  role: string;
  isDeveloper: boolean;
  accountType: string;
  username: string | null;
  usernameNormalized: string | null;
  status: string;
}

export interface Session {
  user: SessionUser;
  expires: string;
}

export interface JwtPayload {
  userId: string;
  email?: string;
  name?: string;
  image?: string;
  role: string;
  isDeveloper: boolean;
  accountType: string;
  username: string | null;
  usernameNormalized: string | null;
  status: string;
  /** Session id — ties the JWT to a row in the `sessions` registry. */
  jti?: string;
  iat: number;
  exp: number;
}

const SESSION_COOKIE = "session";
// Weekly sessions, matching the centralized auth server's 7-day session.
const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

/**
 * Read and verify the session JWT from the `session` cookie.
 * Returns `null` when there is no cookie, it is invalid, or the user
 * cannot be found in the database.
 */
export async function auth(): Promise<Session | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  let payload: JwtPayload;
  try {
    payload = jwt.verify(token, JWT_SECRET!) as JwtPayload;
  } catch {
    return null;
  }

  // Verify the user still exists in the database.
  const user = await findIdentityById(payload.userId);
  if (!user) return null;
  if (user.status === "banned") return null;

  // Enforce session revocation: a session force-revoked from Settings (here or
  // on Arkynox Auth) is rejected. Imported lazily to keep the Mongo driver off
  // the bare token-verify path. Fail-open on unknown/unregistered sessions.
  if (payload.jti) {
    const { isSessionRevoked } = await import("@/lib/sessions");
    if (await isSessionRevoked(payload.jti)) return null;
  }

  return {
    user: {
      id: payload.userId,
      email: user.email || payload.email || null,
      name: user.name || payload.name || null,
      image: user.image || payload.image || null,
      role: user.role || payload.role || "user",
      isDeveloper: user.isDeveloper === true,
      accountType: user.accountType || payload.accountType || "account",
      username: user.username || payload.username || null,
      usernameNormalized: user.usernameNormalized || payload.usernameNormalized || null,
      status: user.status || payload.status || "active",
    },
    expires: new Date(payload.exp * 1000).toISOString(),
  };
}

/**
 * Sign a session JWT and return it.
 */
export function signSessionToken(user: UserIdentity, jti?: string): string {
  const payload: Omit<JwtPayload, "iat" | "exp"> = {
    userId: user._id.toString(),
    email: user.email || undefined,
    name: user.name || undefined,
    image: user.image || undefined,
    role: user.role || "user",
    isDeveloper: user.isDeveloper === true,
    accountType: user.accountType || "account",
    username: user.username || null,
    usernameNormalized: user.usernameNormalized || null,
    status: user.status || "active",
    ...(jti ? { jti } : {}),
  };

  return jwt.sign(payload, JWT_SECRET!, { expiresIn: SESSION_MAX_AGE });
}

/**
 * Set the session cookie on the response.
 */
export async function setSessionCookie(token: string): Promise<void> {
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

/**
 * Clear the session cookie.
 */
export async function clearSession(): Promise<void> {
  try {
    const store = await cookies();
    store.delete(SESSION_COOKIE);
  } catch {
    // Cookies can only be cleared in a mutable request context.
  }
}

/**
 * Verify a session token without hitting the database.
 * Useful for middleware where DB calls are expensive.
 */
export function verifySessionToken(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET!) as JwtPayload;
  } catch {
    return null;
  }
}
