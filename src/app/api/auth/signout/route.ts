import { NextRequest, NextResponse } from "next/server";
import { clearSession } from "@/auth";

/**
 * POST /api/auth/signout
 *
 * Clears the local PikDB session cookie AND returns a redirect URL to the
 * Arkynox auth server's global-logout endpoint. When the client navigates the
 * browser there, the auth-domain session cookie is sent automatically,
 * revoking all refresh tokens across every Arkynox platform.
 *
 * Flow:
 *   1. Clear local PikDB session cookie
 *   2. Return auth server's signout URL with redirect back to PikDB
 *   3. Client redirects browser → auth server revokes everything → redirects back
 */
export async function POST(request: NextRequest) {
  await clearSession();

  let body: { callbackUrl?: string } = {};
  try {
    body = await request.json();
  } catch {
    // Body is optional.
  }

  const callbackUrl = body.callbackUrl || "/";

  // Build the auth server's global-logout URL.
  const authServerUrl =
    process.env.AUTH_SERVER_URL || "https://auth.arkynox.com";
  const appOrigin = new URL(request.url).origin;
  const redirectBack = `${appOrigin}${callbackUrl}`;
  const signoutUrl = `${authServerUrl}/api/auth/signout?redirect=${encodeURIComponent(redirectBack)}`;

  return NextResponse.json({ url: callbackUrl, redirectUrl: signoutUrl });
}
