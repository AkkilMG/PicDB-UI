import { AUTH_SERVER_URL, AUTH_CLIENT_ID } from "@/config/env.config";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@/config/env.config";

/**
 * Client-side auth helpers — these point to the centralized auth server
 * at auth.arkynox.com instead of local NextAuth routes.
 */

/**
 * Verify a JWT token and return the userId.
 * Kept for backward compatibility with API routes that read
 * the `token` cookie directly.
 */
export async function verifyToken(token: string): Promise<string | null> {
  try {
    const decoded = jwt.verify(token, JWT_SECRET!) as jwt.JwtPayload & { userId?: string };
    return decoded.userId || null;
  } catch {
    return null;
  }
}

/**
 * Generate a JWT token for a userId.
 * Kept for backward compatibility.
 */
export function generateToken(userId: string): string {
  return jwt.sign({ userId }, JWT_SECRET!, { expiresIn: "12h" });
}

export interface EmailMethods {
  valid: boolean;
  message?: string;
  providers: string[];
  hasPassword: boolean;
}

/**
 * Check whether an email has existing auth methods on the auth server.
 */
export async function getEmailMethods(email: string, which: number): Promise<EmailMethods> {
  try {
    const response = await fetch(`${AUTH_SERVER_URL}/api/v1/auth/verify-email`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, which }),
    });

    const data = await response.json();
    return {
      valid: !!data.valid,
      message: data.message,
      providers: Array.isArray(data.providers) ? data.providers : [],
      hasPassword: !!data.hasPassword,
    };
  } catch (error) {
    console.log("Error verifying email:", error);
    return {
      valid: false,
      message: "An error occurred while verifying your email",
      providers: [],
      hasPassword: false,
    };
  }
}

export async function verifyEmail(email: string, which: number): Promise<boolean> {
  const data = await getEmailMethods(email, which);
  return data.valid;
}

/**
 * Redirect the user to the auth server's sign-in page.
 */
export function redirectToSignIn(callbackUrl: string = "/dashboard"): void {
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const redirectUri = `${origin}/api/v1/auth/callback`;
  const url = new URL("/signin", AUTH_SERVER_URL);
  url.searchParams.set("client_id", AUTH_CLIENT_ID);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("state", callbackUrl);
  window.location.href = url.toString();
}

/**
 * Redirect the user to the auth server's sign-up page.
 */
export function redirectToSignUp(callbackUrl: string = "/dashboard"): void {
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const redirectUri = `${origin}/api/v1/auth/callback`;
  const url = new URL("/signup", AUTH_SERVER_URL);
  url.searchParams.set("client_id", AUTH_CLIENT_ID);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("state", callbackUrl);
  window.location.href = url.toString();
}

/**
 * Start a sign-in / account-link with a specific identity provider (e.g. Google).
 *
 * Routes through the local `/signin` page, which builds the full OAuth authorize
 * request (response_type, scope, redirect_uri) that the auth server expects and
 * forwards the `provider` hint. Building a bare auth-server URL here (without
 * response_type/scope) made the server fall back to its generic sign-in screen
 * instead of starting the chosen provider.
 */
export function redirectToProvider(provider: string, callbackUrl: string = "/dashboard"): void {
  const params = new URLSearchParams({ callbackUrl, provider });
  window.location.href = `/signin?${params.toString()}`;
}

/**
 * Redirect to the auth server's sign-in page with the guest tab active.
 * Opens the legacy PikDB guest flow (username lookup → claim/pass).
 */
export function redirectToGuestSignIn(callbackUrl: string = "/dashboard"): void {
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const redirectUri = `${origin}/api/v1/auth/callback`;
  const url = new URL("/signin", AUTH_SERVER_URL);
  url.searchParams.set("client_id", AUTH_CLIENT_ID);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("state", callbackUrl);
  url.searchParams.set("guest", "1");
  window.location.href = url.toString();
}
