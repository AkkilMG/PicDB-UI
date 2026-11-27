"use client"

import type React from "react"

import { useState } from "react"
import { Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { sendNotification } from "@/lib/notification"
import { Textarea } from "@/components/ui/textarea"
import { useLanguage } from "@/contexts/language-context"
import { enAdmin, esAdmin, ruAdmin, hiAdmin, jaAdmin, ptAdmin, zhAdmin, arAdmin, deAdmin, filAdmin, viAdmin, bnAdmin, knAdmin, trAdmin, idAdmin, taAdmin, mrAdmin, teAdmin, mlAdmin, guAdmin, paAdmin, haAdmin, yoAdmin, igAdmin, mkAdmin, sqAdmin, urAdmin, faAdmin, heAdmin, nlAdmin, fiAdmin, itAdmin, frAdmin, msAdmin, thAdmin, siAdmin } from '@/config/text/admin.text';

const langTextMap = { en: enAdmin, es: esAdmin, ru: ruAdmin, hi: hiAdmin, ja: jaAdmin, pt: ptAdmin, zh: zhAdmin, ar: arAdmin, de: deAdmin, fil: filAdmin, vi: viAdmin, bn: bnAdmin, kn: knAdmin, tr: trAdmin, id: idAdmin, ta: taAdmin, mr: mrAdmin, te: teAdmin, ml: mlAdmin, gu: guAdmin, pa: paAdmin, ha: haAdmin, yo: yoAdmin, ig: igAdmin, mk: mkAdmin, sq: sqAdmin, ur: urAdmin, fa: faAdmin, he: heAdmin, nl: nlAdmin, fi: fiAdmin, it: itAdmin, fr: frAdmin, ms: msAdmin, th: thAdmin, si: siAdmin } as const

interface FormData {
  title: string
  body: string
}

export default function EmailForm() {
  const [formData, setFormData] = useState<FormData>({
    title: "",
    body: ""
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { lang } = useLanguage()
  const t = langTextMap[lang] ?? enAdmin


  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate form before submission
    if (!formData.title) {
      alert(t.notificationForm.enterTitle)
      return
    }

    if (!formData.body) {
      alert(t.notificationForm.enterBody)
      return
    }

    setIsSubmitting(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))

      setFormData({
        title: "",
        body: ""
      })

      var send = await sendNotification(formData)
      if (send.success) {
        alert(t.notificationForm.sentSuccess)
        window.location.href = "/admin/notification";
      } else {
        alert(t.notificationForm.sendFailed)
      }

    } catch (error) {
      console.log("Error sending notification:", error)
      alert(t.notificationForm.sendFailedError)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="app-card mx-4 my-4 overflow-hidden sm:mx-6 sm:my-6">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center gap-2 border-b border-line px-4 py-4 sm:px-6">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-leaf/10 text-leaf">
            <Send className="h-4 w-4" />
          </span>
          <h2 className="text-base font-semibold text-ink">{t.notificationForm.formTitle}</h2>
        </div>

        <div className="space-y-5 p-4 sm:p-6">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm font-medium">
              {t.notificationForm.titleLabel}
            </Label>
            <Input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder={t.notificationForm.titlePlaceholder}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="body" className="text-sm font-medium">
              {t.notificationForm.bodyLabel}
            </Label>
            <Textarea
              id="body"
              name="body"
              value={formData.body}
              onChange={handleChange}
              placeholder={t.notificationForm.bodyPlaceholder}
              className="min-h-[120px] border-line bg-surface"
            />
          </div>
        </div>

        <div className="flex justify-end border-t border-line px-4 py-4 sm:px-6">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <svg
                  className="-ml-1 mr-2 h-4 w-4 animate-spin text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                {t.notificationForm.notifying}
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                {t.notificationForm.sendButton}
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}
