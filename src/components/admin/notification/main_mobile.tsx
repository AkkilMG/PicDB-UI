"use client";


import React, { useEffect, useState } from 'react';
import { enDashboard, esDashboard, hiDashboard, ruDashboard } from '@/config/text/dashboard.text';
import ReportForm from './form';
import { useLanguage } from '@/contexts/language-context';

const langTextMap = { en: enDashboard, es: esDashboard, ru: ruDashboard, hi: hiDashboard } as const;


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