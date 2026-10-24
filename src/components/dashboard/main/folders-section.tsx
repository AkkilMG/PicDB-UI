"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FolderIcon, ChevronRight, FolderPlus, Sparkles } from "lucide-react";
import { useLibrary } from "@/contexts/library-context";
import { fetchFolders, type FolderEntry } from "@/lib/folder";
import { ROOT_FOLDER } from "@/lib/types";

const MAX_VISIBLE = 6;

function FolderSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
      {Array.from({ length: MAX_VISIBLE }).map((_, i) => (
        <div
          key={i}
          className="h-[76px] rounded-2xl border border-gray-100 bg-white overflow-hidden relative"
        >
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-gray-100/80 to-transparent" />
        </div>
      ))}
    </div>
  );
}

interface FoldersSectionProps {
  text?: {
    title?: string;
    manage?: string;
    empty?: string;
    more?: string;
  };
}

export default function FoldersSection({ text }: FoldersSectionProps) {
  const { isSignedIn } = useLibrary();
  const [folders, setFolders] = useState<FolderEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(false);

  const copy = useMemo(
    () => ({
      title: text?.title ?? "Folders",
      manage: text?.manage ?? "Manage folders",
      empty: text?.empty ?? "Organize your images — create your first folder",
      more: text?.more ?? "more",
    }),
    [text]
  );

  useEffect(() => {
    if (!isSignedIn) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetchFolders(ROOT_FOLDER)
      .then((result) => {
        if (!cancelled && result.success && result.folders) setFolders(result.folders);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [isSignedIn]);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 60);
    return () => clearTimeout(timer);
  }, []);

  const visibleFolders = folders.slice(0, MAX_VISIBLE);
  const overflow = folders.length - visibleFolders.length;

  return (
    <section
      className={`mb-6 transition-all duration-500 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#6dbb64] to-emerald-500 shadow-sm">
            <FolderIcon className="h-4 w-4 text-white" />
          </span>
          {copy.title}
        </h2>
        <Link
          href="/dashboard/folder"
          className="group inline-flex items-center gap-0.5 text-sm font-medium text-[#6dbb64] hover:text-[#5aa053] transition-colors"
        >
          {copy.manage}
          <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {loading ? (
        <FolderSkeleton />
      ) : folders.length === 0 ? (
        <Link
          href="/dashboard/folder"
          className="group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-dashed border-[#6dbb64]/40 bg-gradient-to-r from-[#6dbb64]/5 to-emerald-50/40 p-4 transition-all duration-300 hover:border-[#6dbb64]/70 hover:shadow-lg hover:-translate-y-0.5"
        >
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white shadow-sm transition-transform duration-300 group-hover:scale-105">
            <FolderPlus className="h-5 w-5 text-[#6dbb64]" />
          </span>
          <span className="text-sm font-medium text-gray-600">{copy.empty}</span>
          <Sparkles className="ml-auto h-4 w-4 text-[#6dbb64] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </Link>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {visibleFolders.map((folder, index) => (
            <Link
              key={folder.path}
              href={`/dashboard/folder${folder.path.slice(2)}`}
              style={{ animationDelay: `${index * 40}ms` }}
              className="group flex animate-[fadeInUp_0.4s_ease-out_both] items-center gap-2 rounded-2xl border border-gray-200 bg-white p-3 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#6dbb64]/50 hover:shadow-lg"
            >
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#6dbb64]/10 transition-colors duration-300 group-hover:bg-[#6dbb64]/20">
                <FolderIcon className="h-4 w-4 text-[#6dbb64]" />
              </span>
              <span className="truncate text-sm font-medium text-gray-800" title={folder.name}>
                {folder.name}
              </span>
            </Link>
          ))}

          {overflow > 0 && (
            <Link
              href="/dashboard/folder"
              className="group flex items-center justify-center gap-1.5 rounded-2xl border border-dashed border-gray-300 bg-gray-50/60 p-3 text-sm font-semibold text-gray-500 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#6dbb64]/50 hover:bg-[#6dbb64]/5 hover:text-[#6dbb64] hover:shadow-md"
            >
              <span className="text-[#6dbb64]">+{overflow}</span>
              {copy.more}
            </Link>
          )}
        </div>
      )}
    </section>
  );
}
