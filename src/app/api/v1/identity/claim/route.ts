import { NextRequest, NextResponse } from "next/server";
import { findSessionUser } from "@/lib/identityServer";
import { clearGuestSession, readGuestSession } from "@/lib/guestSession";
import { mergeGuestIntoAccount } from "@/lib/userServer";
import { recordSecurityContext } from "@/lib/securityAudit";
import { getRequestMeta } from "@/lib/requestContext";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const account = await findSessionUser();
    if (!account) {
      return NextResponse.json({ error: "Sign in before claiming guest data." }, { status: 401 });
    }

    const guestSession = await readGuestSession();
    if (!guestSession?.id || guestSession.id === account._id.toString()) {
      return NextResponse.json({ merged: false });
    }

    const result = await mergeGuestIntoAccount(guestSession.id, account._id);
    if (result.merged) {
      await clearGuestSession();
      const meta = await getRequestMeta(request);
      await recordSecurityContext(account._id, meta);
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Failed to claim guest identity:", error);
    return NextResponse.json({ error: "Failed to claim guest data." }, { status: 500 });
  }
}
