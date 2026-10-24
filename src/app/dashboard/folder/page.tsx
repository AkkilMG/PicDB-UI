"use client";

import React, { useMemo } from "react";
import { enDashboard, esDashboard, hiDashboard, ruDashboard } from "@/config/text/dashboard.text";
import Sidenav from "@/components/dashboard/sidenav";
import FolderView from "@/components/dashboard/folder/folder-view";
import { useLanguage } from "@/contexts/language-context";
import { ROOT_FOLDER } from "@/lib/types";

const langTextMap = { en: enDashboard, es: esDashboard, ru: ruDashboard, hi: hiDashboard } as const;

export default function FolderPage() {
  const { lang } = useLanguage();
  const data = useMemo(() => langTextMap[lang] ?? enDashboard, [lang]);

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-50">
      <Sidenav />
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <FolderView currentPath={ROOT_FOLDER} text={data} />
      </main>
    </div>
  );
}
