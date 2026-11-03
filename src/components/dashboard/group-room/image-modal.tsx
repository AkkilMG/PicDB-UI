"use client"

import type { ImageMessage } from "@/lib/types"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Download, Calendar, FileImage, User } from "lucide-react"
import { format } from "date-fns"

interface ImageModalProps {
  image: ImageMessage
  onClose: () => void
  data: any
}

export function ImageModal({ data, image, onClose }: ImageModalProps) {
  const handleDownload = () => {
    window.open(image.downloadUrl, "_blank")
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="mx-auto max-h-[95vh] w-[95vw] max-w-4xl overflow-hidden border-line bg-cream p-0 sm:max-h-[90vh] sm:w-full">
        <DialogTitle className="sr-only">{image.title}</DialogTitle>
        <div className="flex max-h-[95vh] flex-col sm:max-h-[90vh]">
          <div className="flex flex-col gap-3 border-b border-line bg-surface p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-0 sm:p-4">
            <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-semibold text-bg sm:h-8 sm:w-8">
                {image.username.charAt(0).toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-medium text-ink sm:text-base">{image.title}</h3>
                <p className="truncate text-xs text-mutedInk sm:text-sm">
                  {data.modals.image.shared} {image.username}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 self-end rounded-lg border border-line bg-surface px-2.5 text-xs font-semibold text-ink-soft transition-colors hover:bg-cream hover:text-ink sm:h-9 sm:self-auto sm:px-3 sm:text-sm"
            >
              <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">{data.modals.image.download}</span>
            </button>
          </div>

          <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-cream p-2 sm:p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image.imageUrl || "/placeholder.svg"}
              alt={image.title || "Image"}
              className="max-h-full max-w-full rounded-xl border border-line object-contain shadow-sm"
            />
          </div>

          <div className="border-t border-line bg-surface p-3 sm:p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-0">
              <div className="flex flex-col gap-2 text-xs text-mutedInk sm:flex-row sm:items-center sm:gap-4 sm:text-sm">
                <div className="flex items-center gap-1">
                  <User className="h-3.5 w-3.5" />
                  <span>{image.username}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{format(new Date(image.timestamp), "MMM dd, yyyy 'at' HH:mm")}</span>
                  <span className="sm:hidden">{format(new Date(image.timestamp), "MMM dd, HH:mm")}</span>
                </div>
                {image.size && (
                  <div className="flex items-center gap-1">
                    <FileImage className="h-3.5 w-3.5" />
                    <span>{formatFileSize(image.size, data.extra.imageModal)}</span>
                  </div>
                )}
              </div>
              <Badge variant="secondary" className="w-fit font-mono text-xs">
                <span className="hidden sm:inline">{image.id}</span>
                <span className="sm:hidden">#{image.id.slice(-6)}</span>
              </Badge>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function formatFileSize(bytes: number, unitsData: { units: string[]; zeroBytes: string }): string {
  if (bytes === 0) return unitsData.zeroBytes
  const k = 1024
  const sizes = unitsData.units
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
}
