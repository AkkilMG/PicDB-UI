"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";

const AUTH_SERVER_URL =
  process.env.NEXT_PUBLIC_AUTH_SERVER_URL || "https://auth.arkynox.com";
const AUTH_CLIENT_ID = process.env.NEXT_PUBLIC_AUTH_CLIENT_ID || "pikdb";

/**
 * Legacy /signin route.
 *
 * Authentication is fully centralized on auth.arkynox.com, so this page does
 * not render a credential form. It immediately forwards the visitor to the
 * auth server, preserving the deep link they were trying to reach.
 */
function RedirectToAuth() {
  const searchParams = useSearchParams();
  const callbackUrl =
    searchParams.get("callbackUrl") ||
    searchParams.get("next") ||
    "/dashboard";
  const guest = searchParams.get("guest");
  const legacyId = searchParams.get("legacy_id");
  const provider = searchParams.get("provider");

  useEffect(() => {
    const origin = window.location.origin;
    const url = new URL("/signin", AUTH_SERVER_URL);
    url.searchParams.set("client_id", AUTH_CLIENT_ID);
    url.searchParams.set("redirect_uri", `${origin}/api/v1/auth/callback`);
    url.searchParams.set("response_type", "code");
    url.searchParams.set("scope", "openid profile email");
    url.searchParams.set("state", callbackUrl);
    // Open the PikDB guest tab directly when the app asks for it, and carry the
    // unverified legacy id hint used to disambiguate duplicate old usernames.
    if (guest === "1") url.searchParams.set("guest", "1");
    if (legacyId) url.searchParams.set("legacy_id", legacyId);
    // Pre-select an identity provider (e.g. Google) so "Connect Google" starts
    // that provider directly instead of landing on the generic sign-in screen.
    if (provider) url.searchParams.set("provider", provider);
    window.location.replace(url.toString());
  }, [callbackUrl, guest, legacyId, provider]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-cream">
      <Loader2 className="h-6 w-6 animate-spin text-leaf" />
      <p className="text-sm text-mutedInk">Redirecting to Arkynox Auth…</p>
    </div>
  );
}

export default function SigninPage() {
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
