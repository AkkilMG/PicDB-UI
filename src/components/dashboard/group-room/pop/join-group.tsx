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
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Loader2, Eye, EyeOff, Users } from "lucide-react"
import { toast } from "@/hooks/use-toast"

interface JoinGroupModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: (groupId: string, groupCode: string, password: string, groupName?: string) => void
  username: string
  data: any
}

export function JoinGroupModal({ data, open, onOpenChange, onSuccess, username }: JoinGroupModalProps) {
  const [groupCode, setGroupCode] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!groupCode.trim() || !password.trim()) return

    setIsLoading(true)
    try {
      const response = await fetch("/api/v1/groups/join", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: groupCode,
          password,
        }),
      })

      const result = await response.json()

      if (result.success) {
        toast({
          title: data.extra.joinGroup.successTitle,
          description: data.extra.joinGroup.successDescription,
        })
        onSuccess(result.groupId, groupCode, password, undefined)
      } else {
        toast({
          title: data.extra.joinGroup.failedTitle,
          description: result.error || data.extra.joinGroup.failedDescription,
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Failed to join group:", error)
      toast({
        title: data.extra.joinGroup.errorTitle,
        description: data.extra.joinGroup.errorDescription,
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleClose = () => {
    setGroupCode("")
    setPassword("")
    setShowPassword(false)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="rounded-2xl border-line bg-cream sm:max-w-md">
        <DialogHeader>
          <div className="mb-1 flex h-10 w-10 items-center justify-center rounded-xl bg-leaf/10 text-leaf">
            <Users className="h-5 w-5" />
          </div>
          <DialogTitle className="text-ink">{data.modals.joinGroup.title}</DialogTitle>
          <DialogDescription className="text-mutedInk">
            {data.modals.joinGroup.description.replace("{username}", username)}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="groupCode">{data.modals.joinGroup.codeLabel}</Label>
            <Input
              id="groupCode"
              placeholder={data.modals.joinGroup.codePlaceholder}
              value={groupCode}
              onChange={(e) => setGroupCode(e.target.value.toUpperCase())}
              maxLength={6}
              className="text-center font-mono text-lg tracking-[0.3em]"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">{data.modals.joinGroup.passwordLabel}</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder={data.modals.joinGroup.passwordPlaceholder}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-full px-3 py-2 text-mutedInk hover:bg-transparent hover:text-ink"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>
              {data.modals.joinGroup.cancel}
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {data.modals.joinGroup.joining}
                </>
              ) : (
                <>{data.modals.joinGroup.join}</>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
