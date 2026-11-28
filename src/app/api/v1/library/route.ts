import { NextResponse } from "next/server";
import { getLibraryDoc, resolveLibraryPrincipal } from "@/lib/libraryServer";
import { storageLimitFor } from "@/lib/quotas";

export async function GET() {
  const principal = await resolveLibraryPrincipal();
  if (!principal) {
    return NextResponse.json({ success: false, error: "Choose a username first" }, { status: 401 });
  }
  try {
    const doc = await getLibraryDoc(principal.key);
    return NextResponse.json({
      success: true,
      images: doc.images,
      totalStoredBytes: doc.totalStoredBytes,
      accountType: principal.accountType,
      limitBytes: storageLimitFor(principal.accountType),
    });
  } catch (error) {
    console.error("Error fetching library:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
