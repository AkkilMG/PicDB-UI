"use client";

import type React from "react";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Mail, Lock, User } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import ZohoIcon from "@/components/icons/zoho-icon";
import PikDBLogo from "@/components/icons/pikdb-logo";
import { useLanguage } from "@/contexts/language-context";
import { enAuth, esAuth, ruAuth, hiAuth } from "@/config/text/auth.text";
import { providerHint } from "@/lib/identity";

const langTextMap = { en: enAuth, es: esAuth, ru: ruAuth, hi: hiAuth } as const;

export default function SignupPage() {
  const router = useRouter();
  const { lang } = useLanguage();
  const t = langTextMap[lang] ?? enAuth;
  const s = t.signup;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError(s.errors.fillAll);
      return;
    }
    if (password.length < 8) {
      setError(s.errors.shortPassword);
      return;
    }
    setError("");
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!data.success) {
        const providers = Array.isArray(data.providers) ? data.providers : [];
        setError(providers.length && !data.hasPassword ? providerHint(providers) : (data.message || s.errors.failed));
        return;
      }
      const result = await signIn("credentials", { email, password, redirect: false });
      if (result?.error) {
        router.push("/auth/signin");
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch {
      setError(s.errors.generic);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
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
            <Label htmlFor="name">{s.name}</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                id="name"
                type="text"
                placeholder={s.namePlaceholder}
                className="pl-10"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
              />
            </div>
          </div>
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
                autoComplete="new-password"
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

        <div className="space-y-3">
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
          >
            <FcGoogle className="h-5 w-5 mr-2" />
            {t.social.google}
          </Button>
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={() => signIn("github", { callbackUrl: "/dashboard" })}
          >
            <FaGithub className="h-5 w-5 mr-2" />
            {t.social.github}
          </Button>
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={() => signIn("zoho", { callbackUrl: "/dashboard" })}
          >
            <ZohoIcon className="h-5 w-5 mr-2" />
            {t.social.zoho}
          </Button>
        </div>

        <p className="text-sm text-gray-500 text-center mt-6">
          {s.haveAccount}{" "}
          <Link href="/auth/signin" className="text-blue-600 hover:underline font-medium">
            {s.signIn}
          </Link>
        </p>
      </div>
    </div>
  );
}
