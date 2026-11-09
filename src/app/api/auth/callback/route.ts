import { NextRequest, NextResponse } from "next/server";
import { AUTH_SERVER_URL, AUTH_CLIENT_ID, ADMIN_EMAIL, JWT_SECRET } from "@/config/env.config";
import { signSessionToken, setSessionCookie } from "@/auth";
import { getMongoClient } from "@/lib/mongoConnect";
import { normalizeEmail } from "@/lib/identity";
import { mergeGuestIntoAccount } from "@/lib/userServer";
import { readGuestSession, clearGuestSession } from "@/lib/guestSession";
import { getRequestMeta } from "@/lib/requestContext";
import { recordSecurityContext } from "@/lib/securityAudit";
import { enforceIdentity } from "@/lib/enforcement";

/**
 * GET /api/auth/callback?code=...&state=...
 *
 * Receives the authorization code from auth.arkynox.com, exchanges it for
 * user info, JIT-provisions a local user record, sets the session cookie,
 * and redirects to the appropriate page.
 */
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state") || "/dashboard";
  const error = request.nextUrl.searchParams.get("error");

  if (error) {
    return NextResponse.redirect(
      new URL(`/signin?error=${encodeURIComponent(error)}`, request.url)
    );
  }

  if (!code) {
    return NextResponse.redirect(new URL("/signin?error=missing_code", request.url));
  }

  // Determine the redirect_uri — must match what we sent to the auth server.
  const origin = request.nextUrl.origin;
  const redirectUri = `${origin}/api/auth/callback`;

  try {
    // Exchange the authorization code for tokens at the auth server.
    const tokenResponse = await fetch(`${AUTH_SERVER_URL}/api/auth/token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        grant_type: "authorization_code",
        code,
        client_id: AUTH_CLIENT_ID,
        client_secret: process.env.AUTH_CLIENT_SECRET,
        redirect_uri: redirectUri,
      }),
    });

    if (!tokenResponse.ok) {
      const errBody = await tokenResponse.json().catch(() => ({}));
      console.error("Auth token exchange failed:", errBody);
      return NextResponse.redirect(
        new URL("/signin?error=token_exchange_failed", request.url)
      );
    }

    const tokenData = await tokenResponse.json();
    const authUser = tokenData.user;

    // Username-only accounts may legitimately have no email, so we key
    // provisioning on the auth-server user id (externalId) first.
    if (!authUser?.id) {
      return NextResponse.redirect(
        new URL("/signin?error=no_user_info", request.url)
      );
    }

    // JIT-provision: create or update the local user record.
    const db = await getMongoClient();
    const email = authUser.email ? normalizeEmail(authUser.email) : null;
    const adminEmail = normalizeEmail(ADMIN_EMAIL);
    const role = email && adminEmail && email === adminEmail ? "admin" : (authUser.role || "user");

    // Match by the stable auth-server id first, then by email for existing
    // local accounts that predate the integration.
    let existing = await db.collection("user").findOne({ externalId: authUser.id });
    if (!existing && email) {
      existing = await db.collection("user").findOne({ email });
    }

    const now = new Date();
    const setFields: Record<string, unknown> = {
      externalId: authUser.id,
      role,
      accountType: "account",
      updatedAt: now,
      lastLoginAt: now,
    };
    if (authUser.name) setFields.name = authUser.name;
    if (email) setFields.email = email;

    const insertFields: Record<string, unknown> = {
      status: "active",
      restrictions: {},
      warnings: [],
      groupUploadBytes: 0,
      groupUploadCount: 0,
      security: { recentSessions: [] },
      createdAt: now,
    };
    // NOTE: do not also set `email` in $setOnInsert — `$set` already applies on
    // insert, and MongoDB rejects the same path appearing in both operators.

    const result = await db.collection("user").findOneAndUpdate(
      existing ? { _id: existing._id } : { externalId: authUser.id },
      {
        $set: setFields,
        $setOnInsert: insertFields,
      },
      { returnDocument: "after", upsert: true }
    );

    const localUser = result;
    if (!localUser) {
      return NextResponse.redirect(
        new URL("/signin?error=user_creation_failed", request.url)
      );
    }

    // Check enforcement (banned users).
    const enforcement = await enforceIdentity(localUser._id, "signin");
    if (!enforcement.allowed && enforcement.code === "BANNED") {
      return NextResponse.redirect(
        new URL("/signin?error=banned", request.url)
      );
    }

    // Merge guest session if applicable.
    const guestSession = await readGuestSession();
    if (guestSession?.id && guestSession.id !== localUser._id.toString()) {
      try {
        await mergeGuestIntoAccount(guestSession.id, localUser._id);
        await clearGuestSession();
      } catch (err) {
        console.error("Failed to merge guest on auth callback:", err);
      }
    }

    // Record security context.
    try {
      const meta = await getRequestMeta(request);
      await recordSecurityContext(localUser._id, meta);
    } catch (err) {
      console.error("Failed to record security context:", err);
    }

    // Sign and set the local session cookie.
    const sessionToken = signSessionToken(localUser);
    await setSessionCookie(sessionToken);

    // Determine where to redirect.
    let redirectTo = state;
    // Validate that the redirect is a relative path.
    if (redirectTo.startsWith("http") || redirectTo.startsWith("//")) {
      redirectTo = "/dashboard";
    }
    if (!redirectTo.startsWith("/")) {
      redirectTo = "/dashboard";
    }

    return NextResponse.redirect(new URL(redirectTo, request.url));
  } catch (err) {
    console.error("Auth callback error:", err);
    return NextResponse.redirect(
      new URL("/signin?error=callback_error", request.url)
    );
  }
}
