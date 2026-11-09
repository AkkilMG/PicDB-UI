"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { redirectToProvider } from "@/lib/auth";

interface ConfirmLinkFormProps {
  token: string;
  email: string;
  provider: string;
  cancelHref: string;
}

export default function ConfirmLinkForm({
  token: _token,
  email,
  provider,
  cancelHref,
}: ConfirmLinkFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleConfirm = () => {
    setIsSubmitting(true);
    // Redirect to auth server — it handles account linking natively.
    const providerKey = provider.toLowerCase();
    redirectToProvider(providerKey, "/dashboard");
  };

  return (
    <div className="w-full space-y-4">
      <p className="text-sm text-ink-soft">
        The account related to <strong>{email}</strong> and the <strong>{provider}</strong>{" "}
        account you are trying to log in/sign up with are the same. If this is the same
        account, click Yes. If not, please check again, as both are related email IDs.
      </p>

      <Button
        type="button"
        className="w-full"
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
    </div>
  );
}
