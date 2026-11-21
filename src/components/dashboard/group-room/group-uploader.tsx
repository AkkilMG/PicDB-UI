"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Upload, X, FileImage, Loader2 } from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { MAX_IMAGE_SIZE_BYTES } from "@/lib/types"

interface GroupUploaderProps {
  onUpload: (file: File) => Promise<any>
  username: string
  onClose: () => void
  data: any
}

export function GroupUploader({ data, onUpload, username, onClose }: GroupUploaderProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return
    const file = files[0]
    if (!file) return

    // Check per-file size against the shared max (the cumulative group quota
    // is enforced server-side and surfaced via GROUP_QUOTA_EXCEEDED).
    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      toast({
        title: data.extra.groupUploader.fileTooLarge,
        description: data.extra.groupUploader.fileTooLargeDesc,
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

      const result = await onUpload(selectedFile)

      clearInterval(interval)
      setProgress(100)

      if (result.success) {
        toast({
          title: data.extra.groupUploader.successTitle,
          description: data.extra.groupUploader.successDescription.replace("{name}", selectedFile.name),
        })
        setTimeout(() => {
          setSelectedFile(null)
          setPreview(null)
          setProgress(0)
          setIsUploading(false)
          onClose()
        }, 1000)
      } else {
        if (result.code === "GROUP_QUOTA_EXCEEDED") {
          toast({
            title: data.status?.error || data.extra.groupUploader.failedTitle,
            description: result.error,
            variant: "destructive",
          })
          setIsUploading(false)
          setProgress(0)
          return
        }
        console.log("Upload failed: ", result)
        throw new Error("Upload failed")
      }
    } catch (error) {
      console.error("Upload failed:", error)
      toast({
        title: data.extra.groupUploader.failedTitle,
        description: data.extra.groupUploader.failedDescription,
        variant: "destructive",
      })
      setIsUploading(false)
      setProgress(0)
    }
  }

  const clearSelection = () => {
    setSelectedFile(null)
    setPreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes >= 1048576) return (bytes / 1048576).toFixed(2) + " MB"
    else if (bytes >= 1024) return (bytes / 1024).toFixed(2) + " KB"
    else return bytes + " bytes"
  }

  return (
    <div className="mx-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-cream shadow-xl">
      <div className="flex items-center justify-between border-b border-line bg-surface px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-leaf/10 text-leaf">
            <Upload className="h-4 w-4" />
          </span>
          <h2 className="text-sm font-semibold text-ink sm:text-base">
            <span className="hidden sm:inline">{data.modals.upload.title}</span>
            <span className="sm:hidden">{data.modals.upload.description}</span>
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-ink-soft transition-colors hover:bg-cream hover:text-ink"
          aria-label={data.actions?.close || "Close"}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-3 p-4 sm:space-y-4 sm:p-6">
        {!selectedFile ? (
          <div>
            <Input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              id="image-upload"
            />
            <label htmlFor="image-upload" className="block cursor-pointer">
              <div className="rounded-xl border-2 border-dashed border-line bg-surface p-6 text-center transition-colors hover:border-leaf/50 hover:bg-leaf/[0.04] sm:p-8">
                <FileImage className="mx-auto mb-3 h-10 w-10 text-line sm:mb-4 sm:h-12 sm:w-12" />
                <p className="mb-1 text-base font-medium text-ink sm:mb-2 sm:text-lg">
                  <span className="hidden sm:inline">{data.modals.upload.click}</span>
                  <span className="sm:hidden">{data.modals.upload.tap}</span>
                </p>
                <p className="text-xs text-mutedInk sm:text-sm">{data.modals.upload.format}</p>
              </div>
            </label>
          </div>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            <div className="relative overflow-hidden rounded-xl border border-line bg-surface">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={preview || "/placeholder.svg"}
                alt="Preview"
                className="h-48 w-full object-cover sm:h-64"
              />
            </div>

            <div className="rounded-xl border border-line bg-surface p-3 sm:p-4">
              <p className="truncate text-sm font-medium text-ink sm:text-base">{selectedFile.name}</p>
              <p className="mt-1 text-xs text-mutedInk sm:text-sm">
                <span className="block sm:inline">{formatFileSize(selectedFile.size)}</span>
                <span className="hidden sm:inline"> · </span>
                <span className="block sm:inline">{data.modals.upload.share.replace("{username}", username)}</span>
              </p>
            </div>

            {isUploading && (
              <div className="space-y-2">
                <Progress value={progress} className="h-2" />
                <p className="text-center text-xs text-mutedInk sm:text-sm">
                  {progress}% {data.modals.upload.uploaded}
                </p>
              </div>
            )}

            <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
              <Button
                variant="outline"
                onClick={clearSelection}
                disabled={isUploading}
                className="h-10 flex-1 border-line bg-surface text-sm text-ink hover:bg-cream sm:h-auto sm:text-base"
              >
                <span className="hidden sm:inline">{data.modals.upload.choose}</span>
                <span className="sm:hidden">{data.modals.upload.change}</span>
              </Button>
              <Button onClick={handleUpload} disabled={isUploading} className="h-10 flex-1 text-sm sm:h-auto sm:text-base">
                {isUploading ? (
                  <>
                    <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin sm:h-4 sm:w-4" />
                    <span className="hidden sm:inline">{data.modals.upload.uploading}...</span>
                    <span className="sm:hidden">{data.modals.upload.uploading}</span>
                  </>
                ) : (
                  <>
                    <Upload className="mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    <span className="hidden sm:inline">{data.modals.upload.shareImg}</span>
                    <span className="sm:hidden">{data.modals.upload.sharee}</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
