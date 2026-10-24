"use client"

import Image from "next/image"
import { useState } from "react"
import dynamic from "next/dynamic"
import { useLanguage } from "@/contexts/language-context"

const ChatInterface = dynamic(() => import("./chatbot-interface"), { ssr: false })

const ALT: Record<string, string> = {
  en: "Chat Support",
  es: "Soporte de chat",
  ru: "Чат-поддержка",
  hi: "चैट सहायता",
}

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const { lang } = useLanguage()

  return (
    <div className="fixed bottom-10 right-6 z-50">
      {!open && (
        <div className="cursor-pointer transition-transform hover:scale-110" onClick={() => setOpen(true)}>
          <div className="relative">
            <Image
              src="/assets/icons/Etherea.webp"
              alt={ALT[lang] ?? ALT.en}
              width={64}
              height={64}
              className="w-16 h-16 shadow-lg"
            />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
          </div>
        </div>
      )}
      {open && <ChatInterface onClose={() => setOpen(false)} />}
    </div>
  )
}
