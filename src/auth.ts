import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";
import Zoho from "next-auth/providers/zoho";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcrypt";
import { cookies } from "next/headers";
import { getMongoClient } from "@/lib/mongoConnect";
import { authConfig } from "@/lib/auth.config";
import { mongoAuthAdapter } from "@/lib/mongoAuthAdapter";
import { ADMIN_EMAIL } from "@/config/env.config";
import { isOAuthProvider, normalizeEmail } from "@/lib/identity";
import {
  OAUTH_LINK_APPROVAL_COOKIE,
  signOAuthLinkToken,
  verifyOAuthLinkToken,
} from "@/lib/oauthLinkToken";
import { consumeDeviceToken } from "@/lib/authTokens";
import { enforceIdentity } from "@/lib/enforcement";
import { mergeGuestIntoAccount } from "@/lib/userServer";
import { clearGuestSession, readGuestSession } from "@/lib/guestSession";
import { getRequestMeta } from "@/lib/requestContext";
import { recordSecurityContext } from "@/lib/securityAudit";

const CALLBACK_COOKIE_NAMES = ["authjs.callback-url", "__Secure-authjs.callback-url"];

function normalizeCallbackUrl(value: string | undefined | null): string | null {
  if (!value) return null;
  if (value.startsWith("/") && !value.startsWith("//")) return value;

  try {
    const url = new URL(value);
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return null;
  }
}

async function getRequestedCallbackUrl(): Promise<string> {
  const store = await cookies();

  for (const name of CALLBACK_COOKIE_NAMES) {
    const callbackUrl = normalizeCallbackUrl(store.get(name)?.value);
    if (callbackUrl) return callbackUrl;
  }

  return "/dashboard";
}

