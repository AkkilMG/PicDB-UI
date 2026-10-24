"use client"

import { useState } from "react"
import Link from "next/link"
import { signIn as nextAuthSignIn } from "next-auth/react"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ConfirmLinkFormProps {
  token: string
  email: string
  provider: string
  cancelHref: string
}

export default function ConfirmLinkForm({
  token,
  email,
  provider,
  cancelHref,
}: ConfirmLinkFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  const handleConfirm = async () => {
    setError("")
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/auth/confirm-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, decision: "yes" }),
      })
      const data = await response.json()

      if (!response.ok || !data.provider || !data.callbackUrl) {
        setError(data.message || "This confirmation link is invalid or has expired.")
        setIsSubmitting(false)
        return
      }

      await nextAuthSignIn(data.provider, { callbackUrl: data.callbackUrl })
    } catch {
      setError("An error occurred. Please try again.")
      setIsSubmitting(false)
    }
  }

  return (
    <div className="w-full space-y-4">
      <p className="text-sm text-muted-foreground">
        The account related to <strong>{email}</strong> and the <strong>{provider}</strong>{" "}
        account you are trying to log in/sign up with are the same. If this is the same
        account, click Yes. If not, please check again, as both are related email IDs.
      </p>

      <Button
        type="button"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white"
        disabled={isSubmitting}
        onClick={handleConfirm}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Continuing
          </>
        ) : (
          "Yes, this is my account"
        )}
      </Button>

      <Button type="button" variant="outline" className="w-full" asChild>
        <Link href={cancelHref}>No, this is not my account</Link>
      </Button>

      {error && <p className="text-sm text-red-500 text-center">{error}</p>}
    </div>
  )
}
