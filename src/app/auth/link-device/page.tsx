"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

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
      const res = await fetch("/api/auth/device-token", {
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
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white shadow rounded-lg p-6 space-y-4">
        <h1 className="text-xl font-semibold text-gray-900">Link this device</h1>
        <p className="text-sm text-gray-600">
          Use a one-time pairing token generated from your signed-in device.
        </p>
        {token ? (
          <div className="text-xs break-all bg-gray-100 rounded p-2 text-gray-700">{token}</div>
        ) : (
          <div className="text-sm text-red-600">No token provided.</div>
        )}
        {error && <div className="text-sm text-red-600">{error}</div>}
        {message && <div className="text-sm text-green-600">{message}</div>}
        <div className="flex gap-2">
          <button
            onClick={redeem}
            disabled={loading || !token}
            className="px-4 py-2 text-sm rounded bg-blue-600 text-white disabled:opacity-50"
          >
            {loading ? "Linking..." : "Link device"}
          </button>
          <Link href="/dashboard" className="px-4 py-2 text-sm rounded border border-gray-300 text-gray-700">
            Go to dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LinkDevicePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <LinkDeviceContent />
    </Suspense>
  );
}
