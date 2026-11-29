import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { AUTH_SERVER_URL, AUTH_CLIENT_ID, ADMIN_EMAIL } from "@/config/env.config";
import { setSessionCookie } from "@/auth";
import { createSession } from "@/lib/sessions";
import { getMongoClient } from "@/lib/mongoConnect";
import { normalizeEmail } from "@/lib/identity";
import { normalizeUsername } from "@/lib/username";
import { mergeGuestIntoAccount } from "@/lib/userServer";
import { readGuestSession, clearGuestSession } from "@/lib/guestSession";
import { mergeAnonymousIntoAccount } from "@/lib/anonServer";
import { readAnonSession, clearAnonSession } from "@/lib/anonSession";
import { getRequestMeta } from "@/lib/requestContext";
import { recordSecurityContext } from "@/lib/securityAudit";
import { enforceIdentity } from "@/lib/enforcement";

/**
 * GET /api/v1/auth/callback?code=...&state=...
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
  const redirectUri = `${origin}/api/v1/auth/callback`;

  try {
    // Exchange the authorization code for tokens at the auth server.
    // NOTE: the auth server exposes this endpoint at `/api/auth/token`
    // (no `/v1/` segment). Only PicDB's own routes live under `/api/v1/`.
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

    // Legacy PikDB guests are mirrored identities. They reuse the historical
    // PikDB `_id` so group memberships keep resolving, and they never carry an
    // email. Never match a guest to a local account by email.
    const isGuest =
      tokenData.account_type === "guest" || authUser.accountType === "guest";
    const legacyId =
      typeof authUser.legacyId === "string" && authUser.legacyId
        ? authUser.legacyId
        : authUser.id;

    // JIT-provision: create or update the local user record.
    const db = await getMongoClient();
    const email = !isGuest && authUser.email ? normalizeEmail(authUser.email) : null;
    const adminEmail = normalizeEmail(ADMIN_EMAIL);
    const role = isGuest
      ? "user"
      : email && adminEmail && email === adminEmail
        ? "admin"
        : authUser.role || "user";

    // Match by the stable auth-server id first, then by email for existing
    // local accounts that predate the integration. Guests are matched by their
    // legacy id, which is the local `_id` for historical PikDB identities.
    let existing: { _id: ObjectId } | null = null;
    let legacyObjectId: ObjectId | null = null;
    if (isGuest) {
      legacyObjectId = ObjectId.isValid(legacyId) ? new ObjectId(legacyId) : null;
      if (legacyObjectId) {
        existing = await db.collection("user").findOne({ _id: legacyObjectId });
      }
      if (!existing) {
        existing = await db.collection("user").findOne({ externalId: authUser.id });
      }
    } else {
      existing = await db.collection("user").findOne({ externalId: authUser.id });
      if (!existing && email) {
        existing = await db.collection("user").findOne({ email });
      }
    }

    const now = new Date();
    const setFields: Record<string, unknown> = {
      externalId: authUser.id,
      role,
      accountType: isGuest ? "guest" : "account",
      updatedAt: now,
      lastLoginAt: now,
    };

    if (isGuest) {
      const guestName = authUser.username || authUser.name || null;
      if (guestName) {
        setFields.username = guestName;
        setFields.name = guestName;
        setFields.guestUsernameNormalized = normalizeUsername(guestName);
      }
      // Keep the modern unique username slot empty for legacy display names.
      setFields.usernameNormalized = null;
      setFields.legacyId = legacyId;
      setFields.legacySource = "picdb.info";
    } else {
      if (authUser.name) setFields.name = authUser.name;
      if (email) setFields.email = email;
      if (authUser.username) {
        setFields.username = authUser.username;
        setFields.usernameNormalized = normalizeUsername(authUser.username);
      }
    }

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
    // A brand-new legacy guest must keep the historical PikDB `_id` so that
    // existing group memberships and library rows still resolve to the same
    // person. Only set it when we are actually inserting a new document.
    if (isGuest && legacyObjectId && !existing) {
      insertFields._id = legacyObjectId;
    }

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

    // Connect anonymous (no-login) uploads to this account, then drop the
    // anonymous session so the uploads now resolve through the real account.
    try {
      const anonId = await readAnonSession();
      if (anonId) {
        await mergeAnonymousIntoAccount(anonId, localUser._id);
        await clearAnonSession();
      }
    } catch (err) {
      console.error("Failed to merge anonymous uploads on auth callback:", err);
    }

    // Capture request metadata once, for both the security log and the session
    // registry (so a slow geo lookup is not repeated).
    const meta = await getRequestMeta(request);

    // Record security context.
    try {
      await recordSecurityContext(localUser._id, meta);
    } catch (err) {
      console.error("Failed to record security context:", err);
    }

    // Sign and set the local session cookie, tracked in the session registry.
    const sessionToken = await createSession(localUser, meta);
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
