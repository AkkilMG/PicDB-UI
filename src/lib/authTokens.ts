import { createHash, randomBytes } from "node:crypto";
import { ObjectId } from "mongodb";
import { getMongoClient } from "@/lib/mongoConnect";

export const DEVICE_TOKEN_TTL_MS = 10 * 60 * 1000;

interface DeviceTokenDoc {
  _id?: ObjectId;
  tokenHash: string;
  userId: string;
  purpose: "pair";
  expiresAt: Date;
  usedAt: Date | null;
  createdAt: Date;
  createdByIp?: string;
}

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export interface GeneratedDeviceToken {
  token: string;
  expiresAt: Date;
}

export async function generateDeviceToken(userId: string, createdByIp?: string): Promise<GeneratedDeviceToken> {
  const token = randomBytes(32).toString("base64url");
  const tokenHash = hashToken(token);
  const expiresAt = new Date(Date.now() + DEVICE_TOKEN_TTL_MS);
  const db = await getMongoClient();
  const collection = db.collection<DeviceTokenDoc>("auth_tokens");

  await collection.updateMany(
    { userId, usedAt: null },
    { $set: { usedAt: new Date() } }
  );

  await collection.insertOne({
    tokenHash,
    userId,
    purpose: "pair",
    expiresAt,
    usedAt: null,
    createdAt: new Date(),
    createdByIp,
  });

  return { token, expiresAt };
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
      expiresAt: { $gt: now },
    },
    { $set: { usedAt: now } },
    { returnDocument: "after" }
  );

  return result?.userId || null;
}
