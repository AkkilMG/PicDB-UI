import { createHash, randomBytes } from "node:crypto";
import { ObjectId } from "mongodb";
import { getMongoClient } from "@/lib/mongoConnect";

export const DEVICE_TOKEN_TTL_MS = 10 * 60 * 1000;

const TTL_PRESETS: Record<string, number> = {
  "1h": 60 * 60 * 1000,
  "6h": 6 * 60 * 60 * 1000,
  "12h": 12 * 60 * 60 * 1000,
  "1d": 24 * 60 * 60 * 1000,
  "7d": 7 * 24 * 60 * 60 * 1000,
  "30d": 30 * 24 * 60 * 60 * 1000,
  "never": 10 * 365 * 24 * 60 * 60 * 1000, // 10 years as "never"
};

interface DeviceTokenDoc {
  _id?: ObjectId;
  tokenHash: string;
  userId: string;
  name: string;
  purpose: "pair";
  expiresAt: Date;
  usedAt: Date | null;
  revokedAt: Date | null;
  createdAt: Date;
  createdByIp?: string;
}

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export interface GeneratedDeviceToken {
  token: string;
  tokenId: string;
  expiresAt: Date;
}

export interface ListedDeviceToken {
  id: string;
  name: string;
  expiresAt: string;
  createdAt: string;
  status: "active" | "used" | "expired" | "revoked";
}

export async function generateDeviceToken(
  userId: string,
  createdByIp?: string,
  expiresIn?: string,
  name?: string
): Promise<GeneratedDeviceToken> {
  const token = randomBytes(32).toString("base64url");
  const tokenHash = hashToken(token);
  const ttlMs = (expiresIn && TTL_PRESETS[expiresIn]) ? TTL_PRESETS[expiresIn] : DEVICE_TOKEN_TTL_MS;
  const expiresAt = new Date(Date.now() + ttlMs);
  const db = await getMongoClient();
  const collection = db.collection<DeviceTokenDoc>("auth_tokens");

  const result = await collection.insertOne({
    tokenHash,
    userId,
    name: name || "Unnamed token",
    purpose: "pair",
    expiresAt,
    usedAt: null,
    revokedAt: null,
    createdAt: new Date(),
    createdByIp,
  });

  return { token, tokenId: result.insertedId.toString(), expiresAt };
}

export async function consumeDeviceToken(token: string | null | undefined): Promise<string | null> {
  if (!token || typeof token !== "string") return null;

  const db = await getMongoClient();
  const collection = db.collection<DeviceTokenDoc>("auth_tokens");
  const now = new Date();

  const result = await collection.findOneAndUpdate(
    {
      tokenHash: hashToken(token),
      usedAt: null,
      revokedAt: null,
      expiresAt: { $gt: now },
    },
    { $set: { usedAt: now } },
    { returnDocument: "after" }
  );

  return result?.userId || null;
}

export async function listDeviceTokens(userId: string): Promise<ListedDeviceToken[]> {
  const db = await getMongoClient();
  const collection = db.collection<DeviceTokenDoc>("auth_tokens");
  const now = new Date();

  const docs = await collection
    .find({ userId, purpose: "pair" })
    .sort({ createdAt: -1 })
    .limit(50)
    .project({ tokenHash: 0, createdByIp: 0 })
    .toArray();

  return docs.map((doc) => {
    let status: ListedDeviceToken["status"] = "active";
    if (doc.revokedAt) status = "revoked";
    else if (doc.usedAt) status = "used";
    else if (doc.expiresAt <= now) status = "expired";

    return {
      id: doc._id!.toString(),
      name: doc.name,
      expiresAt: doc.expiresAt.toISOString(),
      createdAt: doc.createdAt.toISOString(),
      status,
    };
  });
}

export async function revokeDeviceToken(userId: string, tokenId: string): Promise<boolean> {
  const db = await getMongoClient();
  const collection = db.collection<DeviceTokenDoc>("auth_tokens");

  let objectId: ObjectId;
  try {
    objectId = new ObjectId(tokenId);
  } catch {
    return false;
  }

  const result = await collection.updateOne(
    { _id: objectId, userId, purpose: "pair", revokedAt: null },
    { $set: { revokedAt: new Date() } }
  );

  return result.modifiedCount > 0;
}
