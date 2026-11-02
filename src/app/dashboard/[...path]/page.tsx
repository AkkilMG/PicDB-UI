"use client";

import React, { use } from "react";
import { notFound } from "next/navigation";
import Dashboard from "@/components/dashboard/main/main";
import Policy from "@/components/pop/policy";
import { isValidFolderSegment, joinFolder, ROOT_FOLDER } from "@/lib/types";

interface DashboardPathPageProps {
  params: Promise<{ path: string[] }>;
}

export default function DashboardPathPage({ params }: DashboardPathPageProps) {
  const { path } = use(params);

  let currentPath = ROOT_FOLDER;
  for (const rawSegment of path) {
    let decoded: string;
    try {
      decoded = decodeURIComponent(rawSegment);
    } catch {
      notFound();
      return null;
    }
    if (!isValidFolderSegment(decoded)) {
      notFound();
      return null;
    }
    currentPath = joinFolder(currentPath, decoded);
  }

  return (
    <>
      <Policy />
      <Dashboard currentPath={currentPath} />
    </>
  );
}
