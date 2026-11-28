"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Loader2, Link2 } from "lucide-react";
import AuthShell from "@/components/auth/auth-shell";

function LinkDeviceContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const redeem = async () => {
    if (!token) {
      setError("Missing pairing token.");
      return;
    }
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      const res = await fetch("/api/v1/auth/device-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Failed to link device.");
        return;
      }
      setMessage("Device linked successfully. You can close this page.");
    } catch {
      setError("Failed to link device.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Link this device"
      subtitle="Use a one-time pairing token generated from your signed-in device."
      badge="Device pairing"
    >
      <div className="space-y-4 rounded-2xl border border-line bg-surface p-5">
        {token ? (
          <div className="break-all rounded-xl bg-cream px-3 py-2 text-xs text-ink-soft">{token}</div>
        ) : (
          <div className="text-sm text-red-600">No token provided.</div>
        )}

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600">
            {error}
          </div>
        )}
        {message && (
          <div className="rounded-xl border border-leaf/30 bg-leaf-soft px-3 py-2 text-xs text-leaf">
            {message}
          </div>
        )}

        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            onClick={redeem}
            disabled={loading || !token}
            className="app-btn-primary flex-1"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Linking...
              </>
            ) : (
              <>
                <Link2 className="h-4 w-4" />
                Link device
              </>
            )}
          </button>
          <Link href="/dashboard" className="app-btn-ghost flex-1">
            Go to dashboard
          </Link>
        </div>
      </div>
    </AuthShell>
  );
}

export default function LinkDevicePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-cream">
          <Loader2 className="h-6 w-6 animate-spin text-leaf" />
        </div>
      }
    >
      <LinkDeviceContent />
    </Suspense>
  );
}
