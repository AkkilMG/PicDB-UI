import { getMongoClient } from "@/lib/mongoConnect";
import { ImageEntry, LibraryDoc } from "@/lib/types";
import { LIBRARY_COLLECTION, toObjectId } from "@/lib/userServer";
import { computeTotalBytes } from "@/lib/libraryServer";
import { NORMAL_GUEST_STORAGE_LIMIT_BYTES } from "@/lib/quotas";

/**
 * Anonymous (no-login) uploads.
 *
 * A non-authenticated visitor is identified by the encrypted anonymous-session
 * cookies (see lib/anonSession.ts). Their uploads live in the normal `library`
 * collection keyed by the random `anonId`, so every library read/write path
 * (dashboard list, favorite, move, trash, quota) works for them without a
 * separate storage model. The anonId namespace (32 hex chars) does not collide
 * with Mongo ObjectId strings (24 hex chars).
 *
 * On sign-in, `mergeAnonymousIntoAccount` folds the anonymous library into the
 * authenticated account's library and removes the anonymous row.
 */

/** Cumulative storage an anonymous visitor may use before sign-in is required. */
export const ANON_STORAGE_LIMIT_BYTES = NORMAL_GUEST_STORAGE_LIMIT_BYTES;

/**
 * Link anonymous uploads to a freshly authenticated account: copy the images
 * into the account's library (de-duplicated by image id), then delete the
 * anonymous library row. Cookies are cleared by the caller.
 */
export async function mergeAnonymousIntoAccount(
  anonId: string | null | undefined,
  accountId: string | import("mongodb").ObjectId | null | undefined
): Promise<{ merged: boolean; count: number }> {
  if (!anonId) return { merged: false, count: 0 };
  const accountObjectId = toObjectId(accountId);
  if (!accountObjectId) return { merged: false, count: 0 };

  const accountKey = accountObjectId.toString();
  if (accountKey === anonId) return { merged: false, count: 0 };

  const db = await getMongoClient();
  const anonDoc = await db.collection<LibraryDoc>(LIBRARY_COLLECTION).findOne({ _id: anonId });
  if (!anonDoc || !anonDoc.images.length) {
    // Nothing to carry over; drop any empty anonymous row.
    await db.collection<LibraryDoc>(LIBRARY_COLLECTION).deleteOne({ _id: anonId });
    return { merged: false, count: 0 };
  }

  const now = new Date();
  const accountLibrary = await db
    .collection<LibraryDoc>(LIBRARY_COLLECTION)
    .findOne({ _id: accountKey });

  const existingIds = new Set((accountLibrary?.images || []).map((img) => img.id));
  const mergedImages: ImageEntry[] = [...(accountLibrary?.images || [])];
  let addedCount = 0;
  for (const image of anonDoc.images) {
    if (!existingIds.has(image.id)) {
      existingIds.add(image.id);
      mergedImages.push(image);
      addedCount += 1;
    }
  }

  await db.collection<LibraryDoc>(LIBRARY_COLLECTION).updateOne(
    { _id: accountKey },
    { $set: { images: mergedImages, totalStoredBytes: computeTotalBytes(mergedImages), updatedAt: now } },
    { upsert: true }
  );

  await db.collection<LibraryDoc>(LIBRARY_COLLECTION).deleteOne({ _id: anonId });

  return { merged: true, count: addedCount };
}
