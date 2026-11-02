import { getMongoClient } from "@/lib/mongoConnect";
import { ObjectId } from "mongodb";
import { findIdentityById, USER_COLLECTION } from "@/lib/userServer";

export type SecurityEventType =
  | "group.join.rate_limited"
  | "group.join.invalid_password"
  | "auth.rate_limited"
  | "auth.invalid_credentials"
  | "turnstile.failure"
  | "upload.rate_limited"
  | "suspicious_payload"
  | "quota_spoof"
  | "unauthorized_admin_attempt";

export interface SecurityEventDoc {
  userId?: string;
  ip?: string;
  userAgent?: string;
  type: SecurityEventType | string;
  severity: "low" | "medium" | "high" | "critical";
  meta?: Record<string, unknown>;
  createdAt: Date;
}

export interface SecurityEventInput {
  userId?: string;
  type: SecurityEventType | string;
  ip?: string;
  userAgent?: string;
  meta?: Record<string, unknown>;
}

const SEVERITY_MAP: Record<string, "low" | "medium" | "high" | "critical"> = {
  "group.join.rate_limited": "medium",
  "group.join.invalid_password": "medium",
  "auth.rate_limited": "high",
  "auth.invalid_credentials": "low",
  "turnstile.failure": "medium",
  "upload.rate_limited": "medium",
  "suspicious_payload": "high",
  "quota_spoof": "medium",
  "unauthorized_admin_attempt": "high",
};

export async function recordSecurityEvent(input: SecurityEventInput): Promise<void> {
  try {
    const db = await getMongoClient();
    const doc: SecurityEventDoc = {
      userId: input.userId,
      ip: input.ip,
      userAgent: input.userAgent,
      type: input.type,
      severity: SEVERITY_MAP[input.type] ?? "medium",
      meta: input.meta,
      createdAt: new Date(),
    };
    await db.collection<SecurityEventDoc>("security_events").insertOne(doc);
  } catch (err) {
    console.error("recordSecurityEvent failed:", err);
  }
}

export async function isUserAdmin(userId: string | ObjectId | null | undefined): Promise<boolean> {
  if (!userId) return false;
  const user = await findIdentityById(userId);
  return user?.role === "admin";
}

export async function getUserEvents(
  userId: string,
  options: { limit?: number } = {}
): Promise<SecurityEventDoc[]> {
  const db = await getMongoClient();
  return db
    .collection<SecurityEventDoc>("security_events")
    .find({ userId })
    .sort({ createdAt: -1 })
    .limit(options.limit ?? 100)
    .toArray();
}

export async function getFlaggedUsers(options: { limit?: number; offset?: number } = {}) {
  const db = await getMongoClient();
  const events = db.collection<SecurityEventDoc>("security_events");

  const flagged = await events
    .aggregate([
      {
        $group: {
          _id: "$userId",
          count: { $sum: 1 },
          highCount: {
            $sum: {
              $cond: [{ $in: ["$severity", ["high", "critical"]] }, 1, 0],
            },
          },
          lastEvent: { $max: "$createdAt" },
          types: { $addToSet: "$type" },
        },
      },
      { $match: { _id: { $ne: null } } },
      { $sort: { highCount: -1, count: -1, lastEvent: -1 } },
      {
        $facet: {
          results: [
            { $skip: options.offset ?? 0 },
            { $limit: options.limit ?? 50 },
          ],
          total: [{ $count: "count" }],
        },
      },
    ])
    .toArray();

  const { results = [], total = [] } = flagged[0] || {};
  const enriched = await Promise.all(
    results.map(async (row: any) => {
      const user = await findIdentityById(row._id);
      return {
        userId: row._id,
        username: user?.username ?? null,
        email: user?.email ?? null,
        status: user?.status,
        role: user?.role,
        warnings: user?.warnings?.length ?? 0,
        eventCount: row.count,
        highSeverityCount: row.highCount,
        types: row.types,
        lastEvent: row.lastEvent,
      };
    })
  );

  return { users: enriched, total: total[0]?.count ?? 0 };
}
