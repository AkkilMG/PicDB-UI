"use client";

import { useState } from "react";
import { CheckCircle, Loader2, Lock, Mail } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { getEmailMethods } from "@/lib/auth";
import { providerHint } from "@/lib/identity";
import { signIn as nextAuthSignIn } from "next-auth/react";

export default function SigninForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [step, setStep] = useState<"email" | "password">("email");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isEmailValid, setIsEmailValid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleEmailVerification = async (which: number) => {
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setError("");
    setIsVerifying(true);

    try {
      const methods = await getEmailMethods(email, which);

      if (methods.valid) {
        if (methods.providers.length && !methods.hasPassword) {
          setError(providerHint(methods.providers));
          return;
        }
        setIsEmailValid(true);
        setStep("password");
      } else {
        setError(
          methods.providers.length ? providerHint(methods.providers) : "This email address is not valid"
        );
      }
    } catch {
      setError("An error occurred while verifying your email");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const result = await nextAuthSignIn("credentials", { email, password, redirect: false });
      if (result?.error) {
        setError("Invalid email or password");
        return;
      }
      const sessionRes = await fetch("/api/auth/session");
      const session = await sessionRes.json();
      if (session?.user?.role !== "admin") {
        setError("This account does not have admin access");
        return;
      }
      window.location.href = "/admin/analysis";
    } catch {
      setError("Invalid email or password");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit}>
        {step === "email" ? (
          <div className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mutedInk" />
              <input
                id="email"
                type="email"
                placeholder="Admin email address"
                value={email}
                className="app-input pl-10 pr-10"
                onChange={(event) => {
                  setEmail(event.target.value);
                  setIsEmailValid(false);
                }}
              />
              {isEmailValid && (
                <div className="absolute inset-y-0 right-3 flex items-center">
                  <CheckCircle className="h-4 w-4 text-leaf" />
                </div>
              )}
            </div>

            <button
              type="button"
              className="app-btn-primary w-full"
              onClick={() => handleEmailVerification(0)}
              disabled={isVerifying}
            >
              {isVerifying ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying
                </>
              ) : (
                "Continue"
              )}
            </button>

            <div className="relative py-1">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-line" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-cream px-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-mutedInk">
                  Or
                </span>
              </div>
            </div>

            <button
              type="button"
              className="app-btn-ghost w-full"
              onClick={() => nextAuthSignIn("google", { callbackUrl: "/admin/analysis" })}
            >
              <FcGoogle className="h-5 w-5" />
              Continue with Google
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl border border-line bg-surface px-3 py-2 text-xs text-ink-soft">
              Signing in as <span className="font-semibold text-ink">{email}</span>
              <button
                type="button"
                onClick={() => {
                  setStep("email");
                  setIsEmailValid(false);
                  setPassword("");
                  setError("");
                }}
                className="ml-2 font-semibold text-leaf hover:underline"
              >
                Change
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mutedInk" />
              <input
                id="password"
                type="password"
                placeholder="Password"
                value={password}
                className="app-input pl-10"
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
              />
            </div>
            <button type="submit" className="app-btn-primary w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing in
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </div>
        )}

        {error && (
          <p className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-center text-xs text-red-600">
            {error}
          </p>
        )}
      </form>
    </div>
  );
}
