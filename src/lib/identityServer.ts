import { auth } from "@/auth";
import { normalizeEmail, OAUTH_PROVIDERS } from "@/lib/identity";
import { getMongoClient } from "@/lib/mongoConnect";
import { readGuestSession } from "@/lib/guestSession";
import { storageLimitFor, groupStorageLimitFor } from "@/lib/quotas";
import { findIdentityById, USER_COLLECTION, UserIdentity, toObjectId } from "@/lib/userServer";

export interface ResolvedIdentity {
  user: UserIdentity;
  accountType: "guest" | "account";
  authenticated: boolean;
  source: "session" | "guest";
}

export interface PublicIdentity {
  id: string;
  username: string | null;
  name: string | null;
  email: string | null;
  accountType: "guest" | "account";
  authenticated: boolean;
  hasUsername: boolean;
  hasGoogleAuth: boolean;
  /** OAuth providers linked to this account via Arkynox Auth (google, github, zoho). */
  connectedProviders: string[];
  status: string;
  restrictions: {
    uploadBlocked: boolean;
    groupBlocked: boolean;
  };
  warnings: number;
  usage: {
    normalStoredBytes: number;
    groupUploadBytes: number;
    groupUploadCount: number;
  };
  limits: {
    normalBytes: number | null;
    groupBytes: number | null;
  };
}

export function isAccount(user: UserIdentity | null | undefined): boolean {
  return user?.accountType === "account";
}

export function hasUsername(user: UserIdentity | null | undefined): boolean {
  // Primary: check for a proper username (unique, normalized)
  if (user?.username) {
    if (user.accountType === "guest") {
      return Boolean(user.guestUsernameNormalized || user.usernameNormalized);
    }
    return !!user.usernameNormalized;
  }
  // Fallback: if no username but a display name exists, treat as valid
  // This covers users who authenticated via the Auth platform before
  // username syncing was implemented — they have `name` but no `username`.
  if (user?.name) {
    return true;
  }
  return false;
}

export async function findSessionUser(): Promise<UserIdentity | null> {
  const session = await auth();
  const sessionUser = session?.user;
  if (!sessionUser) return null;

  const byId = await findIdentityById(sessionUser.id);
  if (byId) return byId;

  const email = normalizeEmail(sessionUser.email);
  if (email) {
    const db = await getMongoClient();
    return db.collection<UserIdentity>(USER_COLLECTION).findOne({ email });
  }

  return null;
}

export async function resolveIdentity(): Promise<ResolvedIdentity | null> {
  const sessionUser = await findSessionUser();
  if (sessionUser) {
    const accountType = sessionUser.accountType === "guest" ? "guest" : "account";
    return {
      user: sessionUser,
      accountType,
      authenticated: true,
      source: "session",
    };
  }

  const guestSession = await readGuestSession();
  if (!guestSession?.id) return null;

  const guest = await findIdentityById(guestSession.id);
  if (!guest || guest.accountType !== "guest" || guest.mergedInto) return null;

  return {
    user: guest,
    accountType: "guest",
    authenticated: false,
    source: "guest",
  };
}

export async function requireIdentity(): Promise<ResolvedIdentity | null> {
  return resolveIdentity();
}

export function identityNeedsUsername(identity: ResolvedIdentity | null): boolean {
  return !!identity && !hasUsername(identity.user);
}

export function buildPublicIdentity(
  identity: ResolvedIdentity,
  usage: { normalStoredBytes: number; groupUploadBytes: number; groupUploadCount: number }
): PublicIdentity {
  const user = identity.user;
  const accountType = identity.accountType;

  return {
    id: user._id.toString(),
    username: user.username || null,
    name: user.name || null,
    email: accountType === "guest" ? null : (user.email || null),
    accountType,
    authenticated: identity.authenticated,
    hasUsername: hasUsername(user),
    hasGoogleAuth: !!user.providers?.google,
    connectedProviders: OAUTH_PROVIDERS.filter((provider) => !!user.providers?.[provider]),
    status: user.status || "active",
    restrictions: {
      uploadBlocked: user.restrictions?.uploadBlocked === true,
      groupBlocked: user.restrictions?.groupBlocked === true,
    },
    warnings: Array.isArray(user.warnings) ? user.warnings.length : 0,
    usage,
    limits: {
      normalBytes: storageLimitFor(accountType),
      groupBytes: groupStorageLimitFor(accountType),
    },
  };
}

export async function findIdentityBySessionOrGuest(): Promise<{
  identity: ResolvedIdentity | null;
  userObjectId: ReturnType<typeof toObjectId>;
}> {
  const identity = await resolveIdentity();
  return {
    identity,
    userObjectId: identity ? toObjectId(identity.user._id) : null,
  };
}
