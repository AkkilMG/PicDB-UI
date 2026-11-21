import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifySessionToken } from "@/auth";
import {
  listSessions,
  revokeSession,
  revokeAllSessions,
  isSessionRevoked,
  touchSession,
} from "@/lib/sessions";
import { getRequestMeta } from "@/lib/requestContext";

/**
 * Active session management for the signed-in PikDB user.
 *
 *   GET    — list active sessions (device, browser, IP, location, last seen)
 *   DELETE ?id=<sessionId>  — force-revoke one session (a specific device)
 *   DELETE ?others=1        — revoke every session except the current one
 *
 * Revoking is enforced on the next request the session makes via the registry
 * check in `auth()`, so a device is signed out within ~30s.
 */

const SESSION_COOKIE = "session";

/** Reject state-changing requests that don't originate from this app. */
function isSameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // Same-origin fetches may omit Origin; cookie is SameSite=Lax.
  try {
    return new URL(origin).host === request.nextUrl.host;
  } catch {
    return false;
  }
}

async function resolveSession(): Promise<{ userId: string; jti?: string } | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const payload = verifySessionToken(token);
  if (!payload?.userId) return null;
  if (await isSessionRevoked(payload.jti)) return null;
  return { userId: payload.userId, jti: payload.jti };
}

export async function GET(request: NextRequest) {
  const session = await resolveSession();
  if (!session) {
    return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
  }

  try {
    if (session.jti) {
      const meta = await getRequestMeta(request);
      void touchSession(session.jti, meta);
    }
    const sessions = await listSessions(session.userId, session.jti);
    return NextResponse.json({ success: true, sessions });
  } catch (error) {
    console.error("[auth/sessions] list failed:", error);
    return NextResponse.json(
      { success: false, error: "Could not load your sessions." },
      { status: 500 },
    );
  }
}

export async function DELETE(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json(
      { success: false, error: "Cross-origin request blocked" },
      { status: 403 },
    );
  }

  const session = await resolveSession();
  if (!session) {
    return NextResponse.json({ success: false, error: "Not authenticated" }, { status: 401 });
  }

  const { searchParams } = request.nextUrl;
  const sessionId = searchParams.get("id");
  const revokeOthers = searchParams.get("others") === "1";

  try {
    if (revokeOthers) {
      const count = await revokeAllSessions(session.userId, session.jti);
      return NextResponse.json({ success: true, revoked: count });
    }

    if (!sessionId) {
      return NextResponse.json(
        { success: false, error: "A session id is required" },
        { status: 400 },
      );
    }

    const revokedJti = await revokeSession(session.userId, sessionId);
    if (!revokedJti) {
      return NextResponse.json(
        { success: false, error: "Session not found or already revoked." },
        { status: 404 },
      );
    }

    const self = revokedJti === session.jti;
    const response = NextResponse.json({ success: true, self });

    // If the user revoked the session they're using now, clear the cookie too.
    if (self) {
      response.cookies.set(SESSION_COOKIE, "", { path: "/", maxAge: 0 });
    }

    return response;
  } catch (error) {
    console.error("[auth/sessions] revoke failed:", error);
    return NextResponse.json(
      { success: false, error: "Could not revoke that session." },
      { status: 500 },
    );
  }
}
