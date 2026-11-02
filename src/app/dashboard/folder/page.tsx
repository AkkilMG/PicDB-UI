"use client";

import React, { useMemo } from "react";
import { enDashboard, esDashboard, hiDashboard, ruDashboard } from "@/config/text/dashboard.text";
import FolderView from "@/components/dashboard/folder/folder-view";
import { useLanguage } from "@/contexts/language-context";
import { ROOT_FOLDER } from "@/lib/types";

const langTextMap = { en: enDashboard, es: esDashboard, ru: ruDashboard, hi: hiDashboard } as const;

export default function FolderPage() {
  const { lang } = useLanguage();
  const data = useMemo(() => langTextMap[lang] ?? enDashboard, [lang]);

  return (
    <div className="space-y-6">
      <FolderView currentPath={ROOT_FOLDER} text={data} />
    </div>
  );
}
