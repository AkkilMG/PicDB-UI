"use client"

import { useState, useRef, useEffect, useMemo } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, Send, RotateCw, Sparkles } from "lucide-react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { useLanguage } from "@/contexts/language-context"

type QuickButton = { text: string; action: string }

type ThreadMessage =
  | { kind: "local"; id: string; role: "user" | "assistant"; content: string; buttons?: QuickButton[] }
  | { kind: "ai"; id: string; role: "user" | "assistant"; content: string }

const COPY = {
  en: {
    greeting: "Hi! I'm Etherea 👋",
    help: "How can I help you?",
    placeholder: "Type your message...",
    reset: "Start a new chat",
    assistant: "AI Assistant",
    close: "Close",
    q1: "What is PikDB?",
    q2: "Why is it free?",
    a1: "PikDB is a free, safe and secured image database and management platform. It doesn't require any login and allows you to upload, organize, and share images easily. You can also use group rooms for collaborative image sharing!",
    a2: "PikDB is currently free because the application is in beta and demo phase, not yet completed. Once we finish development, we'll offer higher limits and an authenticated website with paid plans, while keeping the freemium version free with the same current limits.",
    docs: "Please find the documentation which would help you out by clicking 'Go to docs'",
    goDocs: "Go to docs",
  },
  es: {
    greeting: "¡Hola! Soy Etherea 👋",
    help: "¿Cómo puedo ayudarte?",
    placeholder: "Escribe tu mensaje...",
    reset: "Iniciar un nuevo chat",
    assistant: "Asistente de IA",
    close: "Cerrar",
    q1: "¿Qué es PikDB?",
    q2: "¿Por qué es gratis?",
    a1: "PikDB es una plataforma gratuita, segura y protegida de gestión y base de datos de imágenes. No requiere iniciar sesión y te permite subir, organizar y compartir imágenes fácilmente. ¡También puedes usar salas de grupo para compartir imágenes de forma colaborativa!",
    a2: "PikDB es gratis actualmente porque la aplicación está en fase beta y de demostración, aún no está terminada. Cuando terminemos el desarrollo, ofreceremos límites más altos y un sitio autenticado con planes de pago, manteniendo la versión freemium gratuita con los mismos límites actuales.",
    docs: "Consulta la documentación que te ayudará haciendo clic en 'Ir a los documentos'",
    goDocs: "Ir a los documentos",
  },
  ru: {
    greeting: "Привет! Я Etherea 👋",
    help: "Чем я могу помочь?",
    placeholder: "Введите ваше сообщение...",
    reset: "Начать новый чат",
    assistant: "ИИ-ассистент",
    close: "Закрыть",
    q1: "Что такое PikDB?",
    q2: "Почему это бесплатно?",
    a1: "PikDB — это бесплатная, безопасная платформа для хранения и управления изображениями. Она не требует входа и позволяет легко загружать, организовывать и делиться изображениями. Вы также можете использовать групповые комнаты для совместного обмена изображениями!",
    a2: "PikDB сейчас бесплатна, потому что приложение находится в бета-версии и стадии демонстрации. Когда мы завершим разработку, мы предложим более высокие лимиты и сайт с оплачиваемыми планами, сохранив бесплатную версию с текущими лимитами.",
    docs: "Ознакомьтесь с документацией, которая поможет вам, нажав «Перейти к документам»",
    goDocs: "Перейти к документам",
  },
  hi: {
    greeting: "नमस्ते! मैं Etherea हूँ 👋",
    help: "मैं आपकी कैसे मदद कर सकता हूँ?",
    placeholder: "अपना संदेश लिखें...",
    reset: "नई चैट शुरू करें",
    assistant: "AI सहायक",
    close: "बंद करें",
    q1: "PikDB क्या है?",
    q2: "यह मुफ़्त क्यों है?",
    a1: "PikDB एक मुफ़्त, सुरक्षित इमेज डेटाबेस और प्रबंधन प्लेटफ़ॉर्म है। इसके लिए किसी लॉगिन की आवश्यकता नहीं है और यह आपको छवियों को आसानी से अपलोड, व्यवस्थित और साझा करने देता है। सहयोगी छवि साझा करने के लिए आप समूह कक्षों का भी उपयोग कर सकते हैं!",
    a2: "PikDB वर्तमान में मुफ़्त है क्योंकि एप्लिकेशन बीटा और डेमो चरण में है, अभी पूर्ण नहीं हुआ है। विकास पूरा होने पर, हम उच्च सीमाएँ और भुगतान योजनाओं वाली प्रमाणित वेबसाइट प्रदान करेंगे, जबकि मौजूदा सीमाओं के साथ मुफ़्त संस्करण बनाए रखेंगे।",
    docs: "'दस्तावेज़ पर जाएं' पर क्लिक करके वह दस्तावेज़ देखें जो आपकी मदद करेगा",
    goDocs: "दस्तावेज़ पर जाएं",
  },
} as const

type Lang = keyof typeof COPY

