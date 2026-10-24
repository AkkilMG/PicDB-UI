import { NextRequest, NextResponse } from "next/server";
import { findSessionUser, hasUsername } from "@/lib/identityServer";
import { generateDeviceToken } from "@/lib/authTokens";
import { enforceIdentity } from "@/lib/enforcement";
import { getRequestMeta } from "@/lib/requestContext";
import { checkRateLimit } from "@/lib/rateLimit";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const account = await findSessionUser();
    if (!account) {
      return NextResponse.json({ error: "Sign in to pair a device." }, { status: 401 });
    }
    if (!hasUsername(account)) {
      return NextResponse.json({ error: "Choose a username first." }, { status: 409 });
    }

    const meta = await getRequestMeta(request);
    const limit = await checkRateLimit(`identity:pair:${account._id}`, 5, 60_000);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Too many pairing attempts. Please try again shortly." },
        { status: 429 }
      );
    }

    const enforcement = await enforceIdentity(account._id, "account");
    if (!enforcement.allowed) {
      return NextResponse.json(
        { error: enforcement.message, code: enforcement.code },
        { status: 403 }
      );
    }

    const { token, expiresAt } = await generateDeviceToken(account._id.toString(), meta.ip);
    const pairUrl = new URL("/auth/link-device", request.nextUrl.origin);
    pairUrl.searchParams.set("token", token);

    return NextResponse.json({
      token,
      expiresAt: expiresAt.toISOString(),
      expiresInSeconds: Math.round((expiresAt.getTime() - Date.now()) / 1000),
      pairUrl: pairUrl.toString(),
    });
  } catch (error) {
    console.error("Failed to generate device pairing token:", error);
    return NextResponse.json({ error: "Failed to generate pairing token." }, { status: 500 });
  }
}
