"use client";


import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ReportsList } from './list';
import { useLanguage } from '@/contexts/language-context';
import { enAdmin, esAdmin, ruAdmin, hiAdmin } from '@/config/text/admin.text';

const langTextMap = { en: enAdmin, es: esAdmin, ru: ruAdmin, hi: hiAdmin } as const;


export default function AdminReport() {
  const { lang } = useLanguage();
  const t = langTextMap[lang] ?? enAdmin;
  return (
    <div className="space-y-6">
      <div>
        <p className="app-label">Moderation</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {t.report.recentReports}
        </h1>
        <p className="mt-1 text-sm text-ink-soft">{t.report.reportDesc}</p>
      </div>
      <Card className="app-card">
        <CardHeader>
          <CardTitle className="text-base">{t.report.recentReports}</CardTitle>
          <CardDescription>{t.report.reportDesc}</CardDescription>
        </CardHeader>
        <CardContent>
          <ReportsList />
        </CardContent>
      </Card>
    </div>
  );
}