import Link from "next/link";
import AuthShell from "@/components/auth/auth-shell";
import ConfirmLinkForm from "@/components/auth/confirm-link-form";

export const dynamic = "force-dynamic";

/**
 * This page is kept for backward compatibility but the OAuth link flow
 * is now handled entirely by the centralized auth server.
 * The auth server will redirect users through its own consent flow.
 */
export default function ConfirmLinkPage() {
  return (
    <AuthShell
      title="Confirm account link"
      subtitle="This flow is now handled by the centralized auth server."
      badge="Account safety"
    >
      <div className="space-y-4 rounded-2xl border border-line bg-surface p-5 text-center">
        <p className="text-sm text-ink-soft">
          Account linking is managed by the Arkynox auth server. Please sign in again to continue.
        </p>
        <Link href="/signin" className="inline-block text-sm font-semibold text-leaf hover:underline">
          Back to sign in
        </Link>
      </div>
    </AuthShell>
  );
}
