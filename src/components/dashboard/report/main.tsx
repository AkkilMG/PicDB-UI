"use client";

import { enReport, esReport, ruReport, hiReport, jaReport, ptReport, zhReport, arReport, deReport, filReport, viReport, bnReport, knReport, trReport, idReport, taReport, mrReport, teReport, mlReport, guReport, paReport, haReport, yoReport, igReport, mkReport, sqReport, urReport, faReport, heReport, nlReport, fiReport, itReport, frReport, msReport, thReport, siReport } from '@/config/text/report.text';
import ReportForm from "./form";
import { useLanguage } from "@/contexts/language-context";

const langTextMap = { en: enReport, es: esReport, ru: ruReport, hi: hiReport, ja: jaReport, pt: ptReport, zh: zhReport, ar: arReport, de: deReport, fil: filReport, vi: viReport, bn: bnReport, kn: knReport, tr: trReport, id: idReport, ta: taReport, mr: mrReport, te: teReport, ml: mlReport, gu: guReport, pa: paReport, ha: haReport, yo: yoReport, ig: igReport, mk: mkReport, sq: sqReport, ur: urReport, fa: faReport, he: heReport, nl: nlReport, fi: fiReport, it: itReport, fr: frReport, ms: msReport, th: thReport, si: siReport } as const;

export default function Report() {
  const { lang } = useLanguage();
  const data = langTextMap[lang] ?? enReport;

  return (
    <div className="space-y-6">
      <ReportForm data={data} />
    </div>
  );
}