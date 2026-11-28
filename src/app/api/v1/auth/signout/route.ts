import { NextRequest, NextResponse } from "next/server";
import { auth, clearSession } from "@/auth";
import { revokeAllSessions } from "@/lib/sessions";

/**
 * POST /api/v1/auth/signout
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
  // Revoke this user's PikDB sessions before clearing the cookie, so a global
  // sign-out also drops every tracked device from the registry.
  try {
    const session = await auth();
    if (session?.user?.id) {
      await revokeAllSessions(session.user.id);
    }
  } catch {
    // Non-fatal: still clear the cookie and hand back the auth signout URL.
  }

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
  const signoutUrl = `${authServerUrl}/api/v1/auth/signout?redirect=${encodeURIComponent(redirectBack)}`;

  return NextResponse.json({ url: callbackUrl, redirectUrl: signoutUrl });
}
