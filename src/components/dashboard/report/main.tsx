"use client";

import { enReport, esReport, hiReport, ruReport } from "@/config/text/report.text";
import ReportForm from "./form";
import { useLanguage } from "@/contexts/language-context";

const langTextMap = { en: enReport, es: esReport, ru: ruReport, hi: hiReport } as const;

export default function Report() {
  const { lang } = useLanguage();
  const data = langTextMap[lang] ?? enReport;

  return (
    <div className="space-y-6">
      <ReportForm data={data} />
    </div>
  );
}