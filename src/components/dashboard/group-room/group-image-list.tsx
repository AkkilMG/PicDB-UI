"use client";

import { useState } from "react";
import type { ImageMessage } from "@/lib/types";
import { Download, Eye, Grid3X3, List } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface GroupImageListProps {
  messages: ImageMessage[];
  username: string;
  onImageClick: (image: ImageMessage) => void;
  onImageDelete?: (imageId: string) => void;
  data: any;
}

export function GroupImageList({
  data,
  messages,
  username,
  onImageClick,
}: GroupImageListProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const formatFileSize = (bytes: number) => {
    if (bytes >= 1073741824) return (bytes / 1073741824).toFixed(2) + " GB";
    else if (bytes >= 1048576) return (bytes / 1048576).toFixed(2) + " MB";
    else if (bytes >= 1024) return (bytes / 1024).toFixed(2) + " KB";
    else return bytes + data.extra.groupImageList.bytes;
  };

  const GridView = () => (
    <div className="grid max-h-[calc(100vh-320px)] grid-cols-1 gap-3 overflow-y-auto sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {messages.length > 0 ? (
        messages.map((message) => (
          <div
            key={message.id}
            className="group relative cursor-pointer overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            onClick={() => onImageClick(message)}
          >
            <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-cream">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={message.imageUrl || "/placeholder.svg"}
                alt={message.title || data.extra.groupImageList.image}
                className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-200 group-hover:bg-black/20 group-hover:opacity-100">
                <div className="flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onImageClick(message);
                    }}
                    className="rounded-full bg-surface/90 p-2 text-ink backdrop-blur-sm transition-colors hover:bg-surface"
                    aria-label="View image"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(message.downloadUrl, "_blank");
                    }}
                    className="rounded-full bg-surface/90 p-2 text-ink backdrop-blur-sm transition-colors hover:bg-surface"
                    aria-label="Download image"
                  >
                    <Download className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <span
                className={cn(
                  "absolute left-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-semibold",
                  message.username === username
                    ? "bg-ink text-bg"
                    : "bg-surface/90 text-ink backdrop-blur-sm"
                )}
              >
                {message.username === username ? data.extra.groupImageList.you : message.username}
              </span>
            </div>

            <div className="p-3">
              <h3 className="truncate text-sm font-medium text-ink">{message.title}</h3>
              <div className="mt-1 flex items-center justify-between text-[11px] text-mutedInk">
                <span>{format(new Date(message.timestamp), "MMM dd")}</span>
                <span>{message.size && formatFileSize(message.size)}</span>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="col-span-full flex flex-col items-center justify-center px-4 py-12 text-center text-mutedInk">
          <Grid3X3 className="mb-4 h-12 w-12 text-line" />
          <p className="text-sm font-medium text-ink">{data.modals.groupList.noShared}</p>
          <p className="text-xs">{data.modals.groupList.noSharedDesc}</p>
        </div>
      )}
    </div>
  );

  const ListView = () => (
    <div className="max-h-[calc(100vh-320px)] overflow-y-auto rounded-2xl border border-line bg-surface">
      <table className="min-w-full divide-y divide-line">
        <thead className="sticky top-0 z-10 bg-cream">
          <tr>
            <th className="px-3 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.12em] text-mutedInk sm:px-5">
              {data.modals.groupList.image}
            </th>
            <th className="hidden px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.12em] text-mutedInk sm:table-cell">
              {data.modals.groupList.user}
            </th>
            <th className="hidden px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.12em] text-mutedInk md:table-cell">
              {data.modals.groupList.date}
            </th>
            <th className="hidden px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.12em] text-mutedInk lg:table-cell">
              {data.modals.groupList.size}
            </th>
            <th className="relative px-3 py-3 sm:px-5">
              <span className="sr-only">{data.modals.groupList.actions}</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {messages.length > 0 ? (
            messages.map((message) => (
              <tr
                key={message.id}
                onClick={() => onImageClick(message)}
                className="cursor-pointer transition-colors hover:bg-cream/70"
              >
                <td className="px-3 py-3 sm:px-5">
                  <div className="flex items-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={message.imageUrl || "/placeholder.svg"}
                      alt={message.title || data.extra.groupImageList.image}
                      className="mr-3 h-10 w-10 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium text-ink">{message.title}</div>
                      <div className="text-[11px] text-mutedInk sm:hidden">
                        {message.username} · {format(new Date(message.timestamp), "MMM dd")}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="hidden whitespace-nowrap px-5 py-3 text-sm text-ink-soft sm:table-cell">
                  {message.username}
                </td>
                <td className="hidden whitespace-nowrap px-5 py-3 text-xs text-mutedInk md:table-cell">
                  {format(new Date(message.timestamp), "MMM dd, yyyy HH:mm")}
                </td>
                <td className="hidden whitespace-nowrap px-5 py-3 text-xs text-mutedInk lg:table-cell">
                  {message.size && formatFileSize(message.size)}
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-right sm:px-5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(message.downloadUrl, "_blank");
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-mutedInk transition-colors hover:bg-cream hover:text-ink"
                    aria-label="Download image"
                  >
                    <Download className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="px-3 py-12 text-center text-mutedInk sm:px-6">
                <div className="flex flex-col items-center">
                  <List className="mb-4 h-10 w-10 text-line" />
                  <p className="text-sm font-medium text-ink">{data.modals.groupList.noShared}</p>
                  <p className="text-xs">{data.modals.groupList.noSharedDesc}</p>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <section>
      <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <h2 className="text-base font-semibold text-ink">
          {data.modals.groupList.shared} ({messages.length})
        </h2>
        <div className="flex self-start rounded-xl border border-line bg-surface p-1 sm:self-auto">
          <button
            onClick={() => setViewMode("list")}
            className={cn(
              "flex items-center rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3",
              viewMode === "list" ? "bg-cream text-ink" : "text-mutedInk hover:text-ink"
            )}
          >
            <List className="mr-1.5 h-3.5 w-3.5" />
            <span className="hidden sm:inline">{data.modals.groupList.list}</span>
          </button>
          <button
            onClick={() => setViewMode("grid")}
            className={cn(
              "flex items-center rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3",
              viewMode === "grid" ? "bg-cream text-ink" : "text-mutedInk hover:text-ink"
            )}
          >
            <Grid3X3 className="mr-1.5 h-3.5 w-3.5" />
            <span className="hidden sm:inline">{data.modals.groupList.grid}</span>
          </button>
        </div>
      </div>

      {viewMode === "list" ? <ListView /> : <GridView />}
    </section>
  );
}
