"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { Loader2, Lock, Mail } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import ZohoIcon from "@/components/icons/zoho-icon";
import AuthShell from "@/components/auth/auth-shell";
import { useLanguage } from "@/contexts/language-context";
import { enAuth, esAuth, ruAuth, hiAuth } from "@/config/text/auth.text";
import { getEmailMethods } from "@/lib/auth";
import { providerHint } from "@/lib/identity";

const langTextMap = { en: enAuth, es: esAuth, ru: ruAuth, hi: hiAuth } as const;

function SocialButtons({ callbackUrl, social }: { callbackUrl: string; social: Record<string, string> }) {
  return (
    <div className="space-y-2.5">
      <button
        type="button"
        onClick={() => signIn("google", { callbackUrl })}
        className="app-btn-ghost w-full"
      >
        <FcGoogle className="h-5 w-5" />
        {social.google}
      </button>
      <button
        type="button"
        onClick={() => signIn("github", { callbackUrl })}
        className="app-btn-ghost w-full"
      >
        <FaGithub className="h-5 w-5" />
        {social.github}
      </button>
      <button
        type="button"
        onClick={() => signIn("zoho", { callbackUrl })}
        className="app-btn-ghost w-full"
      >
        <ZohoIcon className="h-5 w-5" />
        {social.zoho}
      </button>
    </div>
  );
}

function SigninContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";
  const { lang } = useLanguage();
  const t = langTextMap[lang] ?? enAuth;
  const s = t.signin;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email || !password) {
      setError(s.errors.fillAll);
      return;
    }
    setError("");
    setIsSubmitting(true);
    try {
      const result = await signIn("credentials", { email, password, redirect: false });
      if (result?.error) {
        const methods = await getEmailMethods(email, 0);
        if (methods.providers.length && !methods.hasPassword) {
          setError(providerHint(methods.providers));
        } else {
          setError(s.errors.invalid);
        }
      } else {
        router.push(callbackUrl);
        router.refresh();
      }
    } catch {
      setError(s.errors.generic);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell title={s.title} subtitle={s.subtitle} badge={s.badge}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="email" className="app-label">
            {s.email}
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mutedInk" />
            <input
              id="email"
              type="email"
              placeholder={s.emailPlaceholder}
              className="app-input pl-10"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="app-label">
            {s.password}
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mutedInk" />
            <input
              id="password"
              type="password"
              placeholder={s.passwordPlaceholder}
              className="app-input pl-10"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
            />
          </div>
        </div>

        {error && (
          <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600">
            {error}
          </p>
        )}

        <button type="submit" className="app-btn-primary w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              {s.submitting}
            </>
          ) : (
            s.submit
          )}
        </button>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-line" />
        </div>
        <div className="relative flex justify-center">
          <span className="bg-cream px-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-mutedInk">
            {t.or}
          </span>
        </div>
      </div>

      <SocialButtons callbackUrl={callbackUrl} social={t.social} />

      <p className="mt-6 text-center text-sm text-ink-soft">
        {s.noAccount}{" "}
        <Link href="/signup" className="font-semibold text-leaf hover:underline">
          {s.signUp}
        </Link>
      </p>
    </AuthShell>
  );
}

export default function SigninPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-cream">
          <Loader2 className="h-6 w-6 animate-spin text-leaf" />
        </div>
      }
    >
      <SigninContent />
    </Suspense>
  );
}
