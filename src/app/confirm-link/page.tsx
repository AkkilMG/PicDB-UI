import Link from "next/link";
import AuthShell from "@/components/auth/auth-shell";
import ConfirmLinkForm from "@/components/auth/confirm-link-form";
import { providerLabel } from "@/lib/identity";
import { verifyOAuthLinkToken } from "@/lib/oauthLinkToken";

export const dynamic = "force-dynamic";

interface ConfirmLinkPageProps {
  searchParams: Promise<{ token?: string | string[] }>;
}

export default async function ConfirmLinkPage({ searchParams }: ConfirmLinkPageProps) {
  const params = await searchParams;
  const token = typeof params.token === "string" ? params.token : "";
  const payload = verifyOAuthLinkToken(token, "link");

  return (
    <AuthShell
      title="Confirm account link"
      subtitle="We found an existing account with this email. Confirm before continuing."
      badge="Account safety"
    >
      {payload ? (
        <ConfirmLinkForm
          token={token}
          email={payload.email}
          provider={providerLabel(payload.provider)}
          cancelHref={payload.callbackUrl.startsWith("/admin") ? "/admin" : "/signin"}
        />
      ) : (
        <div className="space-y-4 rounded-2xl border border-line bg-surface p-5 text-center">
          <p className="text-sm text-red-500">
            This confirmation link is invalid or has expired.
          </p>
          <Link href="/signin" className="inline-block text-sm font-semibold text-leaf hover:underline">
            Back to sign in
          </Link>
        </div>
      )}
    </AuthShell>
  );
}
