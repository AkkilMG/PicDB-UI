import { NextResponse } from "next/server";
import { getLibraryDoc, resolveLibraryPrincipal } from "@/lib/libraryServer";
import { storageLimitFor } from "@/lib/quotas";

export async function GET() {
  const principal = await resolveLibraryPrincipal();
  if (!principal) {
    return NextResponse.json({
      success: true,
      anonymous: true,
      totalStoredBytes: 0,
      limitBytes: storageLimitFor("guest"),
    });
  }
  try {
    const doc = await getLibraryDoc(principal.key);
    return NextResponse.json({
      success: true,
      anonymous: principal.accountType === "guest",
      totalStoredBytes: doc.totalStoredBytes,
      limitBytes: storageLimitFor(principal.accountType),
    });
  } catch (error) {
    console.error("Error fetching quota:", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
