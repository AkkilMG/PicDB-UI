"use client";

import Link from "next/link";
import AuthShell from "@/components/auth/auth-shell";
import SigninForm from "@/components/auth/signin-form";

export default function AdminSignInPage() {
  return (
    <AuthShell
      title="Welcome back, admin"
      subtitle="Sign in to manage reports, testimonials, and platform notices."
      badge="Admin access"
      footer={
        <div className="flex flex-col items-center gap-1 text-xs text-mutedInk">
          <p>
            Need an admin account?{" "}
            <Link href="/admin/signup" className="font-semibold text-leaf hover:underline">
              Register
            </Link>
          </p>
          <Link href="/signin" className="font-semibold text-ink hover:underline">
            Go to user sign in
          </Link>
        </div>
      }
    >
      <SigninForm />
    </AuthShell>
  );
}
