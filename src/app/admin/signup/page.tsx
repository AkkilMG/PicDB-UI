"use client";

import Link from "next/link";
import AuthShell from "@/components/auth/auth-shell";
import SignupForm from "@/components/auth/signup-form";

export default function AdminSignUpPage() {
  return (
    <AuthShell
      title="Create an admin account"
      subtitle="Register a new administrator for the PikDB control room."
      badge="Admin access"
      footer={
        <div className="flex flex-col items-center gap-1 text-xs text-mutedInk">
          <p>
            Already have admin access?{" "}
            <Link href="/admin" className="font-semibold text-leaf hover:underline">
              Sign in
            </Link>
          </p>
          <Link href="/signup" className="font-semibold text-ink hover:underline">
            Go to user sign up
          </Link>
        </div>
      }
    >
      <SignupForm />
    </AuthShell>
  );
}
