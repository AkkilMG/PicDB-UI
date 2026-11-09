import { getMongoClient } from "@/lib/mongoConnect";
import { NextRequest, NextResponse } from "next/server";
import { resolveIdentity, hasUsername } from "@/lib/identityServer";

export async function GET(request: NextRequest) {
  try {
    const identity = await resolveIdentity();
    if (!identity) {
      return NextResponse.json({ success: false, error: "Authentication required. Please sign in first." }, { status: 401 });
    }
    if (!identity.authenticated) {
      return NextResponse.json({ success: false, error: "Authentication required. Please sign in first." }, { status: 401 });
    }
    if (!hasUsername(identity.user)) {
      return NextResponse.json({ success: false, error: "Choose a username first" }, { status: 409 });
    }

    const uid = identity.user._id.toString();
    const db = await getMongoClient();
    const group = db.collection<any>("groups");
    const groupInfo = await group
      .aggregate([{ $match: { "members.id": uid } }])
      .toArray();

    // H8 hotfix: never send the bcrypt password hash to the client. The UI
    // never uses it, and it was previously feeding the C1 IDOR chain.
    const groups = groupInfo.map((g: any) => ({
      id: g._id.toString(),
      name: g.name,
      code: g.code,
      joinedAt:
        g.members.find((m: any) => m.id === uid)?.joinedAt?.toISOString?.() ||
        g.createdAt?.toISOString?.() ||
        new Date().toISOString(),
      lastActivity:
        g.messages?.length > 0
          ? g.messages[g.messages.length - 1].timestamp?.toISOString?.() || g.createdAt?.toISOString?.()
          : g.createdAt?.toISOString?.(),
      memberCount: g.members?.length || 0,
      messageCount: g.messages?.length || 0,
    }));
    return NextResponse.json({ success: true, groups }, { status: 200 });
  } catch (error) {
    console.error("Error fetching group:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
