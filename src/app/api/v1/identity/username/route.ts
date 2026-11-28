import { NextRequest, NextResponse } from "next/server";
import { buildPublicIdentity, resolveIdentity } from "@/lib/identityServer";
import { setGuestSession } from "@/lib/guestSession";
import { enforceIdentity } from "@/lib/enforcement";
import { validateUsername } from "@/lib/username";
import {
  findIdentityByUsername,
  getIdentityUsage,
  updateIdentityUsername,
} from "@/lib/userServer";
import { checkRateLimit } from "@/lib/rateLimit";
import { getRequestMeta } from "@/lib/requestContext";
import { recordSecurityContext } from "@/lib/securityAudit";

export const dynamic = "force-dynamic";

function isDuplicateKeyError(error: unknown): boolean {
  return typeof error === "object" && error !== null && (error as { code?: number }).code === 11000;
}

export async function PATCH(request: NextRequest) {
  try {
    const identity = await resolveIdentity();
    if (!identity) {
      return NextResponse.json({ error: "Choose a username first." }, { status: 401 });
    }

    const meta = await getRequestMeta(request);
    const limit = await checkRateLimit(`identity:username:${identity.user._id}`, 10, 60_000);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Too many username changes. Please try again shortly." },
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
    const validation = validateUsername(body?.username);
    if (!validation.ok) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const existing = await findIdentityByUsername(validation.username);
    if (existing && !existing._id.equals(identity.user._id)) {
      return NextResponse.json({ error: "This username is already taken." }, { status: 409 });
    }

    await updateIdentityUsername(identity.user._id, validation.username);

    if (identity.source === "guest") {
      await setGuestSession(identity.user._id.toString(), validation.username);
    }
    await recordSecurityContext(identity.user._id, meta);

    const refreshed = await resolveIdentity();
    if (!refreshed) {
      return NextResponse.json({ error: "Failed to refresh identity." }, { status: 500 });
    }

    const usage = await getIdentityUsage(refreshed.user._id);
    return NextResponse.json({ identity: buildPublicIdentity(refreshed, usage) });
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      return NextResponse.json({ error: "This username is already taken." }, { status: 409 });
    }
    console.error("Failed to update username:", error);
    return NextResponse.json({ error: "Failed to update username." }, { status: 500 });
  }
}
