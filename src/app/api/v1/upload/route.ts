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
import {
  readAnonSession,
  setAnonSession,
  createAnonId,
} from "@/lib/anonSession";
import { ANON_STORAGE_LIMIT_BYTES } from "@/lib/anonServer";

const QUOTA_SIGN_IN_HINT =
  "Sign in with a full account (Google, GitHub, Zoho or email) for unlimited storage.";

/** Forward the file to the pikdb storage API. */
async function forwardToStorage(
  file: File,
  password: string,
  securedRequested: boolean
): Promise<
  | { ok: true; data: any }
  | { ok: false; status: number; error: string }
> {
  const uploadFormData = new FormData();
  uploadFormData.append("file", file, file.name);
  if (password) {
    uploadFormData.append("password", password);
    if (securedRequested) uploadFormData.append("secured", "true");
  }

  try {
    const response = await axios.post("https://api.pikdb.com/upload", uploadFormData, {
      headers: { "Content-Type": "multipart/form-data" },
      timeout: 5 * 60 * 1000, // 5 minutes
    });
    const data = response.data;
    if (!data?.success) {
      return {
        ok: false,
        status: response.status || 500,
        error: data?.message || "Upload failed on storage server",
      };
    }
    return { ok: true, data };
  } catch (err: any) {
    console.error("PikDB upload failed:", err?.message || err);
    return { ok: false, status: 502, error: "Storage server is unavailable. Please try again." };
  }
}

/** Build the stored image metadata entry from a pikdb upload response. */
function buildEntry(file: File, fileSize: number, pikdbData: any): ImageEntry {
  return {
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
    secured: !!pikdbData.secured,
    ...(pikdbData.secured && pikdbData.surl ? { secure: pikdbData.surl } : {}),
  };
}

