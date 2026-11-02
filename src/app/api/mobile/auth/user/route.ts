import { NextRequest, NextResponse } from 'next/server';
import { getMongoClient } from "@/lib/mongoConnect";
import { resolveIdentity } from "@/lib/identityServer";
import { checkRateLimit } from "@/lib/rateLimit";
import { resolveRequestMeta } from "@/lib/requestContext";
import { recordSecurityEvent } from "@/lib/securityEvents";

// H3 hotfix: require auth + rate-limit + strict schema.
// Previous version wrote arbitrary JSON into the `info` collection with no
// authentication or rate limit — trivially spamable.
export async function POST(req: NextRequest) {
  try {
    const identity = await resolveIdentity();
    if (!identity) {
      return NextResponse.json({ success: false, message: "Sign in first" }, { status: 401 });
    }

    const meta = await resolveRequestMeta(req);
    const uid = identity.user._id.toString();
    const rl = await checkRateLimit(`mobile:auth:user:${uid}`, 5, 60 * 1000, { failOpen: false });
    if (!rl.allowed) {
      await recordSecurityEvent({
        userId: uid,
        type: "auth.rate_limited",
        ip: meta.ip,
        meta: { endpoint: "/api/mobile/auth/user" },
      });
      return NextResponse.json(
        { success: false, message: "Too many attempts. Try again in a minute." },
        { status: 429, headers: { "Retry-After": String(Math.ceil(rl.windowMs / 1000)) } }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ success: false, message: "Invalid payload" }, { status: 400 });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";

    if (!name) {
      return NextResponse.json({ success: false, message: "Name is required" }, { status: 400 });
    }

    const db = await getMongoClient();
    const data: Record<string, unknown> = {
      name,
      mobile: true,
      userId: uid,
      createdAt: new Date(),
    };
    if (phone) data.phone = phone;

    const info = await db.collection("info").insertOne(data);
    return NextResponse.json({ success: true, id: info.insertedId });
  } catch (error) {
    console.error("Error in mobile auth user:", error);
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 });
  }
}
