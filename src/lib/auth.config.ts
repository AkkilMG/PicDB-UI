import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/auth/signin",
  },
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24 * 30,
  },
  providers: [],
  callbacks: {
    authorized({ auth, request }) {
      const { pathname } = request.nextUrl;
      if (pathname === "/admin") return true;
      if (pathname.startsWith("/admin/")) {
        const role = (auth?.user as any)?.role;
        return !!auth && role === "admin";
      }
      return true;
    },
    jwt({ token, user }) {
      if (user) {
        token.userId = (user as any).id ?? (user as any)._id ?? token.userId;
        token.role = (user as any).role ?? token.role ?? "user";
        token.isDeveloper = (user as any).isDeveloper ?? token.isDeveloper ?? false;
        if ((user as any).accountType) token.accountType = (user as any).accountType;
        if ((user as any).username) token.username = (user as any).username;
        if ((user as any).usernameNormalized) token.usernameNormalized = (user as any).usernameNormalized;
        if ((user as any).status) token.status = (user as any).status;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.userId;
        (session.user as any).role = token.role;
        (session.user as any).isDeveloper = token.isDeveloper ?? false;
        if (token.accountType) (session.user as any).accountType = token.accountType;
        if (token.username) (session.user as any).username = token.username;
        if (token.usernameNormalized) (session.user as any).usernameNormalized = token.usernameNormalized;
        if (token.status) (session.user as any).status = token.status;
      }
      return session;
    },
  },
} satisfies NextAuthConfig;
