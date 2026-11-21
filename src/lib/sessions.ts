import { ObjectId, type Db } from "mongodb";
import { randomUUID } from "node:crypto";
import { getMongoClient } from "@/lib/mongoConnect";
import { signSessionToken } from "@/auth";
import type { RequestMeta } from "@/lib/requestContext";
import type { UserIdentity } from "@/lib/userServer";

/**
 * Server-side session registry for PikDB.
 *
 * PikDB's own `session` cookie is a stateless JWT, so on its own it cannot be
 * listed or revoked per-device. This registry records one document per issued
 * session, keyed by the token's `jti`, which powers the "active sessions" list
 * and force-revoke in Settings, and lets a revoke from Arkynox Auth or another
 * device sign this app out too.
 *
 * Revocation is enforced in `auth()` (src/auth.ts). It is fail-open: a `jti`
 * with no registry document is treated as NOT revoked, so sessions minted
 * before this shipped keep working.
 */

export const SESSIONS_COLLECTION = "sessions";

export interface SessionDeviceInfo {
  browser: string;
  os: string;
  type: string;
  label: string;
}

export interface SessionGeoInfo {
  country?: string;
  region?: string;
  city?: string;
}

interface SessionDoc {
  _id?: ObjectId;
  jti: string;
  userId: string;
  ip: string;
  device: SessionDeviceInfo;
  geo: SessionGeoInfo;
  createdAt: Date;
  lastSeenAt: Date;
  revokedAt: Date | null;
}

export interface ListedSession {
  id: string;
  ip: string;
  device: SessionDeviceInfo;
  geo: SessionGeoInfo;
  createdAt: string;
  lastSeenAt: string;
  current: boolean;
}

// ── Index management (lazy, once per process) ────────────────────────────

let indexesPromise: Promise<void> | null = null;

async function ensureIndexes(db: Db): Promise<void> {
  if (indexesPromise) return indexesPromise;
  indexesPromise = (async () => {
    const col = db.collection(SESSIONS_COLLECTION);
    await Promise.all([
      col.createIndex({ jti: 1 }, { unique: true, name: "uniq_jti" }).catch(() => {}),
      col.createIndex({ userId: 1, lastSeenAt: -1 }, { name: "user_last_seen" }).catch(() => {}),
      col
        .createIndex(
          { createdAt: 1 },
          { expireAfterSeconds: 30 * 24 * 60 * 60, name: "ttl_sessions_created" },
        )
        .catch(() => {}),
    ]);
  })();
  return indexesPromise;
}

async function sessionsCollection() {
  const db = await getMongoClient();
  await ensureIndexes(db);
  return db.collection<SessionDoc>(SESSIONS_COLLECTION);
}

// ── Revocation cache ─────────────────────────────────────────────────────

const REVOCATION_TTL_MS = 30_000;
const revocationCache = new Map<string, { revoked: boolean; at: number }>();

function cacheRevocation(jti: string, revoked: boolean) {
  if (revocationCache.size > 10_000) revocationCache.clear();
  revocationCache.set(jti, { revoked, at: Date.now() });
}

function invalidateRevocation(jti: string) {
  revocationCache.delete(jti);
}

/**
 * Return true when the session identified by `jti` has been revoked.
 * Fail-open: unknown `jti` and lookup errors resolve to `false`.
 */
export async function isSessionRevoked(jti: string | undefined | null): Promise<boolean> {
  if (!jti) return false;

  const cached = revocationCache.get(jti);
  if (cached && Date.now() - cached.at < REVOCATION_TTL_MS) {
    return cached.revoked;
  }

  try {
    const col = await sessionsCollection();
    const doc = await col.findOne({ jti }, { projection: { revokedAt: 1 } });
    const revoked = Boolean(doc?.revokedAt);
    cacheRevocation(jti, revoked);
    return revoked;
  } catch {
    return false;
  }
}

/**
 * Mint a session: generate a `jti`, sign a session JWT carrying it, and record
 * the session in the registry. Returns the signed token to set as the cookie.
 */
export async function createSession(
  user: UserIdentity,
  meta: RequestMeta,
): Promise<string> {
  const jti = randomUUID();
  const token = signSessionToken(user, jti);
  const now = new Date();

  try {
    const col = await sessionsCollection();
    await col.insertOne({
      jti,
      userId: user._id.toString(),
      ip: meta.ip,
      device: {
        browser: meta.device.browser,
        os: meta.device.os,
        type: meta.device.type,
        label: meta.device.label,
      },
      geo: {
        country: meta.geo.country,
        region: meta.geo.region,
        city: meta.geo.city,
      },
      createdAt: now,
      lastSeenAt: now,
      revokedAt: null,
    });
  } catch (err) {
    // A registry failure must not break login — the JWT is still valid.
    console.error("[sessions] could not record session:", err);
  }

  return token;
}

/** Refresh `lastSeenAt` for a session, throttled to once per 5 minutes. */
export async function touchSession(jti: string, meta: RequestMeta): Promise<void> {
  try {
    const col = await sessionsCollection();
    const cutoff = new Date(Date.now() - 5 * 60 * 1000);
    await col.updateOne(
      { jti, lastSeenAt: { $lt: cutoff } },
      { $set: { lastSeenAt: new Date(), ip: meta.ip } },
    );
  } catch {
    // Best-effort.
  }
}

/** List a user's active (non-revoked) sessions, most recently seen first. */
export async function listSessions(
  userId: string,
  currentJti?: string | null,
): Promise<ListedSession[]> {
  const col = await sessionsCollection();
  const docs = await col
    .find({ userId, revokedAt: null })
    .sort({ lastSeenAt: -1 })
    .limit(50)
    .toArray();

  return docs.map((doc) => ({
    id: doc._id!.toString(),
    ip: doc.ip,
    device: doc.device,
    geo: doc.geo || {},
    createdAt: doc.createdAt.toISOString(),
    lastSeenAt: doc.lastSeenAt.toISOString(),
    current: Boolean(currentJti && doc.jti === currentJti),
  }));
}

/**
 * Revoke a single session by its document id. Only the owner can revoke it.
 * Returns the revoked session's `jti`, or null when nothing matched.
 */
export async function revokeSession(userId: string, sessionId: string): Promise<string | null> {
  let objectId: ObjectId;
  try {
    objectId = new ObjectId(sessionId);
  } catch {
    return null;
  }

  const col = await sessionsCollection();
  const result = await col.findOneAndUpdate(
    { _id: objectId, userId, revokedAt: null },
    { $set: { revokedAt: new Date() } },
    { returnDocument: "after", projection: { jti: 1 } },
  );

  if (result?.jti) {
    invalidateRevocation(result.jti);
    return result.jti;
  }
  return null;
}

/**
 * Revoke every session for a user except (optionally) `keepJti`.
 * Returns the number of sessions revoked.
 */
export async function revokeAllSessions(userId: string, keepJti?: string | null): Promise<number> {
  const col = await sessionsCollection();
  const filter: Record<string, unknown> = { userId, revokedAt: null };
  if (keepJti) filter.jti = { $ne: keepJti };

  const affected = await col.find(filter, { projection: { jti: 1 } }).toArray();
  const result = await col.updateMany(filter, { $set: { revokedAt: new Date() } });

  for (const doc of affected) invalidateRevocation(doc.jti);
  return result.modifiedCount;
}
