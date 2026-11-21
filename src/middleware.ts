import { NextResponse, type NextRequest } from "next/server";
import { JWT_SECRET } from "@/config/env.config";

const AUTH_SERVER_URL = process.env.AUTH_SERVER_URL || "https://auth.arkynox.com";
const AUTH_CLIENT_ID = process.env.AUTH_CLIENT_ID || "pikdb";

/**
 * Minimal JWT payload decode for the Edge runtime.
 * Only checks structure and expiration — full verification happens server-side via `auth()`.
 */
function decodeJwtPayload(token: string): { userId?: string; role?: string; exp?: number } | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const payload = JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")));
    return payload;
  } catch {
    return null;
  }
}

/**
 * Build the auth.arkynox.com sign-in URL with the correct callback and state.
 */
function buildAuthSignInUrl(request: NextRequest, returnTo: string): string {
  const origin = request.nextUrl.origin;
  const callbackUrl = `${origin}/api/auth/callback`;
  const params = new URLSearchParams({
    client_id: AUTH_CLIENT_ID,
    redirect_uri: callbackUrl,
    response_type: "code",
    scope: "openid profile email",
    state: returnTo,
  });
  // Forward the unverified legacy PikDB id hint when the app supplies one.
  const legacyId = request.nextUrl.searchParams.get("legacy_id");
  if (legacyId) params.set("legacy_id", legacyId);
  return `${AUTH_SERVER_URL}/signin?redirect=${encodeURIComponent(`/api/auth/authorize?${params.toString()}`)}`;
}

/**
 * Middleware that validates the session JWT cookie for protected routes.
 *
 * Protected routes: /dashboard/*, /admin/*, /upload, /insights
 * Public routes:    /, /signin, /signup, /api/*, /blog/*, /docs/*, /policy/*, /contact,
 *                   /testimonials, and SEO/meta files (/llms.txt, /sitemap.xml, /robots.txt, RSS)
 * Admin routes:     /admin/* requires role === 'admin'
 *
 * When unauthenticated, users are redirected to auth.arkynox.com for sign-in.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip static assets.
  if (
    pathname.startsWith("/_next/static") ||
    pathname.startsWith("/_next/image") ||
    pathname.startsWith("/favicon.ico") ||
    pathname.startsWith("/assets") ||
    // Public static + SEO/meta files (sitemap.xml, robots.txt, llms.txt, rss.xml, manifest …).
    /\.(?:png|jpg|jpeg|svg|webp|ico|css|js|txt|xml|json|webmanifest|rss)$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  // Public routes that never need authentication.
  const publicPrefixes = [
    "/signin",
    "/signup",
    "/api/auth/callback",
    "/blog",
    "/docs",
    "/policy",
    "/contact",
    "/testimonials",
  ];
  if (pathname === "/" || publicPrefixes.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  // All API routes are handled at the route level.
  if (pathname.startsWith("/api/")) {
    return NextResponse.next();
  }

  // Everything else requires authentication.
  if (!JWT_SECRET) {
    return NextResponse.next();
  }

  // Preserve the full deep link (path + query) so the user returns to the exact
  // page they asked for after authenticating.
  const returnTo = `${pathname}${request.nextUrl.search}`;

  const token = request.cookies.get("session")?.value;
  if (!token) {
    return NextResponse.redirect(buildAuthSignInUrl(request, returnTo));
  }

  const payload = decodeJwtPayload(token);
  if (!payload || !payload.userId) {
    const response = NextResponse.redirect(buildAuthSignInUrl(request, returnTo));
    response.cookies.delete("session");
    return response;
  }

  // Check expiration.
  if (payload.exp && payload.exp * 1000 < Date.now()) {
    const response = NextResponse.redirect(buildAuthSignInUrl(request, returnTo));
    response.cookies.delete("session");
    return response;
  }

  // Admin routes require the admin role.
  if (pathname.startsWith("/admin")) {
    if (payload.role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|assets|.*\\.(?:png|jpg|jpeg|svg|webp|ico|css|js)$).*)"],
};
