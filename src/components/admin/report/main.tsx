"use client";


import React, { useEffect, useState } from 'react';
import AdminSidenav from '../sidenav';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ReportsList } from './list';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/language-context';
import { enAdmin, esAdmin, ruAdmin, hiAdmin } from '@/config/text/admin.text';

const langTextMap = { en: enAdmin, es: esAdmin, ru: ruAdmin, hi: hiAdmin } as const;


export default function AdminReport() {
  const { lang } = useLanguage();
  const t = langTextMap[lang] ?? enAdmin;
  return (
    <>
    <div className="flex flex-col md:flex-row h-screen bg-gray-50">
        <AdminSidenav />
        <main className="flex-1 p-4 md:p-8">
          <Card>
            <CardHeader>
              <CardTitle>{t.report.recentReports}</CardTitle>
              <CardDescription>{t.report.reportDesc}</CardDescription>
            </CardHeader>
            <CardContent>
              <ReportsList />
            </CardContent>
          </Card>
        </main>
    </div>
    </>
  );
}