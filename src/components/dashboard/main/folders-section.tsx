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
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
      {Array.from({ length: MAX_VISIBLE }).map((_, i) => (
        <div
          key={i}
          className="relative h-[70px] overflow-hidden rounded-2xl border border-line bg-white"
        >
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-cream to-transparent" />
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
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-base font-semibold text-ink">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-leaf/10 text-leaf">
            <FolderIcon className="h-4 w-4" />
          </span>
          {copy.title}
        </h2>
        <Link
          href="/dashboard/folder"
          className="group inline-flex items-center gap-0.5 text-xs font-semibold text-leaf transition-colors hover:text-ink"
        >
          {copy.manage}
          <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {loading ? (
        <FolderSkeleton />
      ) : folders.length === 0 ? (
        <Link
          href="/dashboard/folder"
          className="group flex items-center gap-3 rounded-2xl border border-dashed border-line bg-white p-4 transition-colors hover:border-leaf/50 hover:bg-cream/60"
        >
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-leaf/10 text-leaf">
            <FolderPlus className="h-5 w-5" />
          </span>
          <span className="text-sm font-medium text-ink-soft">{copy.empty}</span>
          <Sparkles className="ml-auto h-4 w-4 text-leaf opacity-0 transition-opacity group-hover:opacity-100" />
        </Link>
      ) : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
          {visibleFolders.map((folder, index) => (
            <Link
              key={folder.path}
              href={`/dashboard/folder${folder.path.slice(2)}`}
              style={{ animationDelay: `${index * 40}ms` }}
              className="group flex animate-[fadeInUp_0.4s_ease-out_both] items-center gap-2 rounded-2xl border border-line bg-white p-3 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-leaf/40 hover:shadow-md"
            >
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-leaf/10 text-leaf transition-colors group-hover:bg-leaf/20">
                <FolderIcon className="h-4 w-4" />
              </span>
              <span className="truncate text-sm font-medium text-ink" title={folder.name}>
                {folder.name}
              </span>
            </Link>
          ))}

          {overflow > 0 && (
            <Link
              href="/dashboard/folder"
              className="group flex items-center justify-center gap-1.5 rounded-2xl border border-dashed border-line bg-white/60 p-3 text-xs font-semibold text-mutedInk transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-leaf/40 hover:bg-cream hover:text-ink"
            >
              <span className="text-leaf">+{overflow}</span>
              {copy.more}
            </Link>
          )}
        </div>
      )}
    </section>
  );
}
