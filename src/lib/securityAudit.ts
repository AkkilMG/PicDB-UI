import { ObjectId } from "mongodb";
import { getMongoClient } from "@/lib/mongoConnect";
import { RequestMeta } from "@/lib/requestContext";
import { RecentSession, USER_COLLECTION, UserIdentity, toObjectId } from "@/lib/userServer";

const MAX_RECENT_SESSIONS = 3;

export async function recordSecurityContext(
  userId: string | ObjectId,
  meta: RequestMeta
): Promise<void> {
  const objectId = toObjectId(userId);
  if (!objectId) return;

  const db = await getMongoClient();
  const users = db.collection<UserIdentity>(USER_COLLECTION);
  const user = await users.findOne(
    { _id: objectId },
    { projection: { security: 1 } }
  );
  if (!user) return;

  const nowIso = meta.capturedAt.toISOString();
  const current = Array.isArray(user.security?.recentSessions) ? user.security.recentSessions : [];
  const existingIndex = current.findIndex((session) => session.ip === meta.ip);
  const existing = existingIndex >= 0 ? current[existingIndex] : null;

  const device = {
    browser: meta.device.browser,
    os: meta.device.os,
    type: meta.device.type,
    label: meta.device.label,
    userAgentHash: meta.device.userAgentHash,
    firstSeenAt: nowIso,
    lastSeenAt: nowIso,
  };

  const devices = existing ? [...existing.devices] : [];
  const deviceIndex = devices.findIndex((item) => item.userAgentHash === device.userAgentHash);
  if (deviceIndex >= 0) {
    devices[deviceIndex] = {
      ...devices[deviceIndex],
      browser: device.browser,
      os: device.os,
      type: device.type,
      label: device.label,
      lastSeenAt: nowIso,
    };
  } else {
    devices.push(device);
  }

  const session: RecentSession = {
    ip: meta.ip,
    country: meta.geo.country || existing?.country,
    region: meta.geo.region || existing?.region,
    city: meta.geo.city || existing?.city,
    timezone: meta.geo.timezone || existing?.timezone,
    latitude: meta.geo.latitude ?? existing?.latitude,
    longitude: meta.geo.longitude ?? existing?.longitude,
    geoSource: meta.geo.source,
    geoConfidence: meta.geo.confidence,
    geoConflicts: meta.geo.conflicts,
    devices,
    firstSeenAt: existing?.firstSeenAt || nowIso,
    lastSeenAt: nowIso,
  };

  const nextSessions = existing
    ? current.map((item, index) => (index === existingIndex ? session : item))
    : [...current, session];

  nextSessions.sort((a, b) => new Date(b.lastSeenAt).getTime() - new Date(a.lastSeenAt).getTime());
  const trimmed = nextSessions.slice(0, MAX_RECENT_SESSIONS);

  await users.updateOne(
    { _id: objectId },
    {
      $set: {
        "security.recentSessions": trimmed,
        "security.lastSeenAt": meta.capturedAt,
        "security.lastKnownLocation": {
          country: meta.geo.country,
          region: meta.geo.region,
          city: meta.geo.city,
          timezone: meta.geo.timezone,
        },
        updatedAt: new Date(),
      },
    }
  );
}

export async function getRecentSessions(userId: string | ObjectId): Promise<RecentSession[]> {
  const objectId = toObjectId(userId);
  if (!objectId) return [];

  const db = await getMongoClient();
  const user = await db.collection<UserIdentity>(USER_COLLECTION).findOne(
    { _id: objectId },
    { projection: { security: 1 } }
  );

  return user?.security?.recentSessions || [];
}
