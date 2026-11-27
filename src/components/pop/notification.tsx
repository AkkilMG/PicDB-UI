"use client"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Bell } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { enPop, esPop, ruPop, hiPop, jaPop, ptPop, zhPop, arPop, dePop, filPop, viPop, bnPop, knPop, trPop, idPop, taPop, mrPop, tePop, mlPop, guPop, paPop, haPop, yoPop, igPop, mkPop, sqPop, urPop, faPop, hePop, nlPop, fiPop, itPop, frPop, msPop, thPop, siPop } from '@/config/text/pop.text';

const langTextMap = { en: enPop.notification, es: esPop.notification, ru: ruPop.notification, hi: hiPop.notification, ja: jaPop.notification, pt: ptPop.notification, zh: zhPop.notification, ar: arPop.notification, de: dePop.notification, fil: filPop.notification, vi: viPop.notification, bn: bnPop.notification, kn: knPop.notification, tr: trPop.notification, id: idPop.notification, ta: taPop.notification, mr: mrPop.notification, te: tePop.notification, ml: mlPop.notification, gu: guPop.notification, pa: paPop.notification, ha: haPop.notification, yo: yoPop.notification, ig: igPop.notification, mk: mkPop.notification, sq: sqPop.notification, ur: urPop.notification, fa: faPop.notification, he: hePop.notification, nl: nlPop.notification, fi: fiPop.notification, it: itPop.notification, fr: frPop.notification, ms: msPop.notification, th: thPop.notification, si: siPop.notification } as const;

interface NotificationData {
  title: string
  body: string
}

interface NotificationPopupProps {
  isOpen: boolean
  onClose: () => void
  data: NotificationData
}

export default function NotificationPopup({ isOpen, onClose, data }: NotificationPopupProps) {
  const { lang } = useLanguage();
  const t = langTextMap[lang] ?? enPop.notification;
  return (
    <Dialog open={isOpen} onOpenChange={onClose} >
      <DialogContent className="rounded-2xl border-line bg-cream sm:max-w-sm">
        <DialogHeader>
          <div className="mb-1 flex h-10 w-10 items-center justify-center rounded-xl bg-leaf/10 text-leaf">
            <Bell className="h-5 w-5" />
          </div>
          <DialogTitle className="text-ink">{data.title}</DialogTitle>
        </DialogHeader>
        <div className="py-2">
          <p className="text-sm leading-relaxed text-ink-soft">{data.body}</p>
        </div>
        <div className="flex justify-end">
          <Button variant="outline" onClick={onClose} className="border-line bg-surface text-ink hover:bg-cream">
            {t.close}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
