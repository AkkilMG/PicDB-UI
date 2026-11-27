"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { enCommon, esCommon, ruCommon, hiCommon, jaCommon, ptCommon, zhCommon, arCommon, deCommon, filCommon, viCommon, bnCommon, knCommon, trCommon, idCommon, taCommon, mrCommon, teCommon, mlCommon, guCommon, paCommon, haCommon, yoCommon, igCommon, mkCommon, sqCommon, urCommon, faCommon, heCommon, nlCommon, fiCommon, itCommon, frCommon, msCommon, thCommon, siCommon } from '@/config/text/common.text';

const langTextMap = { en: enCommon, es: esCommon, ru: ruCommon, hi: hiCommon, ja: jaCommon, pt: ptCommon, zh: zhCommon, ar: arCommon, de: deCommon, fil: filCommon, vi: viCommon, bn: bnCommon, kn: knCommon, tr: trCommon, id: idCommon, ta: taCommon, mr: mrCommon, te: teCommon, ml: mlCommon, gu: guCommon, pa: paCommon, ha: haCommon, yo: yoCommon, ig: igCommon, mk: mkCommon, sq: sqCommon, ur: urCommon, fa: faCommon, he: heCommon, nl: nlCommon, fi: fiCommon, it: itCommon, fr: frCommon, ms: msCommon, th: thCommon, si: siCommon } as const;

export default function NotFound() {
  const { lang } = useLanguage();
  const t = langTextMap[lang] ?? enCommon;

  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-4 text-ink">
      <div className="app-card w-full max-w-md p-8 text-center sm:p-10">
        <span className="app-badge-accent">Page not found</span>
        <h1 className="mt-5 text-5xl font-bold tracking-tight text-ink">404</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{t.notFound.title}</p>
        <Link href="/" className="app-btn-primary mt-8 w-full">
          <ArrowLeft className="h-4 w-4" />
          {t.notFound.goHome}
        </Link>
      </div>
    </main>
  );
}
