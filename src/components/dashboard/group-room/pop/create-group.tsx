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
import { Loader2, Eye, EyeOff, Copy, Check, Users } from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { useLanguage } from "@/contexts/language-context"
import { enGroup, esGroup, ruGroup, hiGroup, jaGroup, ptGroup, zhGroup, arGroup, deGroup, filGroup, viGroup, bnGroup, knGroup, trGroup, idGroup, taGroup, mrGroup, teGroup, mlGroup, guGroup, paGroup, haGroup, yoGroup, igGroup, mkGroup, sqGroup, urGroup, faGroup, heGroup, nlGroup, fiGroup, itGroup, frGroup, msGroup, thGroup, siGroup } from '@/config/text/group.text';

const langTextMap = { en: enGroup, es: esGroup, ru: ruGroup, hi: hiGroup, ja: jaGroup, pt: ptGroup, zh: zhGroup, ar: arGroup, de: deGroup, fil: filGroup, vi: viGroup, bn: bnGroup, kn: knGroup, tr: trGroup, id: idGroup, ta: taGroup, mr: mrGroup, te: teGroup, ml: mlGroup, gu: guGroup, pa: paGroup, ha: haGroup, yo: yoGroup, ig: igGroup, mk: mkGroup, sq: sqGroup, ur: urGroup, fa: faGroup, he: heGroup, nl: nlGroup, fi: fiGroup, it: itGroup, fr: frGroup, ms: msGroup, th: thGroup, si: siGroup } as const;

interface CreateGroupModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  username: string
  data: any
}

export function CreateGroupModal({ data, open, onOpenChange, username }: CreateGroupModalProps) {
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [groupDetails, setGroupDetails] = useState<any>(null)
  const [copiedCode, setCopiedCode] = useState(false)
  const [copiedPassword, setCopiedPassword] = useState(false)
  const [savedGroups, setSavedGroups] = useState<any[]>([])
  const [groupName, setGroupName] = useState("")

  const { lang } = useLanguage();
  const t = langTextMap[lang] ?? enGroup;

  
  const saveGroupToLocalStorage = (groupData: any) => {
    const existingGroups = [...savedGroups]
    const existingIndex = existingGroups.findIndex((g) => g.code === groupData.code)

    if (existingIndex >= 0) {
      existingGroups[existingIndex] = { ...existingGroups[existingIndex], ...groupData }
    } else {
      existingGroups.push(groupData)
    }

    setSavedGroups(existingGroups)
    localStorage.setItem("grouproom_saved_groups", JSON.stringify(existingGroups))
  }


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!password.trim()) return

    setIsLoading(true)
    var groupData = {
      password,
      groupName: groupName.trim() || undefined,
    }
    try {
      const response = await fetch("/api/v1/groups", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(groupData),
      })

      const result = await response.json()

      if (result.success) {
        setGroupDetails({
          id: result.groupId,
          code: result.groupCode,
          name: groupName.trim(),
        })
        saveGroupToLocalStorage({
          id: result.groupId,
          code: result.groupCode,
          name: groupName.trim(),
        })
        toast({
          title: data.modals.createGroup.successTitle,
          description: data.modals.createGroup.successDescription,
        })
      } else {
        toast({
          title: data.status.error,
          description: result.error || t.extra.createGroup.tryAgain,
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Failed to create group:", error)
      toast({
        title: data.status.error,
        description: t.extra.createGroup.failedDescription,
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleJoinGroup = () => {
    setPassword("")
    setGroupName("")
    setGroupDetails(null)
    setCopiedCode(false)
    setCopiedPassword(false)
    onOpenChange(false)
  }

  const copyToClipboard = async (text: string, type: "code" | "password") => {
    try {
      await navigator.clipboard.writeText(text)
      if (type === "code") {
        setCopiedCode(true)
        setTimeout(() => setCopiedCode(false), 2000)
      } else {
        setCopiedPassword(true)
        setTimeout(() => setCopiedPassword(false), 2000)
      }
      toast({
        title: `${type === "code" ? data.modals.createGroup.groupCode : data.modals.createGroup.password} ${data.modals.createGroup.copied}`,
        description: t.extra.createGroup.copiedDescription.replace("{type}", type),
      })
    } catch (error) {
      console.error("Failed to copy:", error)
    }
  }

  const handleClose = () => {
    setPassword("")
    setGroupName("")
    setGroupDetails(null)
    setCopiedCode(false)
    setCopiedPassword(false)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="rounded-2xl border-line bg-cream sm:max-w-md">
        <DialogHeader>
          <div className="mb-1 flex h-10 w-10 items-center justify-center rounded-xl bg-leaf/10 text-leaf">
            {groupDetails ? <Check className="h-5 w-5" /> : <Users className="h-5 w-5" />}
          </div>
          <DialogTitle className="text-ink">
            {groupDetails ? data.modals.createGroup.titleSuccess : data.modals.createGroup.title}
          </DialogTitle>
          <DialogDescription className="text-mutedInk">
            {groupDetails
              ? data.modals.createGroup.descriptionSuccess
              : `${data.modals.createGroup.description} ${username}.`}
          </DialogDescription>
        </DialogHeader>

        {!groupDetails ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="groupName">{data.modals.createGroup.nameLabel}</Label>
              <Input
                id="groupName"
                placeholder={data.modals.createGroup.namePlaceholder}
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">{data.modals.createGroup.passwordLabel}</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder={data.modals.createGroup.passwordPlaceholder}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-0 h-full px-3 py-2 text-mutedInk hover:bg-transparent hover:text-ink"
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
                {data.actions.cancel}
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {data.modals.createGroup.creating}
                  </>
                ) : (
                  data.modals.createGroup.create
                )}
              </Button>
            </DialogFooter>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl border border-dashed border-leaf/40 bg-leaf/[0.06] p-3">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <Label className="text-[10px] font-semibold uppercase tracking-[0.14em] text-leaf">
                    {data.modals.createGroup.groupCode}
                  </Label>
                  <p className="mt-1 font-mono text-lg font-semibold tracking-wider text-ink">{groupDetails.code}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => copyToClipboard(groupDetails.code, "code")}
                  className="h-9 w-9 shrink-0 rounded-full border border-line bg-surface text-ink-soft hover:bg-cream hover:text-ink"
                >
                  {copiedCode ? <Check className="h-4 w-4 text-leaf" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            <div className="rounded-xl border border-amberAccent/30 bg-amberAccent/10 p-3 text-sm text-ink-soft">
              <p className="font-semibold text-ink">{data.modals.createGroup.important}</p>
              <p className="mt-1">{data.modals.createGroup.shareNote}</p>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={handleClose}>
                {data.actions.close}
              </Button>
              <Button onClick={handleJoinGroup}>{data.modals.createGroup.enterGroup}</Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
