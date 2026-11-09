import { getMongoClient } from "@/lib/mongoConnect";
import { type NextRequest, NextResponse } from "next/server";
import { resolveIdentity } from "@/lib/identityServer";

// C1 hotfix: require auth + return only the caller's own groups + never leak
// password hashes. The previous version accepted any userId and returned the
// bcrypt hash + group join codes for every group the id belonged to — a
// critical IDOR + credential-exposure bug.
export async function GET(_request: NextRequest) {
  try {
    const identity = await resolveIdentity();
    if (!identity) {
      return NextResponse.json({ success: false, error: "Authentication required. Please sign in first." }, { status: 401 });
    }
    if (!identity.authenticated) {
      return NextResponse.json({ success: false, error: "Authentication required. Please sign in first." }, { status: 401 });
    }

    const uid = identity.user._id.toString();
    const db = await getMongoClient();
    const groups = db.collection<any>("groups");

    const userGroups = await groups
      .find({ "members.id": uid })
      .project({ password: 0 })
      .toArray();

    const groupsResponse = userGroups.map((group: any) => ({
      id: group._id?.toString?.(),
      name: group.name,
      code: group.code,
      joinedAt:
        group.members?.find?.((m: any) => m.id === uid)?.joinedAt?.toISOString?.() ||
        group.createdAt?.toISOString?.() ||
        new Date().toISOString(),
      lastActivity:
        group.messages?.length > 0
          ? group.messages[group.messages.length - 1].timestamp?.toISOString?.()
          : group.createdAt?.toISOString?.(),
      memberCount: group.members?.length || 0,
      messageCount: group.messages?.length || 0,
    }));

    return NextResponse.json({ success: true, groups: groupsResponse });
  } catch (error) {
    console.error("Error fetching user groups:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
