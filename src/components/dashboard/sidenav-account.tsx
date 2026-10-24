"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { LogIn, LogOut, Loader2 } from "lucide-react";

export default function SidenavAccount({ text }: { text?: any }) {
  const { data: session, status } = useSession();
  const ac = {
    accountLabel: text?.accountLabel ?? "Account",
    signIn: text?.signIn ?? "Sign in",
    signOut: text?.signOut ?? "Sign out",
  };

  if (status === "loading") {
    return (
      <div className="flex items-center px-3 sm:px-4 py-1.5 sm:py-2 text-sm text-gray-500">
        <Loader2 className="h-4 w-4 animate-spin mr-2" />
      </div>
    );
  }

  if (session?.user) {
    const user = session.user as any;
    const initial = (user.name || user.email || "?").charAt(0).toUpperCase();
    return (
      <div className="px-2 sm:px-3">
        <div className="flex items-center gap-2 mb-2">
          {user.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={user.image} alt="" className="h-8 w-8 rounded-full border border-gray-200" referrerPolicy="no-referrer" />
          ) : (
            <div className="h-8 w-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-semibold">
              {initial}
            </div>
          )}
          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-800 truncate">{user.name || ac.accountLabel}</p>
            <p className="text-xs text-gray-500 truncate">{user.email}</p>
          </div>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex w-full items-center rounded-lg px-3 sm:px-4 py-1.5 sm:py-2 text-sm font-medium hover:bg-[#7DAE78] text-gray-700 hover:text-white transition-colors duration-200"
        >
          <LogOut className="h-4 w-4 mr-2 flex-shrink-0" />
          {ac.signOut}
        </button>
      </div>
    );
  }

  return (
    <div className="px-2 sm:px-3">
      <Link
        href="/auth/signin"
        className="flex items-center rounded-lg px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base font-medium hover:bg-[#7DAE78] text-gray-700 hover:text-white transition-colors duration-200"
      >
        <LogIn className="h-4 w-4 sm:h-5 sm:w-5 mr-1.5 sm:mr-2 flex-shrink-0" />
        <span className="truncate">{ac.signIn}</span>
      </Link>
    </div>
  );
}
