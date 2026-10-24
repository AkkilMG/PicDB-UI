import { getMongoClient } from "@/lib/mongoConnect";

interface RateLimitDoc {
  _id: string;
  count: number;
  resetAt: Date;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: Date;
}

export async function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): Promise<RateLimitResult> {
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
      };
    }

    await collection.updateOne(
      { _id: key },
      { $set: { count: 1, resetAt } },
      { upsert: true }
    );

    return { allowed: true, remaining: limit - 1, resetAt };
  } catch (error) {
    console.error("Rate limit error:", error);
    return { allowed: true, remaining: limit, resetAt };
  }
}
