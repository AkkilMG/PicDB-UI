import { NextResponse } from "next/server";
import { buildPublicIdentity, resolveIdentity } from "@/lib/identityServer";
import { getIdentityUsage } from "@/lib/userServer";
import { getLibraryDoc } from "@/lib/libraryServer";
import { readAnonSession } from "@/lib/anonSession";
import { storageLimitFor, groupStorageLimitFor } from "@/lib/quotas";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const identity = await resolveIdentity();
    if (identity) {
      const usage = await getIdentityUsage(identity.user._id);
      return NextResponse.json({ identity: buildPublicIdentity(identity, usage) });
    }

    // Anonymous (no-login) visitor: expose a minimal identity so the client can
    // show their uploads and remaining quota. It is never "authenticated", so
    // account-only features (folders, group rooms) stay gated.
    const anonId = await readAnonSession();
    if (anonId) {
      const doc = await getLibraryDoc(anonId);
      return NextResponse.json({
        identity: {
          id: anonId,
          username: null,
          name: null,
          email: null,
          accountType: "guest" as const,
          authenticated: false,
          hasUsername: false,
          hasGoogleAuth: false,
          connectedProviders: [],
          status: "active",
          restrictions: { uploadBlocked: false, groupBlocked: false },
          warnings: 0,
          usage: {
            normalStoredBytes: doc.totalStoredBytes,
            groupUploadBytes: 0,
            groupUploadCount: 0,
          },
          limits: {
            normalBytes: storageLimitFor("guest"),
            groupBytes: groupStorageLimitFor("guest"),
          },
          anonymous: true,
        },
      });
    }

    return NextResponse.json({ identity: null });
  } catch (error) {
    console.error("Failed to resolve identity:", error);
    return NextResponse.json({ error: "Failed to resolve identity." }, { status: 500 });
  }
}
