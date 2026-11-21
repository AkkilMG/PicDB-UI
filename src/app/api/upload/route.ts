import { type NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { getMongoClient } from "@/lib/mongoConnect";
import { getLibraryIdentity, getLibraryDoc, computeTotalBytes } from "@/lib/libraryServer";
import { ImageEntry, LibraryDoc, MAX_IMAGE_SIZE_BYTES } from "@/lib/types";
import { hasUsername } from "@/lib/identityServer";
import { enforceIdentity } from "@/lib/enforcement";
import { storageLimitFor } from "@/lib/quotas";
import { buildPublicIdentity } from "@/lib/identityServer";
import { getIdentityUsage } from "@/lib/userServer";

// POST /api/upload — server-side upload proxy
// Receives a file from the client, forwards it to the pikdb storage API,
// then saves the resulting image metadata to the user's library.
export async function POST(request: NextRequest) {
  try {
    // 1. Resolve identity (session user or guest)
    const identity = await getLibraryIdentity();
    if (!identity) {
      return NextResponse.json(
        { success: false, error: "Choose a username first" },
        { status: 401 }
      );
    }
    if (!hasUsername(identity.user)) {
      return NextResponse.json(
        { success: false, error: "Choose a username first" },
        { status: 409 }
      );
    }

    // 2. Enforce identity — reject banned / upload-blocked accounts
    const enforcement = await enforceIdentity(identity.user._id, "upload");
    if (!enforcement.allowed) {
      return NextResponse.json(
        { success: false, error: enforcement.message, code: enforcement.code },
        { status: 403 }
      );
    }

    // 3. Parse the incoming file
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { success: false, error: "No file provided" },
        { status: 400 }
      );
    }

    const fileSize = typeof file.size === "number" ? file.size : 0;
    if (fileSize <= 0) {
      return NextResponse.json(
        { success: false, error: "File is empty" },
        { status: 400 }
      );
    }

    if (fileSize > MAX_IMAGE_SIZE_BYTES) {
      return NextResponse.json(
        { success: false, error: "File exceeds the 65 MB per-file limit" },
        { status: 413 }
      );
    }

    // 4. Check quota before uploading
    const userId = identity.user._id.toString();
    const db = await getMongoClient();
    const doc = await getLibraryDoc(userId);
    const limitBytes = storageLimitFor(identity.accountType);

    if (limitBytes !== null && doc.totalStoredBytes + fileSize > limitBytes) {
      return NextResponse.json(
        {
          success: false,
          error: `Storage limit reached (${Math.round(limitBytes / (1024 * 1024))} MB). Sign in with a full account (Google, GitHub, Zoho or email) for unlimited storage.`,
          code: "UPLOAD_QUOTA_EXCEEDED",
        },
        { status: 403 }
      );
    }

    // 5. Forward file to the pikdb storage API
    const uploadFormData = new FormData();
    uploadFormData.append("file", file, file.name);

    let pikdbResponse;
    try {
      pikdbResponse = await axios.post("https://api.pikdb.com/upload", uploadFormData, {
        headers: { "Content-Type": "multipart/form-data" },
        timeout: 5 * 60 * 1000, // 5 minutes
      });
    } catch (err: any) {
      console.error("PikDB upload failed:", err?.message || err);
      return NextResponse.json(
        { success: false, error: "Storage server is unavailable. Please try again." },
        { status: 502 }
      );
    }

    const pikdbData = pikdbResponse.data;
    if (!pikdbData?.success) {
      return NextResponse.json(
        { success: false, error: pikdbData?.message || "Upload failed on storage server" },
        { status: pikdbResponse.status || 500 }
      );
    }

    // 6. Save image metadata to the user's library
    const entry: ImageEntry = {
      id: pikdbData.id,
      link: pikdbData.durl || "",
      view: pikdbData.vurl || "",
      title: file.name,
      size: fileSize,
      type: file.type || "application/octet-stream",
      createdOn: new Date().toISOString(),
      favorite: false,
      folder: "://",
      deleted: false,
    };

    // Guard against duplicate entries (race condition)
    if (!doc.images.some((img) => img.id === entry.id)) {
      const images = [...doc.images, entry];
      await db.collection<LibraryDoc>("library").updateOne(
        { _id: userId },
        { $set: { images, totalStoredBytes: computeTotalBytes(images), updatedAt: new Date() } }
      );
    }

    // 7. Return combined result to the client
    const usage = await getIdentityUsage(identity.user._id);
    return NextResponse.json({
      success: true,
      id: pikdbData.id,
      durl: pikdbData.durl,
      vurl: pikdbData.vurl,
      passwordProtected: !!pikdbData.passwordProtected,
      identity: buildPublicIdentity(identity, usage),
    });
  } catch (error) {
    console.error("Error in /api/upload:", error);
    return NextResponse.json(
      { success: false, error: "Failed to upload file" },
      { status: 500 }
    );
  }
}
