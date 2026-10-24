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
      className={`mb-4 rounded-2xl border p-4 shadow-sm animate-in fade-in slide-in-from-top-2 duration-300 ${
        quotaExceeded ? "bg-red-50 border-red-200" : "bg-amber-50 border-amber-200"
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <span
            className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl ${
              quotaExceeded ? "bg-red-100" : "bg-amber-100"
            }`}
          >
            <AlertTriangle className={`h-5 w-5 ${quotaExceeded ? "text-red-500" : "text-amber-500"}`} />
          </span>
          <div className="min-w-0">
            <p className={`text-sm font-semibold ${quotaExceeded ? "text-red-800" : "text-amber-800"}`}>
              {quotaExceeded
                ? q.reachedTitle
                : q.approachingTitle}
            </p>
            <p className={`text-sm mt-0.5 ${quotaExceeded ? "text-red-700" : "text-amber-700"}`}>
              {quotaExceeded
                ? q.reachedBody
                : q.approachingBody}{" "}
              <span className="font-medium">
                {q.used} {formatSize(storageUsed)} / {formatSize(ANONYMOUS_STORAGE_LIMIT_BYTES)}
              </span>
            </p>
            <div className="mt-2 h-2 w-full max-w-sm rounded-full bg-white/70 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ease-out bg-gradient-to-r ${
                  quotaExceeded ? "from-red-500 to-red-600" : "from-amber-400 to-amber-500"
                }`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>
        <Link
          href="/auth/signin"
          className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white flex-shrink-0 shadow-sm transition-all duration-300 hover:shadow-md ${
            quotaExceeded ? "bg-red-600 hover:bg-red-700" : "bg-[#6dbb64] hover:bg-[#7DAE78]"
          }`}
        >
          <LogIn className="h-4 w-4" />
          {q.signIn}
        </Link>
      </div>
    </div>
  );
}
