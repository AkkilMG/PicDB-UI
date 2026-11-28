import { NextRequest, NextResponse } from "next/server";
import { consumeDeviceToken } from "@/lib/authTokens";
import { findIdentityById } from "@/lib/userServer";
import { setSessionCookie } from "@/auth";
import { createSession } from "@/lib/sessions";
import { getRequestMeta } from "@/lib/requestContext";

/**
 * POST /api/v1/auth/device-token
 *
 * Redeems a device pairing token and creates a local session.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const token = typeof body?.token === "string" ? body.token.trim() : "";

    if (!token) {
      return NextResponse.json({ error: "Pairing token is required." }, { status: 400 });
    }

    const userId = await consumeDeviceToken(token);
    if (!userId) {
      return NextResponse.json({ error: "Invalid or expired pairing token." }, { status: 401 });
    }

    const user = await findIdentityById(userId);
    if (!user) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    if (user.status === "banned") {
      return NextResponse.json({ error: "Account is banned." }, { status: 403 });
    }

    // Sign and set the session cookie, tracked in the session registry.
    const meta = await getRequestMeta(request);
    const sessionToken = await createSession(user, meta);
    await setSessionCookie(sessionToken);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to redeem device pairing token:", error);
    return NextResponse.json({ error: "Failed to redeem pairing token." }, { status: 500 });
  }
}
