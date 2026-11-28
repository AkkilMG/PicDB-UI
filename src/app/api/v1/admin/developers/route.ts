import { auth } from "@/auth";
import { getMongoClient } from "@/lib/mongoConnect";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await auth();
    const role = (session?.user as any)?.role;

    if (!session || role !== "admin") {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const db = await getMongoClient();
    const developers = await db
      .collection("user")
      .find({ isDeveloper: true })
      .sort({ createdAt: -1 })
      .project({ name: 1, email: 1, image: 1, developerProvider: 1, createdAt: 1 })
      .toArray();

    return NextResponse.json({
      success: true,
      developers: developers.map((user) => ({
        id: user._id.toString(),
        name: user.name ?? "Unknown",
        email: user.email ?? "—",
        image: user.image ?? null,
        provider: user.developerProvider ?? "github",
        createdAt: user.createdAt ?? null,
      })),
    });
  } catch (error) {
    console.error("Error fetching developers:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
