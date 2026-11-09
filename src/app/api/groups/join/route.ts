import { GroupDocument } from "@/lib/models";
import { getMongoClient } from "@/lib/mongoConnect";
import { type NextRequest, NextResponse } from "next/server";
import { buildPublicIdentity, hasUsername, resolveIdentity } from "@/lib/identityServer";
import { enforceIdentity } from "@/lib/enforcement";
import { getIdentityUsage } from "@/lib/userServer";
import bcrypt from "bcrypt";
import { checkRateLimit } from "@/lib/rateLimit";
import { getRequestMeta } from "@/lib/requestContext";
import { recordSecurityEvent } from "@/lib/securityEvents";
import { requireHuman, issueTurnstileTicket } from "@/lib/turnstile";

export async function POST(request: NextRequest) {
  try {
    const identity = await resolveIdentity();
    if (!identity) {
      return NextResponse.json({ success: false, error: "Authentication required. Please sign in to join groups." }, { status: 401 });
    }
    if (!identity.authenticated) {
      return NextResponse.json({ success: false, error: "Authentication required. Please sign in to join groups." }, { status: 401 });
    }
    if (!hasUsername(identity.user)) {
      return NextResponse.json({ success: false, error: "Choose a username first" }, { status: 409 });
    }

    const enforcement = await enforceIdentity(identity.user._id, "group");
    if (!enforcement.allowed) {
      return NextResponse.json({ success: false, error: enforcement.message, code: enforcement.code }, { status: 403 });
    }

    // Rate-limit join attempts per user to defeat password + code brute force.
    const meta = await getRequestMeta(request);
    const uid = identity.user._id.toString();
    const rl = await checkRateLimit(`group:join:user:${uid}`, 10, 60 * 1000, { failOpen: false });
    if (!rl.allowed) {
      await recordSecurityEvent({
        userId: uid,
        type: "group.join.rate_limited",
        ip: meta.ip,
        meta: { endpoint: "/api/groups/join" },
      });
      return NextResponse.json(
        { success: false, error: "Too many join attempts. Try again in a minute." },
        { status: 429, headers: { "Retry-After": String(Math.ceil(rl.windowMs / 1000)) } }
      );
    }

    // Turnstile human verification.
    const human = await requireHuman(request, "group-join");
    if (!human.ok) {
      return NextResponse.json({ success: false, error: human.error }, { status: 403 });
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ success: false, error: "Invalid payload" }, { status: 400 });
    }

    // H4 hotfix: enforce strict string types to prevent NoSQL operator injection.
    const { code, password } = body as Record<string, unknown>;
    if (typeof code !== "string" || typeof password !== "string" || !code || !password) {
      return NextResponse.json({ success: false, error: "Code and password are required" }, { status: 400 });
    }
    // Code is a 6-char uppercase+digit alphanumeric token; reject anything else.
    if (!/^[A-Z0-9]{1,16}$/.test(code)) {
      return NextResponse.json({ success: false, error: "Invalid code format" }, { status: 400 });
    }

    const db = await getMongoClient();
    const groups = db.collection<GroupDocument>("groups");
    const group = await groups.findOne({ code });

    if (!group) {
      return NextResponse.json({ success: false, error: "Group not found" }, { status: 404 });
    }

    const storedPassword = group.password as string;
    // H5 hotfix: never fall back to a plaintext compare — bcrypt.compare
    // returning any error means the stored value is not a valid bcrypt hash.
    let validPassword = false;
    try {
      validPassword = await bcrypt.compare(password, storedPassword);
    } catch {
      validPassword = false;
    }
    if (!validPassword) {
      await recordSecurityEvent({
        userId: uid,
        type: "group.join.invalid_password",
        ip: meta.ip,
        meta: { groupId: group._id.toString() },
      });
      return NextResponse.json({ success: false, error: "Invalid password" }, { status: 401 });
    }

    const existingMember = group.members.find((m) => m.id === uid);

    if (!existingMember) {
      await groups.updateOne(
        { code },
        { $push: { members: { id: uid, username: identity.user.username as string, joinedAt: new Date() } } as any }
      );
    } else {
      await groups.updateOne(
        { code, "members.id": uid },
        { $set: { "members.$.username": identity.user.username } as any }
      );
    }

    const usage = await getIdentityUsage(identity.user._id);
    const res = NextResponse.json({
      success: true,
      groupId: group._id,
      identity: buildPublicIdentity(identity, usage),
    });
    await issueTurnstileTicket(res, "group-join", meta.ip);
    return res;
  } catch (error) {
    console.error("Error joining group:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
