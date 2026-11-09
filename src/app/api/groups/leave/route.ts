import { getMongoClient } from "@/lib/mongoConnect"
import { ObjectId } from "mongodb"
import { type NextRequest, NextResponse } from "next/server"
import { resolveIdentity } from "@/lib/identityServer"

export async function POST(request: NextRequest) {
  try {
    const identity = await resolveIdentity()
    if (!identity) {
      return NextResponse.json(
        { success: false, error: "Authentication required. Please sign in to leave groups." },
        { status: 401 }
      )
    }
    if (!identity.authenticated) {
      return NextResponse.json(
        { success: false, error: "Authentication required. Please sign in to leave groups." },
        { status: 401 }
      )
    }

    const { groupId } = await request.json()
    const uid = identity.user._id.toString()

    if (!groupId) {
      return NextResponse.json(
        { success: false, error: "Group ID is required" },
        { status: 400 }
      )
    }

    const db = await getMongoClient()
    const groups = db.collection("groups")

    const group = await groups.findOne({ _id: new ObjectId(groupId) })

    if (!group) {
      return NextResponse.json(
        { success: false, error: "Group not found" },
        { status: 404 }
      )
    }

    const isMember = group.members?.some((m: any) => m.id === uid)

    if (!isMember) {
      return NextResponse.json(
        { success: false, error: "User is not a member of this group" },
        { status: 400 }
      )
    }

    await groups.updateOne(
      { _id: new ObjectId(groupId) },
      { $pull: { members: { id: uid } } as any }
    )

    return NextResponse.json({
      success: true,
      message: "Left group successfully",
    })
  } catch (error) {
    console.error("Error leaving group:", error)
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    )
  }
}
