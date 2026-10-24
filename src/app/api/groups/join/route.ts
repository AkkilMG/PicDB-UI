import { GroupDocument } from "@/lib/models"
import { getMongoClient } from "@/lib/mongoConnect"
import { type NextRequest, NextResponse } from "next/server"
import { buildPublicIdentity, hasUsername, resolveIdentity } from "@/lib/identityServer"
import { enforceIdentity } from "@/lib/enforcement"
import { getIdentityUsage } from "@/lib/userServer"
import bcrypt from "bcrypt";

export async function POST(request: NextRequest) {
  try {
    const identity = await resolveIdentity()
    if (!identity) {
      return NextResponse.json({ success: false, error: "Sign in or choose a username to join groups" }, { status: 401 })
    }
    if (!hasUsername(identity.user)) {
      return NextResponse.json({ success: false, error: "Choose a username first" }, { status: 409 })
    }

    const enforcement = await enforceIdentity(identity.user._id, "group")
    if (!enforcement.allowed) {
      return NextResponse.json({ success: false, error: enforcement.message, code: enforcement.code }, { status: 403 })
    }

    const { code, password } = await request.json()
    const username = identity.user.username as string
    const uid = identity.user._id.toString()

    if (!code || !password || typeof password !== "string") {
      return NextResponse.json({ success: false, error: "Code and password are required" }, { status: 400 })
    }
    
    const db = await getMongoClient();
    const groups = db.collection<GroupDocument>("groups")

    const group = await groups.findOne({ code })

    if (!group) {
      return NextResponse.json({ success: false, error: "Group not found" }, { status: 404 })
    }

    const storedPassword = group.password as string;
    const validPassword = await bcrypt.compare(password, storedPassword).catch(() => storedPassword === password);
    if (!validPassword) {
      return NextResponse.json({ success: false, error: "Invalid password" }, { status: 401 })
    }

    const existingMember = group.members.find((m) => m.id === uid)

    if (!existingMember) {
      await groups.updateOne(
        { code },
        { $push: { members: { id: uid, username, joinedAt: new Date(), } } as any },
      )
    } else {
      await groups.updateOne(
        { code, "members.id": uid },
        { $set: { "members.$.username": username } as any }
      )
    }

    const usage = await getIdentityUsage(identity.user._id)
    return NextResponse.json({
      success: true,
      groupId: group._id,
      identity: buildPublicIdentity(identity, usage),
    })
  } catch (error) {
    console.error("Error joining group:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}
