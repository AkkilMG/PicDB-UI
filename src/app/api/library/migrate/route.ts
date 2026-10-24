import { NextRequest, NextResponse } from "next/server";
import { getMongoClient } from "@/lib/mongoConnect";
import { getLibraryIdentity, getLibraryDoc, computeTotalBytes } from "@/lib/libraryServer";
import { ImageEntry, LibraryDoc, MAX_IMAGE_SIZE_BYTES } from "@/lib/types";
import { storageLimitFor } from "@/lib/quotas";
import { enforceIdentity } from "@/lib/enforcement";

interface LocalImage {
  id: string;
  link: string;
  view?: string;
  title: string;
  size: number;
  type?: string;
  createdOn?: string;
  favorite?: boolean;
  deleted?: boolean;
  deletedOn?: string;
  folder?: string;
}

// POST - one-time import of localStorage links + trash into the current library
export async function POST(request: NextRequest) {
  const identity = await getLibraryIdentity();
  if (!identity) {
    return NextResponse.json({ success: false, error: "Choose a username first" }, { status: 401 });
  }

  const enforcement = await enforceIdentity(identity.user._id, "upload");
  if (!enforcement.allowed) {
    return NextResponse.json(
      { success: false, error: enforcement.message, code: enforcement.code },
      { status: 403 }
    );
  }

  const userId = identity.user._id.toString();

  try {
    const { links, trash } = await request.json();
    if (!Array.isArray(links) && !Array.isArray(trash)) {
      return NextResponse.json({ success: false, error: "Invalid payload" }, { status: 400 });
    }

    const existing = await getLibraryDoc(userId);
    const existingIds = new Set(existing.images.map((img) => img.id));

    const toEntry = (raw: LocalImage, deleted: boolean): ImageEntry | null => {
      if (!raw || typeof raw.id !== "string" || typeof raw.size !== "number") return null;
      if (raw.size > MAX_IMAGE_SIZE_BYTES) return null;
      if (existingIds.has(raw.id)) return null;
      return {
        id: raw.id,
        link: raw.link || "",
        view: raw.view || "",
        title: raw.title || "untitled",
        size: raw.size,
        type: raw.type || "image/jpeg",
        createdOn: raw.createdOn || new Date().toISOString(),
        favorite: !!raw.favorite,
        folder: typeof raw.folder === "string" && raw.folder.startsWith("://") ? raw.folder : "://",
        deleted,
        deletedOn: raw.deletedOn,
      };
    };

    const imported: ImageEntry[] = [];
    for (const raw of (Array.isArray(links) ? links : []) as LocalImage[]) {
      const entry = toEntry(raw, false);
      if (entry) imported.push(entry);
    }
    for (const raw of (Array.isArray(trash) ? trash : []) as LocalImage[]) {
      const entry = toEntry(raw, true);
      if (entry) imported.push(entry);
    }

    const images = [...existing.images, ...imported];
    const totalStoredBytes = computeTotalBytes(images);
    const limitBytes = storageLimitFor(identity.accountType);
    if (limitBytes !== null && totalStoredBytes > limitBytes) {
      return NextResponse.json(
        {
          success: false,
          error: `Guest storage limit reached (${Math.round(limitBytes / (1024 * 1024))} MB). Sign in for unlimited storage.`,
          code: "QUOTA_EXCEEDED",
        },
        { status: 403 }
      );
    }

    await getMongoClient().then((db) =>
      db.collection<LibraryDoc>("library").updateOne(
        { _id: userId },
        { $set: { images, totalStoredBytes, updatedAt: new Date() } }
      )
    );

    return NextResponse.json({ success: true, imported: imported.length });
  } catch (error) {
    console.error("Error migrating library:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
