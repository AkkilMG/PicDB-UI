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
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Loader2, User, KeyRound } from "lucide-react"


interface UsernameModalProps {
  open: boolean
  onUsernameSet: (username: string) => Promise<boolean>
  onTokenRedeem: (token: string) => Promise<boolean>
  onGoogleAuth: () => Promise<boolean>
  onClose: () => void
  data: any
}

export function UsernameModal({ data, open, onUsernameSet, onTokenRedeem, onGoogleAuth, onClose }: UsernameModalProps) {
  const [username, setUsername] = useState("")
  const [token, setToken] = useState("")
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

  const handleTokenSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!token.trim()) return

    setIsLoading(true)
    setError(null)
    const success = await onTokenRedeem(token.trim())
    if (!success) {
      setError(data.modals.username.tokenTab.error)
      setIsLoading(false)
    }
  }

  const handleGoogleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    const success = await onGoogleAuth()
    if (!success) {
      setIsLoading(false)
    }
  }

  const tabData = data.modals.username

  return (
    <Dialog open={open} onOpenChange={(open) => { if (!open) onClose() }}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            {tabData.title}
          </DialogTitle>
          <DialogDescription>
            {tabData.description}
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="username" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="username" className="text-xs">
              <User className="mr-1 h-3 w-3" />
              {tabData.tabs.username}
            </TabsTrigger>
            <TabsTrigger value="token" className="text-xs">
              <KeyRound className="mr-1 h-3 w-3" />
              {tabData.tabs.token}
            </TabsTrigger>
            <TabsTrigger value="google" className="text-xs">
              <svg className="mr-1 h-3 w-3" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              {tabData.tabs.google}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="username" className="mt-4">
            <form onSubmit={handleUsernameSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">{tabData.nameLabel}</Label>
                <Input id="username" placeholder={tabData.namePlaceholder} value={username}
                  onChange={(e) => setUsername(e.target.value)} required autoFocus />
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {tabData.wait}
                  </>
                ) : (
                  tabData.continue
                )}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="token" className="mt-4">
            <form onSubmit={handleTokenSubmit} className="space-y-4">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-ink">{tabData.tokenTab.title}</p>
                <p className="text-xs text-mutedInk">{tabData.tokenTab.description}</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="token">{tabData.tokenTab.label}</Label>
                <Input id="token" placeholder={tabData.tokenTab.placeholder} value={token}
                  onChange={(e) => setToken(e.target.value)} required autoFocus />
              </div>

              {error && (
                <p className="text-xs font-medium text-red-600">{error}</p>
              )}

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {tabData.tokenTab.submitting}
                  </>
                ) : (
                  tabData.tokenTab.submit
                )}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="google" className="mt-4">
            <form onSubmit={handleGoogleSubmit} className="space-y-4">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-ink">{tabData.googleTab.title}</p>
                <p className="text-xs text-mutedInk">{tabData.googleTab.description}</p>
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {tabData.googleTab.submitting}
                  </>
                ) : (
                  <>
                    <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    {tabData.googleTab.button}
                  </>
                )}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