function roleForEmail(email: string): "admin" | "user" {
  const adminEmail = normalizeEmail(ADMIN_EMAIL);
  return !!adminEmail && email === adminEmail ? "admin" : "user";
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: mongoAuthAdapter,
  callbacks: {
    ...authConfig.callbacks,
    async signIn({ user, account }) {
      if (!account || (account.type !== "oauth" && account.type !== "oidc")) {
        return true;
      }

      const provider = account.provider;
      if (!isOAuthProvider(provider)) return true;

      const email = normalizeEmail(user?.email);
      if (!email) return "/auth/signin?error=EmailRequired";

      const db = await getMongoClient();
      const existingUser = await db.collection("user").findOne({ email });

      if (!existingUser) return true;

      const linkedAccount = existingUser.providers?.[provider];
      if (linkedAccount?.id === account.providerAccountId) return true;

      const store = await cookies();
      const approval = verifyOAuthLinkToken(
        store.get(OAUTH_LINK_APPROVAL_COOKIE)?.value,
        "approval"
      );

      if (
        approval &&
        approval.email === email &&
        approval.provider === provider &&
        approval.providerAccountId === account.providerAccountId
      ) {
        try {
          store.delete(OAUTH_LINK_APPROVAL_COOKIE);
        } catch {
          // Cookies can only be cleared when running in a mutable request context.
        }
        return true;
      }

      const callbackUrl = await getRequestedCallbackUrl();
      const token = signOAuthLinkToken({
        kind: "link",
        email,
        provider,
        providerAccountId: account.providerAccountId,
        callbackUrl,
      });

      return `/auth/confirm-link?token=${encodeURIComponent(token)}`;
    },
    async jwt(params) {
      const baseJwt = (authConfig.callbacks as any)?.jwt;
      const token = baseJwt ? await baseJwt(params) : params.token;

      if (params.user) {
        const email = normalizeEmail(params.user.email ?? (token.email as string | undefined));

        if (email) {
          const role = roleForEmail(email);

          try {
            const db = await getMongoClient();
            const user = await db.collection("user").findOneAndUpdate(
              { email },
              {
                $set: {
                  role,
                  accountType: "account",
                  status: { $ifNull: ["$status", "active"] },
                  updatedAt: new Date(),
                  lastLoginAt: new Date(),
                },
                $setOnInsert: {
                  restrictions: {},
                  warnings: [],
                  groupUploadBytes: 0,
                  groupUploadCount: 0,
                  security: { recentSessions: [] },
                  createdAt: new Date(),
                },
              },
              { returnDocument: "after", upsert: true }
            );

            token.userId = user?._id?.toString() ?? (params.user as any).id;
            token.role = role;
            token.accountType = user?.accountType || "account";
            token.username = user?.username || undefined;
            token.usernameNormalized = user?.usernameNormalized || undefined;
            token.status = user?.status || "active";
          } catch (error) {
            console.error("Failed to update user role:", error);
            token.role = role;
          }
        }
      } else if (!token.role) {
        token.role = "user";
      }

      const enforcement = await enforceIdentity(token.userId as string | undefined, "signin");
      if (!enforcement.allowed && enforcement.code === "BANNED") {
        throw new Error("Account is banned");
      }

      return token;
    },
  },
  events: {
    async signIn({ user, account }) {
      if (account?.provider === "github") {
        const email = normalizeEmail(user.email);
        if (email) {
          try {
            const db = await getMongoClient();
            await db.collection("user").updateOne(
              { email },
              { $set: { isDeveloper: true, developerProvider: "github" } }
            );
          } catch (error) {
            console.error("Failed to mark GitHub user as developer:", error);
          }
        }
      }

      try {
        const db = await getMongoClient();
        const id = (user as any).id;
        if (id) {
          const guestSession = await readGuestSession();
          if (guestSession?.id && guestSession.id !== id) {
            await mergeGuestIntoAccount(guestSession.id, id);
            await clearGuestSession();
          }
          const meta = await getRequestMeta();
          await recordSecurityContext(id, meta);
        }
      } catch (error) {
        console.error("Failed to merge guest/record security on sign-in:", error);
      }
    },
    async linkAccount({ user, profile }) {
      const email = normalizeEmail(user.email);
      if (!email) return;

      try {
        const db = await getMongoClient();
        const updates: Record<string, unknown> = {
          updatedAt: new Date(),
          lastLoginAt: new Date(),
        };

        if (profile?.name) updates.name = profile.name;
        const image = (profile as any)?.picture ?? (profile as any)?.image;
        if (image) updates.image = image;

        await db.collection("user").updateOne({ email }, { $set: updates });
      } catch (error) {
        console.error("Failed to update linked account profile:", error);
      }
    },
  },
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      allowDangerousEmailAccountLinking: true,
    }),
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      allowDangerousEmailAccountLinking: true,
    }),
    Zoho({
      clientId: process.env.ZOHO_CLIENT_ID,
      clientSecret: process.env.ZOHO_CLIENT_SECRET,
      allowDangerousEmailAccountLinking: true,
    }),
    Credentials({
      id: "device-token",
      name: "Device Pairing",
      credentials: {
        token: { label: "Pairing Token", type: "text" },
      },
      async authorize(credentials) {
        const userId = await consumeDeviceToken(credentials?.token as string | undefined);
        if (!userId) return null;

        const db = await getMongoClient();
        const user = await db.collection("user").findOne({ _id: new (await import("mongodb")).ObjectId(userId) });
        if (!user) return null;
        if (user.status === "banned") return null;

        return {
          id: user._id.toString(),
          email: user.email || null,
          name: user.name || user.username || null,
          image: user.image || null,
          role: user.role || "user",
          isDeveloper: user.isDeveloper === true,
          accountType: user.accountType || "account",
          username: user.username || null,
          usernameNormalized: user.usernameNormalized || null,
          status: user.status || "active",
        };
      },
    }),
    Credentials({
      name: "Email & Password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = normalizeEmail(credentials?.email as string | undefined);
        const password = credentials?.password as string | undefined;
        if (!email || !password) return null;

        const db = await getMongoClient();
        const user = await db.collection("user").findOne({ email });
        if (!user || !user.password) return null;
        if (user.status === "banned") return null;

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return null;

        const enforcement = await enforceIdentity(user._id, "signin");
        if (!enforcement.allowed && enforcement.code === "BANNED") return null;

        const guestSession = await readGuestSession();
        if (guestSession?.id && guestSession.id !== user._id.toString()) {
          try {
            await mergeGuestIntoAccount(guestSession.id, user._id);
            await clearGuestSession();
          } catch (error) {
            console.error("Failed to merge guest on credentials sign-in:", error);
          }
        }

        try {
          const meta = await getRequestMeta();
          await recordSecurityContext(user._id, meta);
        } catch (error) {
          console.error("Failed to record security context:", error);
        }

        return {
          id: user._id.toString(),
          email: user.email,
          name: user.name || user.username,
          image: user.image,
          role: user.role || "user",
          isDeveloper: user.isDeveloper === true,
          accountType: user.accountType || "account",
          username: user.username || null,
          usernameNormalized: user.usernameNormalized || null,
          status: user.status || "active",
        };
      },
    }),
  ],
});
