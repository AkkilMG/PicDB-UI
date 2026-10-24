import { getMongoClient } from "@/lib/mongoConnect";
import { LibraryDoc } from "@/lib/types";
import { resolveIdentity, ResolvedIdentity } from "@/lib/identityServer";

export async function getLibraryIdentity(): Promise<ResolvedIdentity | null> {
  return resolveIdentity();
}

export async function getLibraryUserId(): Promise<string | null> {
  const identity = await resolveIdentity();
  return identity?.user._id.toString() || null;
}

export async function getLibraryDoc(userId: string): Promise<LibraryDoc> {
  const db = await getMongoClient();
  const doc = await db.collection<LibraryDoc>("library").findOne({ _id: userId });
  if (doc) return doc;
  const fresh: LibraryDoc = { _id: userId, images: [], totalStoredBytes: 0, updatedAt: new Date() };
  await db.collection<LibraryDoc>("library").insertOne(fresh);
  return fresh;
}

export function computeTotalBytes(images: { size: number }[]): number {
  return images.reduce((sum, img) => sum + (img.size || 0), 0);
}
