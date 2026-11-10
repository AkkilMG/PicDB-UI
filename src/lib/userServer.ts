import { ObjectId } from "mongodb";
import { getMongoClient } from "@/lib/mongoConnect";
import { ImageEntry, LibraryDoc } from "@/lib/types";
import { normalizeUsername } from "@/lib/username";
import type { UserPreferences } from "@/lib/preferences";

export const USER_COLLECTION = "user";
export const LIBRARY_COLLECTION = "library";
export const GROUP_COLLECTION = "groups";

export type AccountType = "guest" | "account";
export type AccountStatus = "active" | "warned" | "restricted" | "banned" | "merged";

export interface RecentSession {
  ip: string;
  country?: string;
  region?: string;
  city?: string;
  timezone?: string;
  latitude?: number;
  longitude?: number;
  geoSource?: string;
  geoConfidence?: "high" | "medium" | "low";
  geoConflicts?: string[];
  devices: Array<{
    browser: string;
    os: string;
    type: string;
    label: string;
    userAgentHash: string;
    firstSeenAt: string;
    lastSeenAt: string;
  }>;
  firstSeenAt: string;
  lastSeenAt: string;
}

export interface UserIdentity {
  _id: ObjectId;
  accountType?: AccountType;
  username?: string | null;
  usernameNormalized?: string | null;
  /** Non-unique normalized name for legacy PikDB guest identities. */
  guestUsernameNormalized?: string | null;
  /** Historical PikDB `info._id` for a mirrored guest identity. */
  legacyId?: string | null;
  legacySource?: string | null;
  legacyCreatedAt?: Date | null;
  /** Optional guest contact email — never an identity email. */
  contactEmail?: string | null;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  password?: string;
  providers?: Record<string, { id?: string; linkedAt?: Date }>;
  role?: string;
  isDeveloper?: boolean;
  status?: AccountStatus;
  restrictions?: { uploadBlocked?: boolean; groupBlocked?: boolean };
  warnings?: Array<{ reason: string; createdAt: Date; createdBy?: string }>;
  security?: {
    recentSessions?: RecentSession[];
    lastSeenAt?: Date;
    lastKnownLocation?: {
      country?: string;
      region?: string;
      city?: string;
      timezone?: string;
    };
  };
  groupUploadBytes?: number;
  groupUploadCount?: number;
  mergedInto?: string;
  mergedAt?: Date;
  mergedFromUsername?: string;
  preferences?: UserPreferences;
  createdAt?: Date;
  updatedAt?: Date;
  lastLoginAt?: Date;
}

