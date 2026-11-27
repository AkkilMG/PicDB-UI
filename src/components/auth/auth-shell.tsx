"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import type { ReactNode } from "react";
import PikDBLogo from "@/components/icons/pikdb-logo";
import uploadAniData from "@/assets/upload.json";
import { useLanguage } from "@/contexts/language-context";
import { enAuth, esAuth, ruAuth, hiAuth, jaAuth, ptAuth, zhAuth, arAuth, deAuth, filAuth, viAuth, bnAuth, knAuth, trAuth, idAuth, taAuth, mrAuth, teAuth, mlAuth, guAuth, paAuth, haAuth, yoAuth, igAuth, mkAuth, sqAuth, urAuth, faAuth, heAuth, nlAuth, fiAuth, itAuth, frAuth, msAuth, thAuth, siAuth } from '@/config/text/auth.text';

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });
const langTextMap = { en: enAuth, es: esAuth, ru: ruAuth, hi: hiAuth, ja: jaAuth, pt: ptAuth, zh: zhAuth, ar: arAuth, de: deAuth, fil: filAuth, vi: viAuth, bn: bnAuth, kn: knAuth, tr: trAuth, id: idAuth, ta: taAuth, mr: mrAuth, te: teAuth, ml: mlAuth, gu: guAuth, pa: paAuth, ha: haAuth, yo: yoAuth, ig: igAuth, mk: mkAuth, sq: sqAuth, ur: urAuth, fa: faAuth, he: heAuth, nl: nlAuth, fi: fiAuth, it: itAuth, fr: frAuth, ms: msAuth, th: thAuth, si: siAuth } as const;

interface AuthShellProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  badge?: string;
}

export default function AuthShell({ title, subtitle, children, footer, badge }: AuthShellProps) {
  const { lang } = useLanguage();
  const t = langTextMap[lang] ?? enAuth;

  return (
    <main className="flex min-h-screen bg-cream text-ink">
      <div className="flex flex-1 flex-col">
        <div className="px-6 pt-6 sm:px-10">
          <Link href="/" className="inline-flex">
            <PikDBLogo tone="light" size={34} />
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-10">
          <div className="w-full max-w-md">
            {badge && <span className="app-badge-accent mb-4">{badge}</span>}
            <h1 className="text-3xl font-bold tracking-tight text-ink">{title}</h1>
            {subtitle && <p className="mt-2 text-sm text-ink-soft">{subtitle}</p>}
            <div className="mt-7">{children}</div>
            {footer && <div className="mt-6">{footer}</div>}
          </div>
        </div>

        <p className="px-6 pb-6 text-center text-[11px] text-mutedInk sm:px-10">
          {t.shell.footer}
        </p>
      </div>

      <div className="relative hidden w-[46%] items-center justify-center overflow-hidden bg-gradient-to-br from-leaf via-[#6e9c4a] to-limeAccent p-10 lg:flex">
        <div className="absolute -left-16 top-10 h-56 w-56 rounded-full bg-white/15 blur-2xl" />
        <div className="absolute -right-10 bottom-8 h-64 w-64 rounded-full bg-white/20 blur-3xl" />
        <div className="relative w-full max-w-lg rounded-[2.2rem] border border-white/25 bg-white/10 p-6 shadow-2xl backdrop-blur">
          <div className="rounded-[1.6rem] bg-cream/95 p-4">
            <Lottie animationData={uploadAniData} loop autoplay />
          </div>
          <div className="mt-5 flex items-center justify-between text-white">
            <div>
              <p className="text-sm font-semibold">{t.shell.visualTitle}</p>
              <p className="text-[11px] text-white/70">{t.shell.visualSubtitle}</p>
            </div>
            <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-semibold">
              PikDB
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
