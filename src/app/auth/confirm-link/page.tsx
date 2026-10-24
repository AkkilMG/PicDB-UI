import Link from "next/link"
import PikDBLogo from "@/components/icons/pikdb-logo"
import ConfirmLinkForm from "@/components/auth/confirm-link-form"
import { providerLabel } from "@/lib/identity"
import { verifyOAuthLinkToken } from "@/lib/oauthLinkToken"

export const dynamic = "force-dynamic"

interface ConfirmLinkPageProps {
  searchParams: Promise<{ token?: string | string[] }>
}

export default async function ConfirmLinkPage({ searchParams }: ConfirmLinkPageProps) {
  const params = await searchParams
  const token = typeof params.token === "string" ? params.token : ""
  const payload = verifyOAuthLinkToken(token, "link")

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
        <Link href="/" className="flex justify-center mb-6">
          <PikDBLogo tone="light" size={40} />
        </Link>

        <h1 className="text-2xl font-semibold text-gray-900 text-center">
          Confirm account link
        </h1>

        <div className="mt-6">
          {payload ? (
            <ConfirmLinkForm
              token={token}
              email={payload.email}
              provider={providerLabel(payload.provider)}
              cancelHref={
                payload.callbackUrl.startsWith("/admin") ? "/admin" : "/auth/signin"
              }
            />
          ) : (
            <div className="space-y-4 text-center">
              <p className="text-sm text-red-500">
                This confirmation link is invalid or has expired.
              </p>
              <Link href="/auth/signin" className="text-sm text-blue-600 hover:underline">
                Back to sign in
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