export function toObjectId(value: string | ObjectId | null | undefined): ObjectId | null {
  if (value instanceof ObjectId) return value;
  if (typeof value === "string" && ObjectId.isValid(value)) return new ObjectId(value);
  return null;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function findIdentityById(id: string | ObjectId | null | undefined): Promise<UserIdentity | null> {
  const objectId = toObjectId(id);
  if (!objectId) return null;
  const db = await getMongoClient();
  return db.collection<UserIdentity>(USER_COLLECTION).findOne({ _id: objectId });
}

export async function findIdentityByUsername(username: string): Promise<UserIdentity | null> {
  const normalized = normalizeUsername(username);
  if (!normalized) return null;

  const db = await getMongoClient();
  const users = db.collection<UserIdentity>(USER_COLLECTION);
  const exact = await users.findOne({
    $or: [
      { usernameNormalized: normalized },
      { guestUsernameNormalized: normalized },
    ],
  });
  if (exact) return exact;

  return users.findOne({
    $or: [
      { usernameNormalized: { $regex: `^${escapeRegExp(normalized)}$`, $options: "i" } },
      { guestUsernameNormalized: { $regex: `^${escapeRegExp(normalized)}$`, $options: "i" } },
      { username: { $regex: `^${escapeRegExp(normalized)}$`, $options: "i" } },
    ],
  });
}

export async function isUsernameTaken(username: string, excludeId?: string | ObjectId): Promise<boolean> {
  const normalized = normalizeUsername(username);
  if (!normalized) return false;

  const excludeObjectId = toObjectId(excludeId);
  const existing = await findIdentityByUsername(normalized);
  if (!existing) return false;
  if (excludeObjectId && existing._id.equals(excludeObjectId)) return false;
  return true;
}

export async function createGuestIdentity(username: string, metadata?: {
  ip?: string;
  geo?: Record<string, unknown>;
}): Promise<UserIdentity> {
  const normalized = normalizeUsername(username);
  const db = await getMongoClient();
  const now = new Date();
  const document: UserIdentity = {
    _id: new ObjectId(),
    accountType: "guest",
    username: normalized,
    usernameNormalized: normalized,
    name: normalized,
    status: "active",
    restrictions: {},
    warnings: [],
    providers: {},
    groupUploadBytes: 0,
    groupUploadCount: 0,
    security: {
      recentSessions: [],
      lastSeenAt: metadata?.ip ? now : undefined,
    },
    createdAt: now,
    updatedAt: now,
  };

  await db.collection<UserIdentity>(USER_COLLECTION).insertOne(document);

  const library: LibraryDoc = {
    _id: document._id.toString(),
    images: [],
    totalStoredBytes: 0,
    updatedAt: now,
  };
  await db.collection<LibraryDoc>(LIBRARY_COLLECTION).updateOne(
    { _id: library._id },
    { $setOnInsert: library },
    { upsert: true }
  );

  return document;
}

export async function updateIdentityUsername(id: string | ObjectId, username: string): Promise<boolean> {
  const objectId = toObjectId(id);
  if (!objectId) return false;

  const normalized = normalizeUsername(username);
  const db = await getMongoClient();
  const now = new Date();

  await db.collection<UserIdentity>(USER_COLLECTION).updateOne(
    { _id: objectId },
    {
      $set: {
        username: normalized,
        usernameNormalized: normalized,
        name: normalized,
        updatedAt: now,
      },
    }
  );

  await db.collection(GROUP_COLLECTION).updateMany(
    { "members.id": objectId.toString() },
    { $set: { "members.$[member].username": normalized } },
    { arrayFilters: [{ "member.id": objectId.toString() }] }
  );

  await db.collection(GROUP_COLLECTION).updateMany(
    { "messages.uid": objectId.toString() },
    { $set: { "messages.$[message].username": normalized } },
    { arrayFilters: [{ "message.uid": objectId.toString() }] }
  );

  return true;
}

export async function mergeGuestIntoAccount(
  guestId: string | ObjectId | null | undefined,
  accountId: string | ObjectId | null | undefined
): Promise<{ merged: boolean; username?: string }> {
  const guestObjectId = toObjectId(guestId);
  const accountObjectId = toObjectId(accountId);
  if (!guestObjectId || !accountObjectId || guestObjectId.equals(accountObjectId)) {
    return { merged: false };
  }

  const db = await getMongoClient();
  const users = db.collection<UserIdentity>(USER_COLLECTION);
  const guest = await users.findOne({ _id: guestObjectId });
  const account = await users.findOne({ _id: accountObjectId });
  if (!guest || !account || guest.mergedInto) return { merged: false };

  const finalUsername = account.username || guest.username || undefined;
  const now = new Date();

  const accountUpdates: Partial<UserIdentity> & Record<string, unknown> = {
    updatedAt: now,
    groupUploadBytes: (account.groupUploadBytes || 0) + (guest.groupUploadBytes || 0),
    groupUploadCount: (account.groupUploadCount || 0) + (guest.groupUploadCount || 0),
  };

  if (!account.username && guest.username && !guest.legacyId) {
    accountUpdates.username = guest.username;
    accountUpdates.usernameNormalized = guest.usernameNormalized || normalizeUsername(guest.username);
    accountUpdates.name = account.name || guest.username;
  }

  await users.updateOne({ _id: accountObjectId }, { $set: accountUpdates });

  const guestLibrary = await db.collection<LibraryDoc>(LIBRARY_COLLECTION).findOne({ _id: guestObjectId.toString() });
  if (guestLibrary?.images?.length) {
    const accountLibrary = await db.collection<LibraryDoc>(LIBRARY_COLLECTION).findOne({ _id: accountObjectId.toString() });
    const existingIds = new Set((accountLibrary?.images || []).map((image) => image.id));
    const mergedImages: ImageEntry[] = [...(accountLibrary?.images || [])];

    for (const image of guestLibrary.images) {
      if (!existingIds.has(image.id)) {
        existingIds.add(image.id);
        mergedImages.push(image);
      }
    }

    const totalStoredBytes = mergedImages.reduce((sum, image) => sum + (image.size || 0), 0);
    await db.collection<LibraryDoc>(LIBRARY_COLLECTION).updateOne(
      { _id: accountObjectId.toString() },
      { $set: { images: mergedImages, totalStoredBytes, updatedAt: now } },
      { upsert: true }
    );
  }

  await db.collection<LibraryDoc>(LIBRARY_COLLECTION).deleteOne({ _id: guestObjectId.toString() });

  const groups = await db.collection<any>(GROUP_COLLECTION)
    .find({ $or: [{ "members.id": guestObjectId.toString() }, { "messages.uid": guestObjectId.toString() }] })
    .toArray();

  for (const group of groups) {
    const members = Array.isArray(group.members) ? group.members : [];
    const messages = Array.isArray(group.messages) ? group.messages : [];

    const nextMembers = members.map((member: any) =>
      member.id === guestObjectId.toString()
        ? { ...member, id: accountObjectId.toString(), username: finalUsername || member.username }
        : member
    );
    const seenMembers = new Set<string>();
    const dedupedMembers = nextMembers.filter((member: any) => {
      if (!member?.id || seenMembers.has(member.id)) return false;
      seenMembers.add(member.id);
      return true;
    });

    const nextMessages = messages.map((message: any) =>
      message.uid === guestObjectId.toString()
        ? { ...message, uid: accountObjectId.toString(), username: finalUsername || message.username }
        : message
    );

    await db.collection(GROUP_COLLECTION).updateOne(
      { _id: group._id },
      { $set: { members: dedupedMembers, messages: nextMessages, updatedAt: now } }
    );
  }

  const guestUpdates: Record<string, unknown> = {
    mergedInto: accountObjectId.toString(),
    mergedAt: now,
    mergedFromUsername: guest.username || null,
    status: "merged",
    updatedAt: now,
  };

  await users.updateOne(
    { _id: guestObjectId },
    {
      $set: guestUpdates,
      $unset: { usernameNormalized: "" },
    }
  );

  return { merged: true, username: finalUsername };
}

export async function reserveGroupUpload(
  userId: string | ObjectId,
  size: number,
  limitBytes: number | null
): Promise<boolean> {
  const objectId = toObjectId(userId);
  if (!objectId || !Number.isFinite(size) || size <= 0) return false;

  const db = await getMongoClient();
  const users = db.collection<UserIdentity>(USER_COLLECTION);
  const normalizedSize = Math.ceil(size);
  const now = new Date();

  const filter: Record<string, unknown> = {
    _id: objectId,
    status: { $nin: ["banned", "merged"] },
  };

  if (limitBytes !== null) {
    filter.$expr = {
      $lte: [{ $add: [{ $ifNull: ["$groupUploadBytes", 0] }, normalizedSize] }, limitBytes],
    };
  }

  const result = await users.findOneAndUpdate(
    filter,
    {
      $inc: { groupUploadBytes: normalizedSize, groupUploadCount: 1 },
      $set: { updatedAt: now },
    },
    { returnDocument: "after" }
  );

  return !!result;
}

export async function releaseGroupUpload(userId: string | ObjectId, size: number): Promise<void> {
  const objectId = toObjectId(userId);
  if (!objectId || !Number.isFinite(size) || size <= 0) return;

  const db = await getMongoClient();
  await db.collection<UserIdentity>(USER_COLLECTION).updateOne(
    { _id: objectId },
    { $inc: { groupUploadBytes: -Math.ceil(size), groupUploadCount: -1 } }
  );
}

export async function getIdentityUsage(userId: string | ObjectId): Promise<{
  normalStoredBytes: number;
  groupUploadBytes: number;
  groupUploadCount: number;
}> {
  const objectId = toObjectId(userId);
  if (!objectId) return { normalStoredBytes: 0, groupUploadBytes: 0, groupUploadCount: 0 };

  const db = await getMongoClient();
  const [library, user] = await Promise.all([
    db.collection<LibraryDoc>(LIBRARY_COLLECTION).findOne({ _id: objectId.toString() }),
    db.collection<UserIdentity>(USER_COLLECTION).findOne({ _id: objectId }),
  ]);

  return {
    normalStoredBytes: library?.totalStoredBytes || 0,
    groupUploadBytes: user?.groupUploadBytes || 0,
    groupUploadCount: user?.groupUploadCount || 0,
  };
}

export async function setIdentityStatus(
  userId: string | ObjectId,
  status: AccountStatus,
  restrictions?: { uploadBlocked?: boolean; groupBlocked?: boolean },
  warning?: { reason: string; createdBy?: string }
): Promise<boolean> {
  const objectId = toObjectId(userId);
  if (!objectId) return false;

  const db = await getMongoClient();
  const update: Record<string, unknown> = {
    $set: {
      status,
      restrictions: restrictions || {},
      updatedAt: new Date(),
    },
  };

  if (warning?.reason) {
    (update.$push as Record<string, unknown>) = {
      warnings: {
        reason: warning.reason,
        createdBy: warning.createdBy,
        createdAt: new Date(),
      },
    };
  }

  const result = await db.collection<UserIdentity>(USER_COLLECTION).updateOne({ _id: objectId }, update);
  return result.matchedCount > 0;
}
