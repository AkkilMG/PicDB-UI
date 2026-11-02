"use client";

import React, { use, useMemo } from "react";
import { enDashboard, esDashboard, hiDashboard, ruDashboard } from "@/config/text/dashboard.text";
import FolderView from "@/components/dashboard/folder/folder-view";
import { useLanguage } from "@/contexts/language-context";
import { joinFolder, ROOT_FOLDER } from "@/lib/types";

const langTextMap = { en: enDashboard, es: esDashboard, ru: ruDashboard, hi: hiDashboard } as const;

interface FolderPathPageProps {
  params: Promise<{ path: string[] }>;
}

export default function FolderPathPage({ params }: FolderPathPageProps) {
  const { path } = use(params);
  const { lang } = useLanguage();
  const data = useMemo(() => langTextMap[lang] ?? enDashboard, [lang]);

  const currentPath = useMemo(() => {
    let acc = ROOT_FOLDER;
    for (const seg of path) acc = joinFolder(acc, decodeURIComponent(seg));
    return acc;
  }, [path]);

  return (
    <div className="space-y-6">
      <FolderView currentPath={currentPath} text={data} />
    </div>
  );
}