export default function ChatInterface({ onClose }: { onClose: () => void }) {
  const router = useRouter()
  const { lang } = useLanguage()
  const t = COPY[(lang as Lang) in COPY ? (lang as Lang) : "en"]

  const [thread, setThread] = useState<ThreadMessage[]>([])
  const [showWelcome, setShowWelcome] = useState(true)
  const [input, setInput] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const { messages, sendMessage, status, setMessages } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chatbot" }),
    onFinish: () => scrollToBottom(),
  })

  const isBusy = status === "streaming" || status === "submitted"

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [thread, messages])

  useEffect(() => {
    if (!showWelcome) return
    const timer = setTimeout(() => {
      setThread([
        { kind: "local", id: "welcome-1", role: "assistant", content: t.greeting },
      ])
      const second = setTimeout(() => {
        setThread((prev) => [
          ...prev,
          {
            kind: "local",
            id: "welcome-2",
            role: "assistant",
            content: t.help,
            buttons: [
              { text: t.q1, action: "q1" },
              { text: t.q2, action: "q2" },
            ],
          },
        ])
      }, 700)
      return () => clearTimeout(second)
    }, 350)
    setShowWelcome(false)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showWelcome])

  const resolveAnswer = (action: string): string => {
    if (action === "q1") return t.a1
    if (action === "q2") return t.a2
    return t.docs
  }

  const handleQuickButton = (button: QuickButton) => {
    const userMsg: ThreadMessage = {
      kind: "local",
      id: `user-${Date.now()}`,
      role: "user",
      content: button.text,
    }

    const isDocs = button.action.startsWith("docs")
    const botMsg: ThreadMessage = {
      kind: "local",
      id: `bot-${Date.now()}`,
      role: "assistant",
      content: resolveAnswer(button.action),
      buttons: isDocs ? [{ text: t.goDocs, action: button.action }] : undefined,
    }

    setThread((prev) => [...prev, userMsg, botMsg])
  }

  const handleDocButton = (action: string) => {
    if (action === "docs") router.push("/docs")
    else if (action === "docs_how_to_upload") router.push("/docs/how-to-upload")
    else if (action === "docs_how_to_download") router.push("/docs/how-to-download")
    else if (action === "docs_navigation_guide") router.push("/docs/navigation-guide")
    else if (action === "docs_group_rooms") router.push("/docs/group-rooms")
    else router.push("/docs")
  }

  const resetChat = () => {
    setThread([])
    setMessages([])
    setShowWelcome(true)
  }

  const aiThread = useMemo<ThreadMessage[]>(
    () =>
      messages.map((message) => ({
        kind: "ai" as const,
        id: message.id,
        role: message.role as "user" | "assistant",
        content: message.parts
          .filter((part) => part.type === "text")
          .map((part) => part.text)
          .join(""),
      })),
    [messages]
  )

  const allMessages = useMemo(() => [...thread, ...aiThread], [thread, aiThread])

  const BotAvatar = () => (
    <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-gray-100">
      <Image src="/assets/icons/Etherea.webp" alt="Etherea" width={28} height={28} className="h-7 w-7 object-cover" />
    </div>
  )

  return (
    <div className="flex h-[520px] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border-0 bg-white shadow-2xl animate-in slide-in-from-bottom-5 duration-300">
      {/* Header */}
      <div className="flex items-center justify-between bg-gradient-to-r from-[#6dbb64] to-emerald-500 px-4 py-3 text-white">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-white/20 ring-2 ring-white/30">
            <Image src="/assets/icons/Etherea.webp" alt="Etherea" width={36} height={36} className="h-9 w-9 object-cover" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold">Etherea</p>
            <p className="flex items-center gap-1 text-[11px] text-white/80">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-200 animate-pulse" />
              {t.assistant}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" onClick={resetChat} title={t.reset}
            className="h-8 w-8 text-white hover:bg-white/20">
            <RotateCw className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={onClose}
            className="h-8 w-8 text-white hover:bg-white/20">
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-3 overflow-y-auto bg-gray-50/60 p-4">
        {allMessages.map((message) => {
          const isUser = message.role === "user"
          return (
            <div key={message.id} className={`flex items-end gap-2 ${isUser ? "justify-end" : "justify-start"}`}>
              {!isUser && <BotAvatar />}
              <div
                className={`max-w-[80%] animate-in slide-in-from-bottom-2 px-3.5 py-2.5 text-sm shadow-sm duration-300 ${
                  isUser
                    ? "rounded-2xl rounded-br-md bg-[#6dbb64] text-white"
                    : "rounded-2xl rounded-bl-md bg-white text-gray-800 ring-1 ring-gray-100"
                }`}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
                {"buttons" in message && message.buttons && (
                  <div className="mt-2.5 space-y-1.5">
                    {message.buttons.map((button, idx) => (
                      <button
                        key={idx}
                        onClick={() =>
                          button.action.startsWith("docs")
                            ? handleDocButton(button.action)
                            : handleQuickButton(button)
                        }
                        className="flex w-full items-center gap-1.5 rounded-lg border border-[#6dbb64]/30 bg-[#6dbb64]/5 px-3 py-1.5 text-left text-xs font-medium text-[#5aa053] transition-colors hover:bg-[#6dbb64]/15"
                      >
                        <Sparkles className="h-3 w-3" />
                        {button.text}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )
        })}

        {isBusy && (
          <div className="flex items-end gap-2 justify-start">
            <BotAvatar />
            <div className="flex space-x-1 rounded-2xl rounded-bl-md bg-white px-3.5 py-3 shadow-sm ring-1 ring-gray-100">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#6dbb64]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#6dbb64]" style={{ animationDelay: "0.1s" }} />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#6dbb64]" style={{ animationDelay: "0.2s" }} />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-gray-100 bg-white p-3">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (!input.trim() || isBusy) return
            sendMessage({ text: input })
            setInput("")
          }}
          className="flex items-center gap-2"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.placeholder}
            className="flex-1 rounded-full border-gray-200 bg-gray-50 text-sm focus-visible:ring-[#6dbb64]/40"
            disabled={isBusy}
          />
          <Button
            type="submit"
            size="icon"
            disabled={isBusy || !input.trim()}
            className="h-9 w-9 flex-shrink-0 rounded-full bg-gradient-to-br from-[#6dbb64] to-emerald-500 shadow-sm transition-transform hover:scale-105"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  )
}
