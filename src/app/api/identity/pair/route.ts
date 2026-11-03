import { NextRequest, NextResponse } from "next/server";
import { resolveIdentity, hasUsername } from "@/lib/identityServer";
import { generateDeviceToken, listDeviceTokens, deleteDeviceToken } from "@/lib/authTokens";
import { enforceIdentity } from "@/lib/enforcement";
import { getRequestMeta } from "@/lib/requestContext";
import { checkRateLimit } from "@/lib/rateLimit";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const identity = await resolveIdentity();
    if (!identity) {
      return NextResponse.json({ error: "Sign in to view tokens." }, { status: 401 });
    }

    const tokens = await listDeviceTokens(identity.user._id.toString());
    return NextResponse.json({ tokens });
  } catch (error) {
    console.error("Failed to list device tokens:", error);
    return NextResponse.json({ error: "Failed to list tokens." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const identity = await resolveIdentity();
    if (!identity) {
      return NextResponse.json({ error: "Sign in to pair a device." }, { status: 401 });
    }
    if (!hasUsername(identity.user)) {
      return NextResponse.json({ error: "Choose a username first." }, { status: 409 });
    }

    const meta = await getRequestMeta(request);
    const limit = await checkRateLimit(`identity:pair:${identity.user._id}`, 5, 60_000);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Too many pairing attempts. Please try again shortly." },
        { status: 429 }
      );
    }

    const enforcement = await enforceIdentity(identity.user._id, "account");
    if (!enforcement.allowed) {
      return NextResponse.json(
        { error: enforcement.message, code: enforcement.code },
        { status: 403 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const expiresIn = typeof body?.expiresIn === "string" ? body.expiresIn : undefined;
    const name = typeof body?.name === "string" ? body.name.trim() : undefined;

    const { token, tokenId, expiresAt } = await generateDeviceToken(identity.user._id.toString(), meta.ip, expiresIn, name);
    const pairUrl = new URL("/link-device", request.nextUrl.origin);
    pairUrl.searchParams.set("token", token);

    return NextResponse.json({
      token,
      tokenId,
      expiresAt: expiresAt.toISOString(),
      expiresInSeconds: Math.round((expiresAt.getTime() - Date.now()) / 1000),
      pairUrl: pairUrl.toString(),
    });
  } catch (error) {
    console.error("Failed to generate device pairing token:", error);
    return NextResponse.json({ error: "Failed to generate pairing token." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const identity = await resolveIdentity();
    if (!identity) {
      return NextResponse.json({ error: "Sign in to delete tokens." }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Token ID is required." }, { status: 400 });
    }

    const deleted = await deleteDeviceToken(identity.user._id.toString(), id);
    if (!deleted) {
      return NextResponse.json({ error: "Token not found." }, { status: 404 });
    }

    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("Failed to delete device token:", error);
    return NextResponse.json({ error: "Failed to delete token." }, { status: 500 });
  }
}
