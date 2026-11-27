"use client"

import type React from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { X, Flag } from "lucide-react"
import { useEffect, useState } from "react"
import { useLanguage } from "@/contexts/language-context"
import { enPop, esPop, ruPop, hiPop, jaPop, ptPop, zhPop, arPop, dePop, filPop, viPop, bnPop, knPop, trPop, idPop, taPop, mrPop, tePop, mlPop, guPop, paPop, haPop, yoPop, igPop, mkPop, sqPop, urPop, faPop, hePop, nlPop, fiPop, itPop, frPop, msPop, thPop, siPop } from '@/config/text/pop.text';

const langTextMap = { en: enPop.report, es: esPop.report, ru: ruPop.report, hi: hiPop.report, ja: jaPop.report, pt: ptPop.report, zh: zhPop.report, ar: arPop.report, de: dePop.report, fil: filPop.report, vi: viPop.report, bn: bnPop.report, kn: knPop.report, tr: trPop.report, id: idPop.report, ta: taPop.report, mr: mrPop.report, te: tePop.report, ml: mlPop.report, gu: guPop.report, pa: paPop.report, ha: haPop.report, yo: yoPop.report, ig: igPop.report, mk: mkPop.report, sq: sqPop.report, ur: urPop.report, fa: faPop.report, he: hePop.report, nl: nlPop.report, fi: fiPop.report, it: itPop.report, fr: frPop.report, ms: msPop.report, th: thPop.report, si: siPop.report } as const;

interface ReportData {
  contact: string
  reason: string
  link: string
}

interface ReportPopupProps {
  isOpen: boolean
  onClose: () => void
  data: any
  closeReportById: any
}

export default function ReportPopup({ isOpen, onClose, data, closeReportById }: ReportPopupProps) {
  const { lang } = useLanguage();
  const t = langTextMap[lang] ?? enPop.report;
  const [id, setId] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  useEffect(() => {
     if (data.link.includes("/v/")) {
      setId(data.link.split("/v/")[1].replace("/", ""));
    } else if (data.link.includes("/view/")) {
      setId(data.link.split("/view/")[1].replace("/", ""));
    }
  }, [id, data.link]);
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="rounded-2xl border-line bg-cream sm:max-w-lg">
        <DialogHeader>
          <div className="mb-1 flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500">
            <Flag className="h-5 w-5" />
          </div>
          <DialogTitle className="text-ink">{t.title}</DialogTitle>
          <DialogDescription className="text-mutedInk">{t.description}</DialogDescription>
        </DialogHeader>

        <form className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="contact">{t.contact}</Label>
            <Input
              id="contact"
              type="email"
              value={data.contact}
              readOnly={true}
              className="border-line bg-surface text-ink"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="report">{t.reason}</Label>
            <Input
              id="report"
              type="text"
              value={data.report}
              readOnly={true}
              className="border-line bg-surface text-ink"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="link"
              className="cursor-pointer select-none flex items-center gap-2"
              onClick={() => {
              if (id) {
                navigator.clipboard.writeText(id);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }
              }}
              title={t.clickToCopy}
            >
              ID: {id}
              {copied && (
              <span className="text-leaf" aria-label="Copied">
                &#10003;
              </span>
              )}
            </Label>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={data.link} alt="Report Image" width={250} className="h-auto w-full rounded-xl border border-line object-cover" />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onClose()}
              className="flex items-center gap-2 border-line bg-surface text-ink-soft hover:bg-cream hover:text-ink"
            >
              {t.closePop}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => closeReportById(data._id)}
              className="flex items-center gap-2 border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
            >
              <X className="w-4 h-4" />
              {t.closeReport}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
