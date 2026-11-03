"use client"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Bell } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { enPop, esPop, hiPop, ruPop } from "@/config/text/pop.text"

const langTextMap = { en: enPop.notification, es: esPop.notification, ru: ruPop.notification, hi: hiPop.notification } as const;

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
