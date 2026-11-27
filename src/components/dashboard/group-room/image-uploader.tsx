"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { ImagePlus, Loader2, X, Send } from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { useLanguage } from "@/contexts/language-context"
import { enGroup, esGroup, ruGroup, hiGroup, jaGroup, ptGroup, zhGroup, arGroup, deGroup, filGroup, viGroup, bnGroup, knGroup, trGroup, idGroup, taGroup, mrGroup, teGroup, mlGroup, guGroup, paGroup, haGroup, yoGroup, igGroup, mkGroup, sqGroup, urGroup, faGroup, heGroup, nlGroup, fiGroup, itGroup, frGroup, msGroup, thGroup, siGroup } from '@/config/text/group.text';

const langTextMap = { en: enGroup, es: esGroup, ru: ruGroup, hi: hiGroup, ja: jaGroup, pt: ptGroup, zh: zhGroup, ar: arGroup, de: deGroup, fil: filGroup, vi: viGroup, bn: bnGroup, kn: knGroup, tr: trGroup, id: idGroup, ta: taGroup, mr: mrGroup, te: teGroup, ml: mlGroup, gu: guGroup, pa: paGroup, ha: haGroup, yo: yoGroup, ig: igGroup, mk: mkGroup, sq: sqGroup, ur: urGroup, fa: faGroup, he: heGroup, nl: nlGroup, fi: fiGroup, it: itGroup, fr: frGroup, ms: msGroup, th: thGroup, si: siGroup } as const;

interface ImageUploaderProps {
  onUpload: (file: File) => Promise<void>
  username: string
}

export function ImageUploader({ onUpload }: ImageUploaderProps) {
  const { lang } = useLanguage();
  const t = langTextMap[lang] ?? enGroup;
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Check file size (60MB limit)
    if (file.size > 60 * 1024 * 1024) {
      toast({
        title: t.extra.imageUploader.fileTooLarge,
        description: t.extra.imageUploader.fileTooLargeDesc,
        variant: "destructive",
      })
      return
    }

    // Create preview
    const reader = new FileReader()
    reader.onloadend = () => {
      setPreview(reader.result as string)
    }
    reader.readAsDataURL(file)

    setSelectedFile(file)
  }

  const handleUpload = async () => {
    if (!selectedFile) return

    setIsUploading(true)
    setProgress(0)

    try {
      // Simulate progress
      const interval = setInterval(() => {
        setProgress((prev) => {
          const newProgress = prev + 10
          return newProgress >= 90 ? 90 : newProgress
        })
      }, 300)

      await onUpload(selectedFile)

      clearInterval(interval)
      setProgress(100)

      // Reset after successful upload
      setTimeout(() => {
        setSelectedFile(null)
        setPreview(null)
        setProgress(0)
        setIsUploading(false)
        if (fileInputRef.current) {
          fileInputRef.current.value = ""
        }
      }, 1000)
    } catch (error) {
      console.error("Upload failed:", error)
      toast({
        title: t.extra.imageUploader.failedTitle,
        description: t.extra.imageUploader.failedDescription,
        variant: "destructive",
      })
      setIsUploading(false)
    }
  }

  const clearSelection = () => {
    setSelectedFile(null)
    setPreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <div className="space-y-3">
      {preview && (
        <div className="rounded-xl border border-line bg-surface p-3">
          <div className="flex items-start gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview || "/placeholder.svg"}
              alt="Preview"
              className="h-16 w-16 shrink-0 rounded-lg border border-line object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink">{selectedFile?.name}</p>
              <p className="text-xs text-mutedInk">
                {selectedFile && formatFileSize(selectedFile.size)} · {t.extra.imageUploader.readyToSend}
              </p>
              {isUploading && (
                <div className="mt-2">
                  <Progress value={progress} className="h-1" />
                  <p className="mt-1 text-xs text-mutedInk">
                    {progress}% {t.extra.imageUploader.uploaded}
                  </p>
                </div>
              )}
            </div>
            <button
              type="button"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-mutedInk transition-colors hover:bg-cream hover:text-ink"
              onClick={clearSelection}
              disabled={isUploading}
              aria-label={t.actions.close}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2">
        {!selectedFile ? (
          <>
            <Input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              id="image-upload"
            />
            <label htmlFor="image-upload" className="flex-1 cursor-pointer">
              <div className="flex items-center gap-3 rounded-xl border-2 border-dashed border-line bg-surface p-3 transition-colors hover:border-leaf/50 hover:bg-leaf/[0.04]">
                <ImagePlus className="h-5 w-5 text-line" />
                <span className="text-sm text-mutedInk">{t.extra.imageUploader.clickToSelect}</span>
              </div>
            </label>
          </>
        ) : (
          <Button onClick={handleUpload} className="flex-1" disabled={isUploading}>
            {isUploading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {t.extra.imageUploader.uploading}
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                {t.extra.imageUploader.sendImage}
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  )
}

function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Bytes"
  const k = 1024
  const sizes = ["Bytes", "KB", "MB", "GB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
}
