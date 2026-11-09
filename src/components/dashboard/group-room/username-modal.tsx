"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Loader2, User } from "lucide-react"


interface UsernameModalProps {
  open: boolean
  onUsernameSet: (username: string) => Promise<boolean>
  onClose: () => void
  data: {
    title: string
    description: string
    nameLabel: string
    namePlaceholder: string
    continue: string
    wait: string
  }
}

export function UsernameModal({ data, open, onUsernameSet, onClose }: UsernameModalProps) {
  const [username, setUsername] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleUsernameSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!username.trim()) return

    setIsLoading(true)
    setError(null)
    const success = await onUsernameSet(username.trim())
    if (!success) {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={(open) => { if (!open) onClose() }}>
      <DialogContent className="sm:max-w-md rounded-2xl border-line bg-cream">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-ink">
            <User className="h-5 w-5" />
            {data.title}
          </DialogTitle>
          <DialogDescription className="text-mutedInk">
            {data.description}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleUsernameSubmit} className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label htmlFor="username" className="text-ink">{data.nameLabel}</Label>
            <Input id="username" placeholder={data.namePlaceholder} value={username}
              onChange={(e) => setUsername(e.target.value)} required autoFocus />
          </div>

          {error && (
            <p className="text-xs font-medium text-red-600">{error}</p>
          )}

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {data.wait}
              </>
            ) : (
              data.continue
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
