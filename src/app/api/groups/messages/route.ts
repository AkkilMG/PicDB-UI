import { type NextRequest, NextResponse } from "next/server"
import axios from "axios"
import { getMongoClient } from "@/lib/mongoConnect"
import { ObjectId } from "mongodb"
import { buildPublicIdentity, hasUsername, resolveIdentity } from "@/lib/identityServer"
import { enforceIdentity } from "@/lib/enforcement"
import { getIdentityUsage, releaseGroupUpload, reserveGroupUpload } from "@/lib/userServer"
import { groupStorageLimitFor } from "@/lib/quotas"
import { MAX_IMAGE_SIZE_BYTES } from "@/lib/types"

export async function POST(request: NextRequest) {
  let reservation: { userId: string; size: number } | null = null;

  try {
    const identity = await resolveIdentity()
    if (!identity || !identity.authenticated) {
      return NextResponse.json({ success: false, error: "Please log in or continue as guest to share in group rooms." }, { status: 401 })
    }
    if (!hasUsername(identity.user)) {
      return NextResponse.json({ success: false, error: "Choose a username first" }, { status: 409 })
    }

    const enforcement = await enforceIdentity(identity.user._id, "group")
    if (!enforcement.allowed) {
      return NextResponse.json({ success: false, error: enforcement.message, code: enforcement.code }, { status: 403 })
    }

    const formData = await request.formData()

    const file = formData.get("file") as File
    const code = formData.get("code") as string
    const groupId = formData.get("groupId") as string
    const uid = identity.user._id.toString()
    const username = identity.user.username as string

    if (!file || !code || !groupId) {
      return NextResponse.json({ success: false, error: "File, code and groupId are required" }, { status: 400 })
    }

    const fileSize = typeof file.size === "number" ? file.size : 0
    if (fileSize <= 0) {
      return NextResponse.json({ success: false, error: "File is empty" }, { status: 400 })
    }
    if (fileSize > MAX_IMAGE_SIZE_BYTES) {
      return NextResponse.json({ success: false, error: "File exceeds the 65 MB per-file limit" }, { status: 413 })
    }

    const limitBytes = groupStorageLimitFor(identity.accountType)
    if (limitBytes !== null && fileSize > 0) {
      const reserved = await reserveGroupUpload(identity.user._id, fileSize, limitBytes)
      if (!reserved) {
        const usage = await getIdentityUsage(identity.user._id)
        return NextResponse.json(
          {
            success: false,
            error: `Group upload limit reached (${Math.round((limitBytes / (1024 * 1024)))} MB for guests). Sign in with a full account for unlimited group sharing.`,
            code: "GROUP_QUOTA_EXCEEDED",
            identity: buildPublicIdentity(identity, usage),
          },
          { status: 403 }
        )
      }
      reservation = { userId: identity.user._id.toString(), size: fileSize };
    }

    const db = await getMongoClient();
    const groupsCollection = db.collection<any>("groups")
    const group = await groupsCollection.findOne({ _id: new ObjectId(groupId), code, "members.id": uid })

    if (!group) {
      if (reservation) await releaseGroupUpload(reservation.userId, reservation.size)
      return NextResponse.json({ success: false, error: "Group not found or invalid code" }, { status: 404 })
    }

    // Upload to external service
    const uploadFormData = new FormData()
    uploadFormData.append("file", file)

    const response = await axios.post("https://api.pikdb.com/upload", uploadFormData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })

    if (response.data.success === true) {
      const newMessage = {
        id: response.data.id, imageUrl: response.data.vurl, downloadUrl: response.data.durl,
        viewUrl: response.data.vurl, uid, username, timestamp: new Date(), title: file.name, size: file.size,
      }

      await groupsCollection.updateOne(
        { _id: new ObjectId(groupId), code, "members.id": uid },
        { $push: { messages: newMessage } as any }
      );

      const usage = await getIdentityUsage(identity.user._id)
      return NextResponse.json({ success: true, identity: buildPublicIdentity(identity, usage) })
    } else {
      if (reservation) await releaseGroupUpload(reservation.userId, reservation.size)
      return NextResponse.json({ success: false, error: response.data.message }, { status: 400 })
    }
  } catch (error) {
    if (reservation) await releaseGroupUpload(reservation.userId, reservation.size)
    console.error("Error uploading image:", error)
    return NextResponse.json({ success: false, error: "Failed to upload image" }, { status: 500 })
  }
}
