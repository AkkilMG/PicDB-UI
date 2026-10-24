"use client"

import type React from "react"

import { useState } from "react"
import { Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { sendNotification } from "@/lib/notification"
import { Textarea } from "@/components/ui/textarea"
import { useLanguage } from "@/contexts/language-context"
import { enAdmin, esAdmin, ruAdmin, hiAdmin } from "@/config/text/admin.text"

const langTextMap = { en: enAdmin, es: esAdmin, ru: ruAdmin, hi: hiAdmin } as const

interface FormData {
  title: string
  body: string
}

export default function MobileNotificationForm() {
  const [formData, setFormData] = useState<FormData>({
    title: "",
    body: ""
  })
  const [isEmailValid, setIsEmailValid] = useState<boolean | null>(null)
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
      setIsEmailValid(null)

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
    <Card className="shadow-lg bg-white border-slate-200 m-6">
      <form onSubmit={handleSubmit}>
        <CardHeader className="border-b rounded-t-lg">
          <h2 className="text-xl font-semibold text-slate-800">{t.notificationForm.formTitle}</h2>
        </CardHeader>

        <CardContent className="space-y-6 pt-6">
          {/* title */}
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
          {/* link */}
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
            />
          </div>
        </CardContent>

        <CardFooter className="flex justify-end border-t p-6 text-lg rounded-b-lg">
          <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white p-4" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
        </CardFooter>
      </form>
    </Card>
  )
}
