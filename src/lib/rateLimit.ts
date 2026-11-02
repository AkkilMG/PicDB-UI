import { getMongoClient } from "@/lib/mongoConnect";

interface RateLimitDoc {
  _id: string;
  count: number;
  resetAt: Date;
}

export interface RateLimitOptions {
  /** If true, a DB error causes the request to be allowed (default: true for backward compat). */
  failOpen?: boolean;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: Date;
  windowMs: number;
}

export async function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
  options: RateLimitOptions = {}
): Promise<RateLimitResult> {
  const { failOpen = true } = options;
  const db = await getMongoClient();
  const collection = db.collection<RateLimitDoc>("rate_limits");
  const now = new Date();
  const resetAt = new Date(now.getTime() + windowMs);

  try {
    const existing = await collection.findOneAndUpdate(
      { _id: key, resetAt: { $gt: now } },
      { $inc: { count: 1 } },
      { returnDocument: "after" }
    );

    if (existing) {
      return {
        allowed: existing.count <= limit,
        remaining: Math.max(0, limit - existing.count),
        resetAt: existing.resetAt,
        windowMs: existing.resetAt.getTime() - now.getTime(),
      };
    }

    await collection.updateOne(
      { _id: key },
      { $set: { count: 1, resetAt } },
      { upsert: true }
    );

    return { allowed: true, remaining: limit - 1, resetAt, windowMs };
  } catch (error) {
    console.error("Rate limit error:", error);
    // Fail-closed on explicit request (e.g. auth/group-join endpoints),
    // fail-open elsewhere to avoid breaking the app on transient DB errors.
    return {
      allowed: failOpen,
      remaining: failOpen ? limit : 0,
      resetAt,
      windowMs,
    };
  }
}
