import { GroupDocument } from "@/lib/models";
import { getMongoClient } from "@/lib/mongoConnect";
import { type NextRequest, NextResponse } from "next/server";

// C2 hotfix: this destructive cleanup must only be triggered by a trusted
// cron/ops caller. Require a shared-secret header (`x-cron-secret`) matching
// `CRON_SECRET` in env. Without the header we reject with 401.
export async function POST(request: NextRequest) {
  try {
    const cronSecret = process.env.CRON_SECRET;
    const provided = request.headers.get("x-cron-secret");
    if (!cronSecret || !provided || provided !== cronSecret) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const db = await getMongoClient();
    const groups = db.collection<GroupDocument>("groups");

    const now = new Date();
    const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    // Delete groups that have no messages and were created more than 24 hours ago
    const result = await groups.deleteMany({
      createdAt: { $lt: twentyFourHoursAgo },
      messages: { $size: 0 },
    });

    return NextResponse.json({
      success: true,
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    console.error("Error during cleanup:", error);
    return NextResponse.json({ success: false, error: "Cleanup failed" }, { status: 500 });
  }
}
