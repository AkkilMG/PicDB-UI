import { NextResponse } from "next/server";
import { buildPublicIdentity, resolveIdentity } from "@/lib/identityServer";
import { getIdentityUsage } from "@/lib/userServer";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const identity = await resolveIdentity();
    if (!identity) {
      return NextResponse.json({ identity: null });
    }

    const usage = await getIdentityUsage(identity.user._id);
    return NextResponse.json({ identity: buildPublicIdentity(identity, usage) });
  } catch (error) {
    console.error("Failed to resolve identity:", error);
    return NextResponse.json({ error: "Failed to resolve identity." }, { status: 500 });
  }
}
