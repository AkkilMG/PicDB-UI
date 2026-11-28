"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";

const AUTH_SERVER_URL =
  process.env.NEXT_PUBLIC_AUTH_SERVER_URL || "https://auth.arkynox.com";
const AUTH_CLIENT_ID = process.env.NEXT_PUBLIC_AUTH_CLIENT_ID || "pikdb";

/**
 * Legacy /signup route.
 *
 * Account creation happens on auth.arkynox.com. This page forwards the visitor
 * there immediately, preserving the deep link they were trying to reach.
 */
function RedirectToAuth() {
  const searchParams = useSearchParams();
  const callbackUrl =
    searchParams.get("callbackUrl") ||
    searchParams.get("next") ||
    "/dashboard";
  const legacyId = searchParams.get("legacy_id");

  useEffect(() => {
    const origin = window.location.origin;
    const url = new URL("/signup", AUTH_SERVER_URL);
    url.searchParams.set("client_id", AUTH_CLIENT_ID);
    url.searchParams.set("redirect_uri", `${origin}/api/v1/auth/callback`);
    url.searchParams.set("response_type", "code");
    url.searchParams.set("scope", "openid profile email");
    url.searchParams.set("state", callbackUrl);
    if (legacyId) url.searchParams.set("legacy_id", legacyId);
    window.location.replace(url.toString());
  }, [callbackUrl, legacyId]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-cream">
      <Loader2 className="h-6 w-6 animate-spin text-leaf" />
      <p className="text-sm text-mutedInk">Redirecting to Arkynox Auth…</p>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-cream">
          <Loader2 className="h-6 w-6 animate-spin text-leaf" />
        </div>
      }
    >
      <RedirectToAuth />
    </Suspense>
  );
}
