"use client";

import { Fragment, useState } from "react";
import {
  FolderInput,
  Image as ImageIcon,
  LayoutGrid,
  List as ListIcon,
  Lock,
  LockOpen,
  Pencil,
  Star,
  Trash2,
} from "lucide-react";
import { Dialog, Transition } from "@headlessui/react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

interface MainDashboardListProps {
  text: any;
  data: any;
  setId: any;
  deleteList: any;
  favoriteList: any;
  secureList?: any;
  moveList?: any;
  renameList?: any;
  setStepIndex?: any;
  emptyText?: string;
}

export default function MainDashboardList({
  text,
  data,
  setId,
  deleteList,
  favoriteList,
  secureList,
  moveList,
  renameList,
  setStepIndex,
  emptyText,
}: MainDashboardListProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const isMobile = useMediaQuery(640);

  const openModal = (id: string) => {
    setSelectedId(id);
    setIsOpen(true);
    if (setStepIndex) setTimeout(() => setStepIndex(8), 0);
  };

  const closeModal = () => {
    setIsOpen(false);
    setSelectedId(null);
  };

  const confirmDelete = () => {
    if (selectedId) deleteList(selectedId);
    closeModal();
  };

  const formatFileSize = (size: number) => {
    if (size >= 1073741824) return `${(size / 1073741824).toFixed(2)} GB`;
    if (size >= 1048576) return `${(size / 1048576).toFixed(2)} MB`;
    if (size >= 1024) return `${(size / 1024).toFixed(2)} KB`;
    return `${size} bytes`;
  };

  const GridView = () => (
    <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {data.length > 0 ? (
        data.map((file: any, index: number) => (
          <div
            key={index}
            className="group collection collection-item relative cursor-pointer overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            onClick={() => setId(file["id"])}
          >
            <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-leaf-soft">
              {file.link ? (
                <>
                  <img
                    src={file.link}
                    alt={file.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    onError={(event) => {
                      (event.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <ImageIcon className="absolute h-10 w-10 text-leaf/40" />
                </>
              ) : (
                <ImageIcon className="h-10 w-10 text-leaf/40" />
              )}

              <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/0 opacity-0 transition-all duration-200 group-hover:bg-black/25 group-hover:opacity-100">
                <button
                  onClick={(event) => {
                    event.stopPropagation();
                    favoriteList(file["id"]);
                  }}
                  className="favorite rounded-full bg-surface/95 p-2 shadow-sm transition hover:bg-surface"
                >
                  <Star
                    className={cn("h-4 w-4", file.favorite ? "fill-amberAccent text-amberAccent" : "text-ink-soft")}
                  />
                </button>
                {renameList && (
                  <button
                    onClick={(event) => {
                      event.stopPropagation();
                      renameList(file["id"]);
                    }}
                    className="rename rounded-full bg-surface/95 p-2 shadow-sm transition hover:bg-surface"
                    title={text.list.rename ?? "Rename"}
                  >
                    <Pencil className="h-4 w-4 text-ink-soft" />
                  </button>
                )}
                {moveList && (
                  <button
                    onClick={(event) => {
                      event.stopPropagation();
                      moveList(file["id"]);
                    }}
                    className="move rounded-full bg-surface/95 p-2 shadow-sm transition hover:bg-surface"
                    title={text.list.moveToFolder}
                  >
                    <FolderInput className="h-4 w-4 text-ink-soft" />
                  </button>
                )}
                {secureList && (
                  <button
                    onClick={(event) => {
                      event.stopPropagation();
                      secureList(file["id"]);
                    }}
                    className="secure rounded-full bg-surface/95 p-2 shadow-sm transition hover:bg-surface"
                    title={file.secured ? "Remove password" : "Secure with password"}
                  >
                    {file.secured ? (
                      <LockOpen className="h-4 w-4 text-ink-soft" />
                    ) : (
                      <Lock className="h-4 w-4 text-ink-soft" />
                    )}
                  </button>
                )}
                <button
                  onClick={(event) => {
                    event.stopPropagation();
                    openModal(file["id"]);
                  }}
                  className="delete rounded-full bg-surface/95 p-2 shadow-sm transition hover:bg-surface"
                >
                  <Trash2 className="h-4 w-4 text-red-500" />
                </button>
              </div>

              <div className="absolute right-2 top-2 flex gap-1.5">
                {file.secured && (
                  <div className="rounded-full bg-ink/80 p-1.5 shadow-sm" title="Password protected">
                    <Lock className="h-3.5 w-3.5 text-white" />
                  </div>
                )}
                {file.favorite && (
                  <div className="rounded-full bg-surface/90 p-1.5 shadow-sm">
                    <Star className="h-3.5 w-3.5 fill-amberAccent text-amberAccent" />
                  </div>
                )}
              </div>
            </div>

            <div className="p-3.5">
              <h3 className="truncate text-sm font-semibold text-ink">{file.title}</h3>
              <div className="mt-1.5 flex items-center justify-between text-[11px] text-mutedInk">
                <span className="rounded-md bg-cream px-1.5 py-0.5 font-semibold uppercase">
                  {file.type.split("/").pop()}
                </span>
                <span>{formatFileSize(file.size)}</span>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="col-span-full flex flex-col items-center justify-center py-14 text-mutedInk">
          <ImageIcon className="mb-3 h-12 w-12 text-line" />
          <p className="text-sm font-medium">{emptyText ?? text.list.noImage}</p>
        </div>
      )}
    </div>
  );

  const ListView = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead className="bg-cream">
          <tr>
            {[text.list.name, text.list.type, text.list.fileSize].map((heading) => (
              <th
                key={heading}
                scope="col"
                className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.14em] text-mutedInk"
              >
                {heading}
              </th>
            ))}
            <th scope="col" className="px-3 py-3">
              <span className="sr-only">{text.list.edit}</span>
            </th>
            <th scope="col" className="px-3 py-3">
              <span className="sr-only">{text.list.edit}</span>
            </th>
            {renameList && (
              <th scope="col" className="px-3 py-3">
                <span className="sr-only">{text.list.rename ?? "Rename"}</span>
              </th>
            )}
            {moveList && (
              <th scope="col" className="px-3 py-3">
                <span className="sr-only">{text.list.move}</span>
              </th>
            )}
          </tr>
        </thead>
        <tbody className="cursor-pointer divide-y divide-line/70 bg-surface">
          {data.length > 0 ? (
            data.map((file: any, index: number) => (
              <tr
                key={index}
                onClick={() => setId(file["id"])}
                className="collection-item transition-colors hover:bg-cream/60"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-line bg-cream">
                      {file.link ? (
                        <img
                          src={file.link}
                          alt={file.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <ImageIcon className="m-2 h-5 w-5 text-leaf" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 truncate text-sm font-medium text-ink">
                        {file.secured && (
                          <Lock className="h-3.5 w-3.5 shrink-0 text-ink-soft" aria-label="Password protected" />
                        )}
                        <span className="truncate">
                          {file.title.length > (isMobile ? 10 : 34)
                            ? `${file.title.substring(0, isMobile ? 10 : 34)}...`
                            : file.title}
                        </span>
                        {secureList && (
                          <button
                            onClick={(event) => {
                              event.stopPropagation();
                              secureList(file["id"]);
                            }}
                            className="secure ml-1 shrink-0 rounded-md p-1 text-ink-soft transition hover:bg-cream"
                            title={file.secured ? "Remove password" : "Secure with password"}
                          >
                            {file.secured ? <LockOpen className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-[11px] font-semibold uppercase text-mutedInk">
                  {file.type.split("/").pop()}
                </td>
                <td className="px-4 py-3 text-xs text-mutedInk">{formatFileSize(file.size)}</td>
                <td
                  onClick={(event) => {
                    event.stopPropagation();
                    openModal(file["id"]);
                  }}
                  className="px-3 py-3 text-right"
                >
                  <button className="delete rounded-lg p-1.5 text-red-500 transition hover:bg-red-50">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
                <td
                  onClick={(event) => {
                    event.stopPropagation();
                    favoriteList(file["id"]);
                  }}
                  className="px-3 py-3 text-right"
                >
                  <button className="favorite rounded-lg p-1.5 transition hover:bg-amberAccent/15">
                    <Star
                      className={cn(
                        "h-4 w-4",
                        file.favorite ? "fill-amberAccent text-amberAccent" : "text-ink-soft"
                      )}
                    />
                  </button>
                </td>
                {renameList && (
                  <td
                    onClick={(event) => {
                      event.stopPropagation();
                      renameList(file["id"]);
                    }}
                    className="px-3 py-3 text-right"
                  >
                    <button
                      className="rename rounded-lg p-1.5 text-ink-soft transition hover:bg-cream"
                      title={text.list.rename ?? "Rename"}
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                  </td>
                )}
                {moveList && (
                  <td
                    onClick={(event) => {
                      event.stopPropagation();
                      moveList(file["id"]);
                    }}
                    className="px-3 py-3 text-right"
                  >
                    <button
                      className="move rounded-lg p-1.5 text-ink-soft transition hover:bg-cream"
                      title={text.list.moveToFolder}
                    >
                      <FolderInput className="h-4 w-4" />
                    </button>
                  </td>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={5 + (renameList ? 1 : 0) + (moveList ? 1 : 0)}
                className="px-4 py-10 text-center text-sm text-mutedInk"
              >
                {emptyText ?? text.list.noImage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <>
      <section className="app-card list-grid overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-line px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-ink">{text.list.title}</h2>
            <p className="text-[11px] text-mutedInk">
              {data.length} {text.list.items ?? "items"}
            </p>
          </div>
          <div className="flex items-center rounded-xl bg-cream p-1">
            <button
              onClick={() => setViewMode("list")}
              className={cn(
                "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition",
                viewMode === "list" ? "bg-surface text-ink shadow-sm" : "text-mutedInk hover:text-ink"
              )}
            >
              <ListIcon className="h-3.5 w-3.5" />
              {text.list.listView}
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={cn(
                "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition",
                viewMode === "grid" ? "bg-surface text-ink shadow-sm" : "text-mutedInk hover:text-ink"
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              {text.list.gridView}
            </button>
          </div>
        </div>

        {viewMode === "list" ? <ListView /> : <GridView />}
      </section>

      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={closeModal}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-md rounded-2xl border border-line bg-cream p-6 text-left shadow-xl">
                  <Dialog.Title as="h3" className="text-lg font-semibold text-ink">
                    {text.list.confirmDeleteTitle}
                  </Dialog.Title>
                  <p className="mt-2 text-sm text-ink-soft">{text.list.confirmDeleteBody}</p>

                  <div className="delete-confirm mt-6 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="delete-cancel-button app-btn-ghost"
                    >
                      {text.list.cancel}
                    </button>
                    <button
                      type="button"
                      onClick={confirmDelete}
                      className="delete-confirm-button inline-flex items-center justify-center gap-2 rounded-xl bg-red-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
                    >
                      {text.list.delete}
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
