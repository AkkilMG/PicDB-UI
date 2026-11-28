import { NextRequest, NextResponse } from "next/server";
import { getMongoClient } from "@/lib/mongoConnect";
import { getLibraryUserId, getLibraryDoc, computeTotalBytes } from "@/lib/libraryServer";
import {
  joinFolder,
  parentOf,
  folderName,
  isReservedRootFolderName,
  isValidFolderSegment,
  ROOT_FOLDER,
  LibraryDoc,
} from "@/lib/types";

interface FolderMarkerDoc {
  _id?: any;
  userId: string;
  path: string;
  name: string;
  createdAt: Date;
}

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function isValidPath(path: unknown): path is string {
  if (typeof path !== "string" || !path.startsWith("://")) return false;
  const rest = path.slice(3);
  if (rest === "") return true;
  return rest.split("/").every(isValidFolderSegment);
}

function validateFolderName(name: unknown, parent: string): string | null {
  if (typeof name !== "string") return "Invalid folder name";
  const trimmed = name.trim();
  if (!trimmed || trimmed !== name) return "Invalid folder name";
  if (!isValidFolderSegment(trimmed)) return "Invalid folder name";
  if (parent === ROOT_FOLDER && isReservedRootFolderName(trimmed)) {
    return "That name is reserved for a dashboard page";
  }
  return null;
}

// GET - list folder markers directly under a path (default root)
export async function GET(request: NextRequest) {
  const userId = await getLibraryUserId();
  if (!userId) {
    return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const path = searchParams.get("path") || ROOT_FOLDER;
    if (!isValidPath(path)) {
      return NextResponse.json({ success: false, error: "Invalid path" }, { status: 400 });
    }

    const db = await getMongoClient();
    const markers = await db
      .collection<FolderMarkerDoc>("folders")
      .find({ userId, path: { $regex: `^${escapeRegex(path)}[^/]*$` } })
      .sort({ name: 1 })
      .toArray();

    const lib = await getLibraryDoc(userId);
    const implicit = new Set<string>();
    for (const img of lib.images) {
      if (img.deleted) continue;
      if (img.folder === path || !img.folder.startsWith(path === ROOT_FOLDER ? ROOT_FOLDER : path + "/")) continue;
      const rest = img.folder.slice(path === ROOT_FOLDER ? ROOT_FOLDER.length : path.length + 1).replace(/\/$/, "");
      const firstSeg = rest.split("/")[0];
      if (firstSeg) implicit.add(joinFolder(path, firstSeg));
    }

    const known = new Set(markers.map((m) => m.path));
    const children = [
      ...markers.map((m) => ({ path: m.path, name: m.name, createdAt: m.createdAt.toISOString(), explicit: true })),
      ...[...implicit]
        .filter((p) => !known.has(p))
        .map((p) => ({ path: p, name: folderName(p), createdAt: new Date(0).toISOString(), explicit: false })),
    ];

    return NextResponse.json({ success: true, folders: children });
  } catch (error) {
    console.error("Error fetching folders:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}

// POST - create an explicit (possibly empty) folder marker
export async function POST(request: NextRequest) {
  const userId = await getLibraryUserId();
  if (!userId) {
    return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
  }

  try {
    const { parent, name } = await request.json();
    const parentPath = parent || ROOT_FOLDER;
    if (!isValidPath(parentPath)) {
      return NextResponse.json({ success: false, error: "Invalid parent path" }, { status: 400 });
    }
    const nameError = validateFolderName(name, parentPath);
    if (nameError) {
      return NextResponse.json({ success: false, error: nameError }, { status: 400 });
    }

    const path = joinFolder(parentPath, name.trim());
    const db = await getMongoClient();
    const existing = await db.collection<FolderMarkerDoc>("folders").findOne({ userId, path });
    if (existing) {
      return NextResponse.json({ success: false, error: "Folder already exists" }, { status: 400 });
    }

    const marker: FolderMarkerDoc = { userId, path, name: name.trim(), createdAt: new Date() };
    const result = await db.collection<FolderMarkerDoc>("folders").insertOne(marker);

    return NextResponse.json({
      success: true,
      folder: { id: result.insertedId.toString(), path, name: marker.name, createdAt: marker.createdAt.toISOString(), explicit: true },
    });
  } catch (error) {
    console.error("Error creating folder:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}

// PUT - rename/move a folder (cascades markers and image folder paths)
export async function PUT(request: NextRequest) {
  const userId = await getLibraryUserId();
  if (!userId) {
    return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
  }

  try {
    const { path, newName } = await request.json();
    if (!isValidPath(path) || path === ROOT_FOLDER) {
      return NextResponse.json({ success: false, error: "Invalid path" }, { status: 400 });
    }
    const parent = parentOf(path);
    const nameError = validateFolderName(newName, parent);
    if (nameError) {
      return NextResponse.json({ success: false, error: nameError }, { status: 400 });
    }

    const newPath = joinFolder(parent, newName.trim());
    if (newPath === path) return NextResponse.json({ success: true, noop: true });

    const db = await getMongoClient();
    const clash = await db.collection<FolderMarkerDoc>("folders").findOne({ userId, path: newPath });
    if (clash) {
      return NextResponse.json({ success: false, error: "A folder with that name already exists here" }, { status: 400 });
    }

    const markers = await db
      .collection<FolderMarkerDoc>("folders")
      .find({ userId, path: { $regex: `^${escapeRegex(path)}(/|$)` } })
      .toArray();
    for (const marker of markers) {
      marker.path = newPath + marker.path.slice(path.length);
      marker.name = marker.path === newPath ? newName.trim() : folderName(marker.path);
    }
    if (markers.length) {
      await db.collection<FolderMarkerDoc>("folders").deleteMany({ userId, path: { $regex: `^${escapeRegex(path)}(/|$)` } });
      await db.collection<FolderMarkerDoc>("folders").insertMany(markers);
    }

    const lib = await getLibraryDoc(userId);
    const images = lib.images.map((img) =>
      img.folder === path || img.folder.startsWith(path + "/")
        ? { ...img, folder: newPath + img.folder.slice(path.length) }
        : img
    );
    await db.collection<LibraryDoc>("library").updateOne(
      { _id: userId },
      { $set: { images, totalStoredBytes: computeTotalBytes(images), updatedAt: new Date() } }
    );

    return NextResponse.json({ success: true, newPath });
  } catch (error) {
    console.error("Error renaming folder:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}

// DELETE - remove folder marker + descendants; contained images move to the parent path
export async function DELETE(request: NextRequest) {
  const userId = await getLibraryUserId();
  if (!userId) {
    return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const path = searchParams.get("path");
    if (!isValidPath(path) || path === ROOT_FOLDER) {
      return NextResponse.json({ success: false, error: "Invalid path" }, { status: 400 });
    }

    const db = await getMongoClient();
    await db.collection<FolderMarkerDoc>("folders").deleteMany({ userId, path: { $regex: `^${escapeRegex(path)}(/|$)` } });

    const parent = parentOf(path);
    const lib = await getLibraryDoc(userId);
    const images = lib.images.map((img) =>
      img.folder === path || img.folder.startsWith(path + "/") ? { ...img, folder: parent } : img
    );
    await db.collection<LibraryDoc>("library").updateOne(
      { _id: userId },
      { $set: { images, totalStoredBytes: computeTotalBytes(images), updatedAt: new Date() } }
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting folder:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
