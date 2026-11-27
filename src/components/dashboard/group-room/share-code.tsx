"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Share2, Check, Copy } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useLanguage } from "@/contexts/language-context"
import { enGroup, esGroup, ruGroup, hiGroup, jaGroup, ptGroup, zhGroup, arGroup, deGroup, filGroup, viGroup, bnGroup, knGroup, trGroup, idGroup, taGroup, mrGroup, teGroup, mlGroup, guGroup, paGroup, haGroup, yoGroup, igGroup, mkGroup, sqGroup, urGroup, faGroup, heGroup, nlGroup, fiGroup, itGroup, frGroup, msGroup, thGroup, siGroup } from '@/config/text/group.text';

const langTextMap = { en: enGroup, es: esGroup, ru: ruGroup, hi: hiGroup, ja: jaGroup, pt: ptGroup, zh: zhGroup, ar: arGroup, de: deGroup, fil: filGroup, vi: viGroup, bn: bnGroup, kn: knGroup, tr: trGroup, id: idGroup, ta: taGroup, mr: mrGroup, te: teGroup, ml: mlGroup, gu: guGroup, pa: paGroup, ha: haGroup, yo: yoGroup, ig: igGroup, mk: mkGroup, sq: sqGroup, ur: urGroup, fa: faGroup, he: heGroup, nl: nlGroup, fi: fiGroup, it: itGroup, fr: frGroup, ms: msGroup, th: thGroup, si: siGroup } as const;

interface ShareCodeProps {
  groupCode: string
  groupPassword?: string
}

export function ShareCode({ groupCode }: ShareCodeProps) {
  const [copiedCode, setCopiedCode] = useState(false)
  const [open, setOpen] = useState(false)
  const { lang } = useLanguage();
  const t = langTextMap[lang] ?? enGroup;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(groupCode)
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 2000)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 text-xs font-semibold text-ink-soft transition-colors hover:bg-cream hover:text-ink sm:h-9 sm:px-3"
        >
          <Share2 className="h-3.5 w-3.5 text-leaf" />
          <span className="hidden sm:inline">{t.extra.shareCode.shareAccess}</span>
        </button>
      </DialogTrigger>
      <DialogContent className="mx-4 max-w-[calc(100vw-2rem)] rounded-2xl border-line bg-cream sm:mx-0 sm:max-w-md">
        <DialogHeader className="text-center sm:text-left">
          <DialogTitle className="text-lg font-semibold text-ink">
            {t.extra.shareCode.title}
          </DialogTitle>
          <DialogDescription className="text-xs text-mutedInk sm:text-sm">
            {t.extra.shareCode.description}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4">
          <div className="rounded-xl border border-dashed border-leaf/40 bg-leaf/[0.06] p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <Label className="text-[10px] font-semibold uppercase tracking-[0.14em] text-leaf">
                  {t.extra.shareCode.groupCode}
                </Label>
                <p className="mt-1 truncate font-mono text-xl font-bold tracking-wider text-ink sm:text-2xl">
                  {groupCode}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCopyCode}
                className="h-10 w-10 shrink-0 rounded-full border border-line bg-surface text-ink-soft shadow-sm transition-colors hover:bg-cream hover:text-ink"
                aria-label={t.extra.shareCode.groupCode}
              >
                {copiedCode ? (
                  <Check className="h-4 w-4 text-leaf" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>

            {copiedCode && (
              <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-leaf">
                <Check className="h-3 w-3" />
                {t.extra.shareCode.copied}
              </p>
            )}
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-amberAccent/30 bg-amberAccent/10 p-3">
          <p className="text-xs text-ink-soft sm:text-sm">
            <span className="font-semibold text-ink">{t.extra.shareCode.tip}</span>{" "}
            {t.extra.shareCode.tipText}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
