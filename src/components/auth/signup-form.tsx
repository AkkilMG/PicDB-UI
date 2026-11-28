"use client";

import { useState } from "react";
import { CheckCircle, Loader2, Mail, User } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { getEmailMethods, redirectToProvider } from "@/lib/auth";
import { providerHint } from "@/lib/identity";
import { AUTH_SERVER_URL, AUTH_CLIENT_ID } from "@/config/env.config";

function buildAdminSignUpUrl(email: string, name: string): string {
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const redirectUri = `${origin}/api/v1/auth/callback`;
  const url = new URL("/signup", AUTH_SERVER_URL);
  url.searchParams.set("client_id", AUTH_CLIENT_ID);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("state", "/admin/analysis");
  url.searchParams.set("email", email);
  url.searchParams.set("name", name);
  return url.toString();
}

export default function SignupForm() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [step, setStep] = useState<"email" | "redirect">("email");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isEmailValid, setIsEmailValid] = useState(false);
  const [error, setError] = useState("");

  const handleEmailVerification = async (which: number) => {
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }
    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }

    setError("");
    setIsVerifying(true);

    try {
      const methods = await getEmailMethods(email, which);
      if (methods.valid) {
        setIsEmailValid(true);
        setStep("redirect");
      } else {
        setError(
          methods.providers.length
            ? providerHint(methods.providers)
            : methods.message || "This email address is not valid"
        );
      }
    } catch {
      setError("An error occurred while verifying your email");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleSubmit = () => {
    window.location.href = buildAdminSignUpUrl(email, name);
  };

  return (
    <div className="w-full">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (step === "email") {
            handleEmailVerification(1);
          } else {
            handleSubmit();
          }
        }}
      >
        {step === "email" ? (
          <div className="space-y-4">
            <div className="relative">
              <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mutedInk" />
              <input
                id="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Full name"
                className="app-input pl-10"
                autoComplete="name"
              />
            </div>

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mutedInk" />
              <input
                id="email-signup"
                type="email"
                placeholder="Admin email address"
                value={email}
                className="app-input pl-10 pr-10"
                onChange={(event) => {
                  setEmail(event.target.value);
                  setIsEmailValid(false);
                }}
                autoComplete="email"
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
              onClick={() => handleEmailVerification(1)}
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
              onClick={() => redirectToProvider("google", "/admin/analysis")}
            >
              <FcGoogle className="h-5 w-5" />
              Continue with Google
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl border border-line bg-surface px-3 py-2 text-xs text-ink-soft">
              Creating admin for <span className="font-semibold text-ink">{email}</span>
              <button
                type="button"
                onClick={() => {
                  setStep("email");
                  setIsEmailValid(false);
                  setError("");
                }}
                className="ml-2 font-semibold text-leaf hover:underline"
              >
                Change
              </button>
            </div>
            <button type="submit" className="app-btn-primary w-full">
              Create admin account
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
