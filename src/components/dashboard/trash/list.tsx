"use client"

import { useState, Fragment } from "react"
import {
  PhotoIcon as ImageIcon,
  TrashIcon,
  StarIcon,
  Squares2X2Icon,
  ListBulletIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/outline"
import { Dialog, Transition } from "@headlessui/react"
import { useMediaQuery } from "@/hooks/use-media-query"
import { cn } from "@/lib/utils"

export default function MainDashboardList({ text, data, setId, deleteList, restoreItem}: { text: any; data: any; setId: any; deleteList: any; restoreItem?: any; }) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const isMobile = useMediaQuery(640)
  const [viewMode, setViewMode] = useState<"list" | "grid">("list")

  const openModal = (id: string) => {
    setSelectedId(id)
    setIsOpen(true)
  }

  const closeModal = () => {
    setIsOpen(false)
    setSelectedId(null)
  }

  const confirmDelete = () => {
    if (selectedId) deleteList(selectedId)
    closeModal()
  }

  const formatFileSize = (size: number) => {
    if (size >= 1073741824) return (size / 1073741824).toFixed(2) + " GB"
    else if (size >= 1048576) return (size / 1048576).toFixed(2) + " MB"
    else if (size >= 1024) return (size / 1024).toFixed(2) + " KB"
    else return size + " bytes"
  }

  const GridView = () => ( 
    <div className="grid max-h-[calc(100vh-320px)] grid-cols-1 gap-3 overflow-y-auto p-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {data.length > 0 ? (
        data.map((file: any, index: number) => (
          <div key={index} className="group relative cursor-pointer overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md" onClick={() => setId(file["id"])}>
            <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-cream">
              {file.link ? (
                <>
                  <img src={file.link} alt={file.title} style={{ display: "block" }} loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                    onLoad={e => {
                      const icon = (e.target as HTMLImageElement).nextElementSibling as HTMLElement
                      if (icon) icon.style.display = "none"
                    }}
                    onError={e => {
                      (e.target as HTMLImageElement).style.display = "none"
                      const icon = (e.target as HTMLImageElement).nextElementSibling as HTMLElement
                      if (icon) icon.style.display = "block"
                    }}
                  />
                  <ImageIcon className="pointer-events-none absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 text-line" />
                </>
              ) : (
                <ImageIcon className="h-12 w-12 text-line" />
              )}

              <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-200 group-hover:bg-black/20 group-hover:opacity-100">
                <div className="flex space-x-2">
                  {restoreItem && (
                    <button onClick={(e) => { e.stopPropagation(); restoreItem(file["id"]); }} className="rounded-full bg-surface/90 p-2 text-leaf backdrop-blur-sm transition-colors hover:bg-surface" title={text.trash.restore}>
                      <ArrowPathIcon className="h-4 w-4" />
                    </button>
                  )}
                  <button onClick={(e) => { e.stopPropagation(); openModal(file["id"]); }} className="rounded-full bg-surface/90 p-2 text-red-500 backdrop-blur-sm transition-colors hover:bg-surface">
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {file.favorite && (
                <div className="absolute right-2 top-2 rounded-full bg-surface/90 p-1 backdrop-blur-sm">
                  <StarIcon className="h-4 w-4 fill-amber-400 stroke-amber-500" />
                </div>
              )}
            </div>

            <div className="p-3">
              <h3 className="mb-1 truncate text-sm font-medium text-ink">{file.title}</h3>
              <div className="flex items-center justify-between text-[11px] text-mutedInk">
                <span className="font-medium uppercase">{file.type.split("/").pop()}</span>
                <span>{formatFileSize(file.size)}</span>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="col-span-full flex flex-col items-center justify-center px-4 py-12 text-center text-mutedInk">
          <ImageIcon className="mb-4 h-16 w-16 text-line" />
          <p className="text-sm font-medium text-ink">{text.list.noImage}</p>
        </div>
      )}
    </div>
  )

  const ListView = () => (
    <div className="max-h-[calc(100vh-320px)] overflow-x-auto overflow-y-auto">
      <table className="min-w-full divide-y divide-line">
        <thead className="sticky top-0 z-10 bg-cream">
          <tr>
            <th scope="col" className="px-3 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.12em] text-mutedInk xl:px-6"> 
              {text.list.name}
            </th>
            <th scope="col" className="px-3 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.12em] text-mutedInk xl:px-6"> 
              {text.list.type}
            </th>
            <th scope="col" className="px-3 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.12em] text-mutedInk xl:px-6"> 
              {text.list.fileSize}
            </th>
            <th scope="col" className="relative px-3 py-3 xl:px-6"> <span className="sr-only">{text.list.edit}</span>
            </th>
            {restoreItem && (
              <th scope="col" className="relative px-3 py-3 xl:px-6">
                <span className="sr-only">{text.trash.restore}</span>
              </th>
            )}
          </tr>
        </thead>
        <tbody className="cursor-pointer divide-y divide-line bg-surface">
          {data.length > 0 ? (
            data.map((file: any, index: number) => (
              <tr key={index} onClick={() => setId(file["id"])} className="transition-colors hover:bg-cream/70">
                <td className="whitespace-nowrap px-3 py-3 xl:px-6">
                  <div className="flex items-center">
                    <div className="mr-3 h-8 w-8 shrink-0"> {file.link ? (
                        <img src={file.link} alt={file.title} className="h-8 w-8 rounded-lg object-cover" />
                      ) : (
                        <ImageIcon className="h-8 w-8 text-line" />
                      )}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-ink">
                        {file.title.length > (isMobile ? 10 : 30)
                          ? file.title.substring(0, isMobile ? 10 : 30) + "..."
                          : file.title}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-xs uppercase text-mutedInk xl:px-6">
                  {file.type.split("/").pop()}
                </td>
                <td className="whitespace-nowrap px-3 py-3 text-sm text-mutedInk xl:px-6">
                  {formatFileSize(file.size)}
                </td>
                <td onClick={(e) => { e.stopPropagation(); openModal(file["id"]); }} className="whitespace-nowrap py-3 pl-1 pr-6 text-right text-sm font-medium xl:pr-14" >
                  <button className="rounded-lg p-1.5 text-red-500 transition-colors hover:bg-red-50 hover:text-red-600" aria-label={text.trash.delete}>
                    <TrashIcon className="h-5 w-5" />
                  </button>
                </td>
                {restoreItem && (
                  <td onClick={(e) => { e.stopPropagation(); restoreItem(file["id"]); }} className="whitespace-nowrap py-3 pl-1 pr-3 text-right text-sm font-medium xl:pr-6">
                    <button className="rounded-lg p-1.5 text-leaf transition-colors hover:bg-leaf/10" title={text.trash.restore}>
                      <ArrowPathIcon className="h-5 w-5" />
                    </button>
                  </td>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={restoreItem ? 5 : 4} className="bg-cream px-3 py-8 text-center text-sm text-mutedInk xl:px-6">
                {text.list.noImage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )

  return (
    <>
      <section>
        <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <h2 className="text-base font-semibold text-ink">{text.trash.title}</h2>

          <div className="flex self-start rounded-xl border border-line bg-surface p-1 sm:self-auto">
            <button
              onClick={() => setViewMode("list")}
              className={cn(
                "flex items-center rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3",
                viewMode === "list" ? "bg-cream text-ink" : "text-mutedInk hover:text-ink"
              )}
            >
              <ListBulletIcon className="mr-1.5 h-3.5 w-3.5" />
              {text.list.listView}
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={cn(
                "flex items-center rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3",
                viewMode === "grid" ? "bg-cream text-ink" : "text-mutedInk hover:text-ink"
              )}
            >
              <Squares2X2Icon className="mr-1.5 h-3.5 w-3.5" />
              {text.list.gridView}
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-line bg-surface">
          {viewMode === "list" ? <ListView /> : <GridView />}
        </div>
      </section>
      
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={closeModal}>
        <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0 scale-95" enterTo="opacity-100 scale-100" leave="ease-in duration-200" leaveFrom="opacity-100 scale-100" leaveTo="opacity-0 scale-95" >
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl border border-line bg-cream p-6 text-left align-middle shadow-xl transition-all">
                <Dialog.Title as="h3" className="text-lg font-semibold leading-6 text-ink">
                  {text.trash.confirmDeleteTitle}
                </Dialog.Title>
                <div className="mt-2">
                  <p className="text-sm text-mutedInk">
                    {text.trash.confirmDeleteBody}
                  </p>
                </div>

                <div className="mt-5 flex justify-end space-x-3">
                  <button type="button" className="inline-flex justify-center rounded-xl border border-line bg-surface px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-cream hover:text-ink" onClick={closeModal}>
                    {text.trash.cancel}
                  </button>
                  <button type="button" className="inline-flex justify-center rounded-xl bg-red-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600" onClick={confirmDelete}>
                    {text.trash.delete}
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
    </>
  )
}
