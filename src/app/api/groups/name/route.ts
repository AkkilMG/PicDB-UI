import { getMongoClient } from "@/lib/mongoConnect"
import { ObjectId } from "mongodb"
import { type NextRequest, NextResponse } from "next/server"
import { resolveIdentity } from "@/lib/identityServer"

export async function GET() {
  try {
    const identity = await resolveIdentity()
    if (!identity) {
      return NextResponse.json({ success: false, error: "Authentication required. Please sign in first." }, { status: 401 })
    }
    if (!identity.authenticated) {
      return NextResponse.json({ success: false, error: "Authentication required. Please sign in first." }, { status: 401 })
    }

    return NextResponse.json({
      success: true,
      data: {
        id: identity.user._id.toString(),
        name: identity.user.username,
      },
    })
  } catch (error) {
    console.error("Error fetching group username:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const identity = await resolveIdentity()
    if (!identity) {
      return NextResponse.json({ success: false, error: "Authentication required. Please sign in first." }, { status: 401 })
    }
    if (!identity.authenticated) {
      return NextResponse.json({ success: false, error: "Authentication required. Please sign in first." }, { status: 401 })
    }

    const { groupId, name } = await request.json()

    if (!groupId || !name) {
      return NextResponse.json({ success: false, error: "Group ID and name are required" }, { status: 400 })
    }

    const db = await getMongoClient()
    const groups = db.collection("groups")
    const result = await groups.findOne({
      _id: new ObjectId(groupId),
      "members.id": identity.user._id.toString(),
    })
    if (!result) {
      return NextResponse.json({ success: false, error: "Group not found" }, { status: 404 })
    }
    await groups.updateOne({ _id: new ObjectId(groupId) }, { $set: { name } })
    return NextResponse.json({
      success: true,
      message: "Group name updated successfully",
    })
  } catch (error) {
    console.error("Error updating group name:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}
