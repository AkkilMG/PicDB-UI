"use client";


import React, { useEffect, useState } from 'react';
import { enDashboard, esDashboard, ruDashboard, hiDashboard, jaDashboard, ptDashboard, zhDashboard, arDashboard, deDashboard, filDashboard, viDashboard, bnDashboard, knDashboard, trDashboard, idDashboard, taDashboard, mrDashboard, teDashboard, mlDashboard, guDashboard, paDashboard, haDashboard, yoDashboard, igDashboard, mkDashboard, sqDashboard, urDashboard, faDashboard, heDashboard, nlDashboard, fiDashboard, itDashboard, frDashboard, msDashboard, thDashboard, siDashboard } from '@/config/text/dashboard.text';
import ReportForm from './form';
import { useLanguage } from '@/contexts/language-context';

const langTextMap = { en: enDashboard, es: esDashboard, ru: ruDashboard, hi: hiDashboard, ja: jaDashboard, pt: ptDashboard, zh: zhDashboard, ar: arDashboard, de: deDashboard, fil: filDashboard, vi: viDashboard, bn: bnDashboard, kn: knDashboard, tr: trDashboard, id: idDashboard, ta: taDashboard, mr: mrDashboard, te: teDashboard, ml: mlDashboard, gu: guDashboard, pa: paDashboard, ha: haDashboard, yo: yoDashboard, ig: igDashboard, mk: mkDashboard, sq: sqDashboard, ur: urDashboard, fa: faDashboard, he: heDashboard, nl: nlDashboard, fi: fiDashboard, it: itDashboard, fr: frDashboard, ms: msDashboard, th: thDashboard, si: siDashboard } as const;


export default function MobileReport() {
  const [policy, setPolicy] = useState<boolean>(true);
  const { lang } = useLanguage();
  const data = langTextMap[lang] ?? enDashboard;

  useEffect(() => {
      const policyAccepted = localStorage.getItem("policyAccepted") === "true";
      if (!policyAccepted) {
          setPolicy(false);
      } else setPolicy(true)
  }, []);
  
  const [id, setId] = useState<string>('');
 
  return (
    <>
    {!id && <></> }
    <div className="space-y-6">
      <div>
        <p className="app-label">Broadcasts</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Send notification
        </h1>
        <p className="mt-1 text-sm text-ink-soft">
          Publish a message to every PikDB user.
        </p>
      </div>
      <ReportForm />
    </div>
    </>
  );
}