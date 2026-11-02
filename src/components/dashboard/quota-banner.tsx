"use client";

import Link from "next/link";
import { useLibrary } from "@/contexts/library-context";
import { ANONYMOUS_STORAGE_LIMIT_BYTES } from "@/lib/types";
import { AlertTriangle, LogIn } from "lucide-react";

export default function QuotaBanner({ text }: { text?: any }) {
  const { isSignedIn, storageUsed, quotaExceeded } = useLibrary();
  const q = text?.quota ?? {
    reachedTitle: "You've reached the 100MB anonymous storage limit",
    approachingTitle: "You're approaching the 100MB anonymous storage limit",
    reachedBody: "Sign in to keep storing images — you cannot save more than 100MB without an account.",
    approachingBody: "Sign in to remove the limit, sync your library across devices, and create folders.",
    used: "Used:",
    signIn: "Sign in",
  };

  if (isSignedIn) return null;

  const pct = Math.min(100, (storageUsed / ANONYMOUS_STORAGE_LIMIT_BYTES) * 100);
  if (pct < 80 && !quotaExceeded) return null;

  const formatSize = (bytes: number) => {
    if (bytes >= 1073741824) return (bytes / 1073741824).toFixed(2) + " GB";
    if (bytes >= 1048576) return (bytes / 1048576).toFixed(2) + " MB";
    if (bytes >= 1024) return (bytes / 1024).toFixed(2) + " KB";
    return bytes + " bytes";
  };

  return (
    <div
      className={`mb-4 animate-in fade-in slide-in-from-top-2 rounded-2xl border p-4 shadow-sm duration-300 ${
        quotaExceeded ? "border-red-200 bg-red-50" : "border-amberAccent/40 bg-amberAccent/10"
      }`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <span
            className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl ${
              quotaExceeded ? "bg-red-100 text-red-600" : "bg-white text-amber-600"
            }`}
          >
            <AlertTriangle className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className={`text-sm font-semibold ${quotaExceeded ? "text-red-800" : "text-ink"}`}>
              {quotaExceeded ? q.reachedTitle : q.approachingTitle}
            </p>
            <p className={`mt-0.5 text-sm ${quotaExceeded ? "text-red-700" : "text-ink-soft"}`}>
              {quotaExceeded ? q.reachedBody : q.approachingBody}{" "}
              <span className="font-medium">
                {q.used} {formatSize(storageUsed)} / {formatSize(ANONYMOUS_STORAGE_LIMIT_BYTES)}
              </span>
            </p>
            <div className="mt-2 h-1.5 w-full max-w-sm overflow-hidden rounded-full bg-white/80">
              <div
                className={`h-full rounded-full transition-all duration-500 ease-out ${
                  quotaExceeded ? "bg-red-500" : "bg-amber-500"
                }`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>
        <Link
          href="/signin"
          className={`inline-flex flex-shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors ${
            quotaExceeded ? "bg-red-600 hover:bg-red-700" : "bg-ink hover:bg-ink/90"
          }`}
        >
          <LogIn className="h-4 w-4" />
          {q.signIn}
        </Link>
      </div>
    </div>
  );
}
