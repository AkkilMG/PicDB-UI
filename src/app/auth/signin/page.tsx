"use client";

import type React from "react";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Mail, Lock } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import ZohoIcon from "@/components/icons/zoho-icon";
import PikDBLogo from "@/components/icons/pikdb-logo";
import { useLanguage } from "@/contexts/language-context";
import { enAuth, esAuth, ruAuth, hiAuth } from "@/config/text/auth.text";
import { getEmailMethods } from "@/lib/auth";
import { providerHint } from "@/lib/identity";

const langTextMap = { en: enAuth, es: esAuth, ru: ruAuth, hi: hiAuth } as const;

function SocialButtons({ callbackUrl, social }: { callbackUrl: string; social: any }) {
  return (
    <div className="space-y-3">
      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() => signIn("google", { callbackUrl })}
      >
        <FcGoogle className="h-5 w-5 mr-2" />
        {social.google}
      </Button>
      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() => signIn("github", { callbackUrl })}
      >
        <FaGithub className="h-5 w-5 mr-2" />
        {social.github}
      </Button>
      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() => signIn("zoho", { callbackUrl })}
      >
        <ZohoIcon className="h-5 w-5 mr-2" />
        {social.zoho}
      </Button>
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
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
    <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
      <Link href="/" className="flex justify-center mb-6">
        <PikDBLogo tone="light" size={40} />
      </Link>
      <h1 className="text-2xl font-semibold text-gray-900 text-center">{s.title}</h1>
      <p className="text-sm text-gray-500 text-center mt-1 mb-6">
        {s.subtitle}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">{s.email}</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              id="email"
              type="email"
              placeholder={s.emailPlaceholder}
              className="pl-10"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">{s.password}</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              id="password"
              type="password"
              placeholder={s.passwordPlaceholder}
              className="pl-10"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>
        </div>
        <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {s.submitting}
            </>
          ) : (
            s.submit
          )}
        </Button>
      </form>

      {error && <p className="text-sm text-red-500 mt-3 text-center">{error}</p>}

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-gray-200" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-white px-2 text-gray-400">{t.or}</span>
        </div>
      </div>

      <SocialButtons callbackUrl={callbackUrl} social={t.social} />

      <p className="text-sm text-gray-500 text-center mt-6">
        {s.noAccount}{" "}
        <Link href="/auth/signup" className="text-blue-600 hover:underline font-medium">
          {s.signUp}
        </Link>
      </p>
    </div>
  );
}

export default function SigninPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Suspense
        fallback={
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-6 w-6 animate-spin text-gray-400" />
          </div>
        }
      >
        <SigninContent />
      </Suspense>
    </div>
  );
}
