import { NextRequest, NextResponse } from "next/server";
import { getMongoClient } from "@/lib/mongoConnect";
import { getLibraryDoc, computeTotalBytes, resolveLibraryPrincipal } from "@/lib/libraryServer";
import { ImageEntry, LibraryDoc, MAX_IMAGE_SIZE_BYTES } from "@/lib/types";
import { hasUsername } from "@/lib/identityServer";
import { enforceIdentity } from "@/lib/enforcement";
import { storageLimitFor } from "@/lib/quotas";

function validFolder(folder: unknown): folder is string {
  return typeof folder === "string" && folder.startsWith("://");
}

// POST - add image metadata to the current identity's library
export async function POST(request: NextRequest) {
  const principal = await resolveLibraryPrincipal();
  if (!principal) {
    return NextResponse.json({ success: false, error: "Choose a username first" }, { status: 401 });
  }
  // Signed-in / guest identities must have a username and pass enforcement;
  // anonymous visitors skip both (they have no account to restrict).
  if (!principal.isAnon) {
    if (!hasUsername(principal.user!)) {
      return NextResponse.json({ success: false, error: "Choose a username first" }, { status: 409 });
    }
    const enforcement = await enforceIdentity(principal.user!._id, "upload");
    if (!enforcement.allowed) {
      return NextResponse.json(
        { success: false, error: enforcement.message, code: enforcement.code },
        { status: 403 }
      );
    }
  }

  const userId = principal.key;

  try {
    const body = await request.json();
    const { id, link, view, title, size, type, folder } = body;

    if (!id || !link || !title || typeof size !== "number" || !type) {
      return NextResponse.json({ success: false, error: "Invalid image payload" }, { status: 400 });
    }
    if (size > MAX_IMAGE_SIZE_BYTES) {
      return NextResponse.json({ success: false, error: "Image exceeds the 65MB per-file limit" }, { status: 400 });
    }
    if (folder !== undefined && !validFolder(folder)) {
      return NextResponse.json({ success: false, error: "Invalid folder path" }, { status: 400 });
    }

    const entry: ImageEntry = {
      id,
      link,
      view: view || "",
      title,
      size,
      type,
      createdOn: new Date().toISOString(),
      favorite: false,
      folder: folder || "://",
      deleted: false,
    };

    const db = await getMongoClient();
    const doc = await getLibraryDoc(userId);
    if (doc.images.some((img) => img.id === id)) {
      return NextResponse.json({ success: true, duplicate: true });
    }

    const limitBytes = storageLimitFor(principal.accountType);
    if (limitBytes !== null && doc.totalStoredBytes + size > limitBytes) {
      return NextResponse.json(
        {
          success: false,
          error: `Guest storage limit reached (${Math.round(limitBytes / (1024 * 1024))} MB). Sign in for unlimited storage.`,
          code: "QUOTA_EXCEEDED",
        },
        { status: 403 }
      );
    }

    const images = [...doc.images, entry];
    await db.collection<LibraryDoc>("library").updateOne(
      { _id: userId },
      { $set: { images, totalStoredBytes: computeTotalBytes(images), updatedAt: new Date() } }
    );

    return NextResponse.json({ success: true, image: entry });
  } catch (error) {
    console.error("Error adding library item:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}

// PATCH - update an image (favorite toggle, folder move)
export async function PATCH(request: NextRequest) {
  const principal = await resolveLibraryPrincipal();
  if (!principal) {
    return NextResponse.json({ success: false, error: "Choose a username first" }, { status: 401 });
  }
  const userId = principal.key;

  try {
    const { id, favorite, folder, title } = await request.json();
    if (!id) {
      return NextResponse.json({ success: false, error: "Image id is required" }, { status: 400 });
    }
    if (folder !== undefined && !validFolder(folder)) {
      return NextResponse.json({ success: false, error: "Invalid folder path" }, { status: 400 });
    }
    if (title !== undefined) {
      if (
        typeof title !== "string" ||
        !title.trim() ||
        title.trim().length > 180 ||
        title !== title.trim() ||
        /[\u0000-\u001f]/.test(title)
      ) {
        return NextResponse.json({ success: false, error: "Invalid image title" }, { status: 400 });
      }
    }

    const db = await getMongoClient();
    const doc = await getLibraryDoc(userId);
    const images = doc.images.map((img) => {
      if (img.id !== id) return img;
      const next = { ...img };
      if (typeof favorite === "boolean") next.favorite = favorite;
      if (folder !== undefined) next.folder = folder;
      if (title !== undefined) next.title = title;
      return next;
    });

    await db.collection<LibraryDoc>("library").updateOne(
      { _id: userId },
      { $set: { images, updatedAt: new Date() } }
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error updating library item:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}

// DELETE - soft delete (move to trash). Size still counts toward totalStoredBytes.
export async function DELETE(request: NextRequest) {
  const principal = await resolveLibraryPrincipal();
  if (!principal) {
    return NextResponse.json({ success: false, error: "Choose a username first" }, { status: 401 });
  }
  const userId = principal.key;

  try {
    const { id } = await request.json();
    if (!id) {
      return NextResponse.json({ success: false, error: "Image id is required" }, { status: 400 });
    }

    const db = await getMongoClient();
    const doc = await getLibraryDoc(userId);
    const images = doc.images.map((img) =>
      img.id === id ? { ...img, deleted: true, deletedOn: new Date().toISOString() } : img
    );

    await db.collection<LibraryDoc>("library").updateOne(
      { _id: userId },
      { $set: { images, updatedAt: new Date() } }
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting library item:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}

// PUT - restore from trash (restore: true) or purge permanently (purge: true)
export async function PUT(request: NextRequest) {
  const principal = await resolveLibraryPrincipal();
  if (!principal) {
    return NextResponse.json({ success: false, error: "Choose a username first" }, { status: 401 });
  }
  const userId = principal.key;

  try {
    const { id, restore, purge } = await request.json();
    if (!id) {
      return NextResponse.json({ success: false, error: "Image id is required" }, { status: 400 });
    }

    const db = await getMongoClient();
    const doc = await getLibraryDoc(userId);
    let images: ImageEntry[];

    if (purge) {
      images = doc.images.filter((img) => img.id !== id);
    } else if (restore) {
      images = doc.images.map((img) =>
        img.id === id ? { ...img, deleted: false, deletedOn: undefined } : img
      );
    } else {
      return NextResponse.json({ success: false, error: "Specify restore or purge" }, { status: 400 });
    }

    await db.collection<LibraryDoc>("library").updateOne(
      { _id: userId },
      { $set: { images, totalStoredBytes: computeTotalBytes(images), updatedAt: new Date() } }
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error updating library item:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
