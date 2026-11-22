import { NextRequest, NextResponse } from "next/server";
import { getRequestMeta } from "@/lib/requestContext";
import { setGuestSession } from "@/lib/guestSession";
import { checkRateLimit } from "@/lib/rateLimit";
import { normalizeUsername, validateUsername } from "@/lib/username";
import {
  createGuestIdentity,
  isUsernameTaken,
} from "@/lib/userServer";
import { recordSecurityContext } from "@/lib/securityAudit";

export const dynamic = "force-dynamic";

function isDuplicateKeyError(error: unknown): boolean {
  return typeof error === "object" && error !== null && (error as { code?: number }).code === 11000;
}

export async function POST(request: NextRequest) {
  try {
    const meta = await getRequestMeta(request);
    const limit = await checkRateLimit(`identity:guest:${meta.ip}`, 5, 60_000);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Too many attempts. Please try again shortly." },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const validation = validateUsername(body?.username);
    if (!validation.ok) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    if (await isUsernameTaken(validation.username)) {
      return NextResponse.json({ error: "This username is already taken." }, { status: 409 });
    }

    const guest = await createGuestIdentity(validation.username, {
      ip: meta.ip,
      geo: meta.geo as unknown as Record<string, unknown>,
    });

    await setGuestSession(guest._id.toString(), normalizeUsername(validation.username));
    await recordSecurityContext(guest._id, meta);

    return NextResponse.json({
      identity: {
        id: guest._id.toString(),
        username: guest.username,
        name: guest.username,
        email: null,
        accountType: "guest",
        authenticated: false,
        hasUsername: true,
        hasGoogleAuth: false,
        connectedProviders: [],
        status: guest.status || "active",
        restrictions: { uploadBlocked: false, groupBlocked: false },
        warnings: 0,
        usage: { normalStoredBytes: 0, groupUploadBytes: 0, groupUploadCount: 0 },
        limits: {
          normalBytes: 100 * 1024 * 1024,
          groupBytes: 50 * 1024 * 1024,
        },
      },
    });
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      return NextResponse.json({ error: "This username is already taken." }, { status: 409 });
    }
    console.error("Failed to create guest identity:", error);
    return NextResponse.json({ error: "Failed to create guest identity." }, { status: 500 });
  }
}
