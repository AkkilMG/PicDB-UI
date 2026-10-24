import { NextResponse } from "next/server";
import { getLibraryIdentity, getLibraryDoc } from "@/lib/libraryServer";
import { storageLimitFor } from "@/lib/quotas";

export async function GET() {
  const identity = await getLibraryIdentity();
  if (!identity) {
    return NextResponse.json({
      success: true,
      anonymous: true,
      totalStoredBytes: 0,
      limitBytes: storageLimitFor("guest"),
    });
  }
  try {
    const doc = await getLibraryDoc(identity.user._id.toString());
    return NextResponse.json({
      success: true,
      anonymous: identity.accountType === "guest",
      totalStoredBytes: doc.totalStoredBytes,
      limitBytes: storageLimitFor(identity.accountType),
    });
  } catch (error) {
    console.error("Error fetching quota:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