// POST /api/v1/upload — server-side upload proxy
// Receives a file from the client, forwards it to the pikdb storage API,
// then saves the resulting image metadata to the uploader's library.
//
// Uploading is free and requires no sign-in: a visitor with no identity is
// transparently given an anonymous session (three encrypted, cross-verifying
// cookies) and their uploads are stored against a separate anonymous record,
// up to a cumulative 100 MB cap. Those uploads become visible in the dashboard
// only after the visitor signs in, when they are merged into the account.
export async function POST(request: NextRequest) {
  try {
    // 1. Resolve a signed-in / guest identity (null for anonymous visitors).
    const identity = await getLibraryIdentity();

    // 2. Parse and validate the incoming file (shared by both paths).
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    if (!file) {
      return NextResponse.json({ success: false, error: "No file provided" }, { status: 400 });
    }

    const fileSize = typeof file.size === "number" ? file.size : 0;
    if (fileSize <= 0) {
      return NextResponse.json({ success: false, error: "File is empty" }, { status: 400 });
    }
    if (fileSize > MAX_IMAGE_SIZE_BYTES) {
      return NextResponse.json(
        { success: false, error: "File exceeds the 65 MB per-file limit" },
        { status: 413 }
      );
    }

    const rawPassword = formData.get("password");
    const password = typeof rawPassword === "string" ? rawPassword : "";
    const securedRequested = ["1", "true", "yes", "on"].includes(
      String(formData.get("secured") || "").toLowerCase()
    );

    // Password protection is a full-account feature. Reject it for anonymous and
    // guest uploaders server-side (the client also hides/disables the control).
    const canSecure = identity?.accountType === "account";
    if (securedRequested && !canSecure) {
      return NextResponse.json(
        {
          success: false,
          error: "Password-protected uploads require a full account. Please sign in.",
          code: "SECURE_REQUIRES_ACCOUNT",
        },
        { status: 403 }
      );
    }
    // Effective secure params — never forward a password for non-account uploads.
    const effPassword = canSecure ? password : "";
    const effSecured = canSecure ? securedRequested : false;

    // 3a. Anonymous path — no login. Auto-provision an anonymous session and
    //     store the upload against a separate anonymous record.
    if (!identity) {
      let anonId = await readAnonSession();
      if (!anonId) anonId = createAnonId();

      const db = await getMongoClient();
      const anonDoc = await getLibraryDoc(anonId);
      if (anonDoc.totalStoredBytes + fileSize > ANON_STORAGE_LIMIT_BYTES) {
        // Refresh the session so the already-stored uploads remain claimable.
        await setAnonSession(anonId);
        return NextResponse.json(
          {
            success: false,
            error: `Storage limit reached (${Math.round(
              ANON_STORAGE_LIMIT_BYTES / (1024 * 1024)
            )} MB). ${QUOTA_SIGN_IN_HINT}`,
            code: "UPLOAD_QUOTA_EXCEEDED",
          },
          { status: 403 }
        );
      }

      const upload = await forwardToStorage(file, effPassword, effSecured);
      if (!upload.ok) {
        return NextResponse.json(
          { success: false, error: upload.error },
          { status: upload.status }
        );
      }

      const entry = buildEntry(file, fileSize, upload.data);
      if (!anonDoc.images.some((img) => img.id === entry.id)) {
        const images = [...anonDoc.images, entry];
        await db.collection<LibraryDoc>("library").updateOne(
          { _id: anonId },
          { $set: { images, totalStoredBytes: computeTotalBytes(images), updatedAt: new Date() } }
        );
      }
      // (Re)issue the encrypted cookies so the session persists / refreshes.
      await setAnonSession(anonId);

      return NextResponse.json({
        success: true,
        id: upload.data.id,
        durl: upload.data.durl,
        vurl: upload.data.vurl,
        surl: upload.data.surl || null,
        passwordProtected: !!upload.data.passwordProtected,
        secured: !!upload.data.secured,
        anonymous: true,
      });
    }

    // 3b. Identity path — signed-in or guest users.
    if (!hasUsername(identity.user)) {
      return NextResponse.json(
        { success: false, error: "Choose a username first" },
        { status: 409 }
      );
    }

    // Enforce identity — reject banned / upload-blocked accounts.
    const enforcement = await enforceIdentity(identity.user._id, "upload");
    if (!enforcement.allowed) {
      return NextResponse.json(
        { success: false, error: enforcement.message, code: enforcement.code },
        { status: 403 }
      );
    }

    // Check quota before uploading.
    const userId = identity.user._id.toString();
    const db = await getMongoClient();
    const doc = await getLibraryDoc(userId);
    const limitBytes = storageLimitFor(identity.accountType);

    if (limitBytes !== null && doc.totalStoredBytes + fileSize > limitBytes) {
      return NextResponse.json(
        {
          success: false,
          error: `Storage limit reached (${Math.round(
            limitBytes / (1024 * 1024)
          )} MB). ${QUOTA_SIGN_IN_HINT}`,
          code: "UPLOAD_QUOTA_EXCEEDED",
        },
        { status: 403 }
      );
    }

    const upload = await forwardToStorage(file, effPassword, effSecured);
    if (!upload.ok) {
      return NextResponse.json(
        { success: false, error: upload.error },
        { status: upload.status }
      );
    }

    const entry = buildEntry(file, fileSize, upload.data);

    // Guard against duplicate entries (race condition).
    if (!doc.images.some((img) => img.id === entry.id)) {
      const images = [...doc.images, entry];
      await db.collection<LibraryDoc>("library").updateOne(
        { _id: userId },
        { $set: { images, totalStoredBytes: computeTotalBytes(images), updatedAt: new Date() } }
      );
    }

    const usage = await getIdentityUsage(identity.user._id);
    return NextResponse.json({
      success: true,
      id: upload.data.id,
      durl: upload.data.durl,
      vurl: upload.data.vurl,
      surl: upload.data.surl || null,
      passwordProtected: !!upload.data.passwordProtected,
      secured: !!upload.data.secured,
      identity: buildPublicIdentity(identity, usage),
    });
  } catch (error) {
    console.error("Error in /api/v1/upload:", error);
    return NextResponse.json(
      { success: false, error: "Failed to upload file" },
      { status: 500 }
    );
  }
}
