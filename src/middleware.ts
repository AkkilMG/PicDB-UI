import { NextResponse, type NextRequest } from "next/server";
import { JWT_SECRET } from "@/config/env.config";

const AUTH_SERVER_URL = process.env.AUTH_SERVER_URL || "https://auth.arkynox.com";
const AUTH_CLIENT_ID = process.env.AUTH_CLIENT_ID || "pikdb";
// Admin management is centralized in Arkynox Control; admins are bounced there.
const ADMIN_CONSOLE_URL = process.env.ADMIN_CONSOLE_URL || "http://localhost:3004";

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
  const callbackUrl = `${origin}/api/v1/auth/callback`;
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
  return `${AUTH_SERVER_URL}/signin?redirect=${encodeURIComponent(`/api/v1/auth/authorize?${params.toString()}`)}`;
}

/**
 * Middleware that validates the session JWT cookie for protected routes.
 *
 * Protected routes:     /admin/*, /insights (hard redirect to auth when no session)
 * Client-gated routes:  /upload, /dashboard/* — these render for everyone and
 *                       gate in-app (AuthRequiredModal / quota gate) and server-side
 *                       (every /api/v1/* handler re-checks identity and returns 401/403).
 *                       `/upload` is free with no sign-up; group rooms and folders
 *                       prompt for at least a guest login from inside the page.
 * Public routes:        /, /signin, /signup, /api/v1/*, /blog/*, /docs/*, /policy/*, /contact,
 *                       /testimonials, and SEO/meta files (/llms.txt, /sitemap.xml, /robots.txt, RSS)
 * Admin routes:         /admin/* requires role === 'admin'
 *
 * When unauthenticated on a hard-protected route, users are redirected to
 * auth.arkynox.com for sign-in. Client-gated routes are never redirected here —
 * a hard redirect would stop their in-app login prompts from ever rendering.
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
    "/api/v1/auth/callback",
    "/blog",
    "/docs",
    "/policy",
    "/contact",
    "/testimonials",
  ];
  if (pathname === "/" || publicPrefixes.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  // Client-gated app routes: render for everyone and let the page + API layer
  // enforce identity. Redirecting these to the external auth platform would
  // skip the in-app guest-login / auth-required prompts and break free upload.
  const clientGatedPrefixes = ["/upload", "/dashboard"];
  if (clientGatedPrefixes.some((p) => pathname === p || pathname.startsWith(p + "/"))) {
    return NextResponse.next();
  }

  // All API routes are handled at the route level — never redirected at the edge.
  // Legacy /api/* (pre-v1) is intentionally open, matching the original app's
  // posture (which had no middleware), so older Android clients keep working.
  // /api/v1/* re-checks identity inside every handler and returns 401/403 itself.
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

  // Admin routes: non-admins go back to their dashboard; admins are redirected
  // to Arkynox Control, where all product administration now lives.
  if (pathname.startsWith("/admin")) {
    if (payload.role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    return NextResponse.redirect(ADMIN_CONSOLE_URL);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|assets|.*\\.(?:png|jpg|jpeg|svg|webp|ico|css|js)$).*)"],
};
