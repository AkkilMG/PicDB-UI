"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/language-context";
import { enCommon, esCommon, ruCommon, hiCommon } from "@/config/text/common.text";

const langTextMap = { en: enCommon, es: esCommon, ru: ruCommon, hi: hiCommon } as const;

export default function NotFound() {
  const { lang } = useLanguage();
  const t = langTextMap[lang] ?? enCommon;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center px-4">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-8">
          {t.notFound.title}
        </p>
        <Link
          href="/"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors inline-block"
        >
          {t.notFound.goHome}
        </Link>
      </div>
    </div>
  );
}
