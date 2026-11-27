import { getMongoClient } from "@/lib/mongoConnect";
import { LibraryDoc } from "@/lib/types";
import { resolveIdentity, ResolvedIdentity } from "@/lib/identityServer";
import { UserIdentity } from "@/lib/userServer";
import { readAnonSession } from "@/lib/anonSession";

export async function getLibraryIdentity(): Promise<ResolvedIdentity | null> {
  return resolveIdentity();
}

export async function getLibraryUserId(): Promise<string | null> {
  const identity = await resolveIdentity();
  return identity?.user._id.toString() || null;
}

/**
 * A library principal is whoever owns a library document — either a resolved
 * identity (signed-in or guest) or an anonymous (no-login) visitor identified
 * by the encrypted anonymous-session cookies. Both store their images in the
 * `library` collection; anonymous visitors are keyed by their random anonId,
 * which lives in a different namespace from Mongo ObjectIds.
 */
export interface LibraryPrincipal {
  /** `library` document _id. */
  key: string;
  accountType: "guest" | "account";
  authenticated: boolean;
  isAnon: boolean;
  /** Present only for resolved (non-anonymous) identities. */
  user?: UserIdentity;
}

export async function resolveLibraryPrincipal(): Promise<LibraryPrincipal | null> {
  const identity = await resolveIdentity();
  if (identity) {
    return {
      key: identity.user._id.toString(),
      accountType: identity.accountType,
      authenticated: identity.authenticated,
      isAnon: false,
      user: identity.user,
    };
  }

  const anonId = await readAnonSession();
  if (anonId) {
    // Anonymous visitors get the guest tier (100 MB) and are never "authenticated".
    return { key: anonId, accountType: "guest", authenticated: false, isAnon: true };
  }

  return null;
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
