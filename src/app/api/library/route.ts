import { NextResponse } from "next/server";
import { getLibraryIdentity, getLibraryDoc } from "@/lib/libraryServer";
import { storageLimitFor } from "@/lib/quotas";

export async function GET() {
  const identity = await getLibraryIdentity();
  if (!identity) {
    return NextResponse.json({ success: false, error: "Choose a username first" }, { status: 401 });
  }
  try {
    const doc = await getLibraryDoc(identity.user._id.toString());
    return NextResponse.json({
      success: true,
      images: doc.images,
      totalStoredBytes: doc.totalStoredBytes,
      accountType: identity.accountType,
      limitBytes: storageLimitFor(identity.accountType),
    });
  } catch (error) {
    console.error("Error fetching library:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
