"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, Send, RotateCw, Sparkles, GraduationCap, BookOpen } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

/**
 * Etherea — a scripted, human-like support assistant.
 *
 * This is intentionally NOT an LLM. It answers from a curated knowledge base
 * using simple keyword matching, and leans on quick-reply buttons so the
 * conversation stays guided and reliable. A "Start tutorial" button launches
 * the on-page guided tour via the `pikdb:start-tutorial` window event (pages
 * that have a tour listen for it; other pages route to the dashboard first).
 */

type QuickButton = { text: string; action: string; icon?: "spark" | "tour" | "docs" }
type ChatMessage = { id: string; role: "user" | "assistant"; content: string; buttons?: QuickButton[] }

interface Pack {
  greeting: string
  help: string
  placeholder: string
  reset: string
  assistant: string
  close: string
  menu: string
  otherQuestions: string
  startTour: string
  goDocs: string
  fallback: string
  menuButtons: QuickButton[]
  answers: Record<string, string>
}

// Keyword → topic matching for free-text input (shared across languages;
// English-centric with a few common native terms).
const KEYWORDS: { action: string; words: string[] }[] = [
  { action: "tutorial", words: ["tutorial", "tour", "walkthrough", "guide me", "show me how", "getting started"] },
  { action: "tiers", words: ["limit", "quota", "100mb", "100 mb", "storage", "guest", "without login", "without sign", "anonymous", "tier", "access", "feature", "unlock", "how much", "free storage"] },
  { action: "secure", words: ["secure", "password", "protect", "lock", "private link", "encrypt upload"] },
  { action: "groups", words: ["group", "room", "collaborat", "team", "share privately", "encrypt"] },
  { action: "upload", words: ["upload", "add image", "post image", "how to add", "send image"] },
  { action: "download", words: ["download", "link", "share", "url", "qr", "copy link"] },
  { action: "dashboard", words: ["dashboard", "manage", "folder", "favorite", "organize", "delete", "rename", "move", "library"] },
  { action: "account", words: ["account", "register", "signup", "sign up", "profile", "create account"] },
  { action: "privacy", words: ["privacy", "safe", "security", "secure data", "data", "gdpr"] },
  { action: "free", words: ["free", "cost", "price", "pay", "paid", "money", "charge"] },
  { action: "what", words: ["what is", "what's pikdb", "about pikdb", "what does", "pikdb"] },
  { action: "docs", words: ["docs", "documentation", "manual", "help page"] },
]

const COPY: Record<string, Pack> = {
  en: {
    greeting: "Hi! I'm Etherea 👋",
    help: "I can answer common questions about PikDB. Pick a topic or type your question.",
    placeholder: "Type your question...",
    reset: "Start a new chat",
    assistant: "Support assistant",
    close: "Close",
    menu: "What would you like to know?",
    otherQuestions: "Other questions",
    startTour: "Start the tutorial",
    goDocs: "Open the docs",
    fallback:
      "I'm a simple assistant with pre-set answers, so I may not catch everything — but I can help with any of these:",
    menuButtons: [
      { text: "What is PikDB?", action: "what" },
      { text: "Uploading & limits", action: "tiers" },
      { text: "Group rooms", action: "groups" },
      { text: "Password-protect files", action: "secure" },
      { text: "Start the tutorial", action: "tutorial", icon: "tour" },
    ],
    answers: {
      what: "PikDB is a free image hosting and management platform. Upload images, get instant shareable links, organize them into folders, and share privately in end-to-end encrypted group rooms — no login needed to get started.",
      free: "It's free while we're in beta. When development is complete we'll add higher limits and paid plans, while keeping a free tier with the current limits.",
      upload: "Open the Upload page, drop or choose an image (up to 65 MB per file), and you'll get a shareable link right away. Everything you upload appears in your Dashboard.",
      tiers:
        "Here's what each level unlocks:\n\n• Without signing in — upload up to 100 MB in total; your images stay with this browser session.\n• Guest login — adds encrypted group rooms and folders (still 100 MB personal / 50 MB group).\n• Full account — unlimited storage, folders, and password-protected files.\n\nSigning in later keeps the images you uploaded before.",
      groups:
        "Group rooms are end-to-end encrypted spaces to share images privately with a team. Create one or join with a code — a guest login is enough to use them (a full account isn't required).",
      secure:
        "Password protection is a full-account feature. Turn on \"Secure with password\" on the Upload page, or use the lock action on any file in your Dashboard. Guests and not-signed-in visitors are asked to sign in first.",
      dashboard:
        "Your Dashboard lists every image you've uploaded. You can search, switch between list and grid view, favorite, move into folders, rename, or delete — and click any image to copy its links.",
      download:
        "Every upload gives you a direct link and a view link. Click an image to copy, share, open it, or scan its QR code.",
      privacy:
        "Your uploads aren't tied to your identity unless you sign in. Group rooms are end-to-end encrypted, and secured files are protected with a password hash — we never store your raw password.",
      account:
        "You can use PikDB with no login, continue as a guest, or create a full account. Signing in connects the images you uploaded earlier and unlocks more features.",
    },
  },
  es: {
    greeting: "¡Hola! Soy Etherea 👋",
    help: "Puedo responder preguntas frecuentes sobre PikDB. Elige un tema o escribe tu pregunta.",
    placeholder: "Escribe tu pregunta...",
    reset: "Iniciar un nuevo chat",
    assistant: "Asistente de soporte",
    close: "Cerrar",
    menu: "¿Qué te gustaría saber?",
    otherQuestions: "Otras preguntas",
    startTour: "Iniciar el tutorial",
    goDocs: "Abrir la documentación",
    fallback:
      "Soy un asistente sencillo con respuestas predefinidas, así que puede que no entienda todo, pero puedo ayudarte con esto:",
    menuButtons: [
      { text: "¿Qué es PikDB?", action: "what" },
      { text: "Subidas y límites", action: "tiers" },
      { text: "Salas de grupo", action: "groups" },
      { text: "Proteger con contraseña", action: "secure" },
      { text: "Iniciar el tutorial", action: "tutorial", icon: "tour" },
    ],
    answers: {
      what: "PikDB es una plataforma gratuita de alojamiento y gestión de imágenes. Sube imágenes, obtén enlaces para compartir al instante, organízalas en carpetas y compártelas de forma privada en salas de grupo cifradas de extremo a extremo, sin necesidad de iniciar sesión.",
      free: "Es gratis mientras estamos en beta. Cuando terminemos el desarrollo añadiremos límites más altos y planes de pago, manteniendo un nivel gratuito con los límites actuales.",
      upload: "Abre la página de Subida, arrastra o elige una imagen (hasta 65 MB por archivo) y obtendrás un enlace al instante. Todo lo que subas aparece en tu Panel.",
      tiers:
        "Esto es lo que desbloquea cada nivel:\n\n• Sin iniciar sesión: sube hasta 100 MB en total; tus imágenes quedan en esta sesión del navegador.\n• Inicio como invitado: añade salas de grupo cifradas y carpetas (sigue siendo 100 MB personal / 50 MB en grupo).\n• Cuenta completa: almacenamiento ilimitado, carpetas y archivos protegidos con contraseña.\n\nIniciar sesión después conserva las imágenes que subiste antes.",
      groups:
        "Las salas de grupo son espacios cifrados de extremo a extremo para compartir imágenes de forma privada con un equipo. Crea una o únete con un código; basta con un inicio de sesión de invitado (no se necesita cuenta completa).",
      secure:
        "La protección con contraseña es una función de cuenta completa. Activa \"Proteger con contraseña\" en la página de Subida, o usa la acción de candado en cualquier archivo de tu Panel. A los invitados y visitantes sin sesión se les pide iniciar sesión primero.",
      dashboard:
        "Tu Panel muestra todas las imágenes que has subido. Puedes buscar, cambiar entre vista de lista y cuadrícula, marcar como favorito, mover a carpetas, renombrar o eliminar, y hacer clic en cualquier imagen para copiar sus enlaces.",
      download:
        "Cada subida te da un enlace directo y un enlace de vista. Haz clic en una imagen para copiar, compartir, abrir o escanear su código QR.",
      privacy:
        "Tus subidas no están vinculadas a tu identidad a menos que inicies sesión. Las salas de grupo están cifradas de extremo a extremo y los archivos protegidos usan un hash de la contraseña; nunca guardamos tu contraseña en texto plano.",
      account:
        "Puedes usar PikDB sin iniciar sesión, continuar como invitado o crear una cuenta completa. Iniciar sesión conecta las imágenes que subiste antes y desbloquea más funciones.",
    },
  },
  ru: {
    greeting: "Привет! Я Etherea 👋",
    help: "Я отвечу на частые вопросы о PikDB. Выберите тему или напишите свой вопрос.",
    placeholder: "Введите ваш вопрос...",
    reset: "Начать новый чат",
    assistant: "Помощник поддержки",
    close: "Закрыть",
    menu: "Что бы вы хотели узнать?",
    otherQuestions: "Другие вопросы",
    startTour: "Запустить обучение",
    goDocs: "Открыть документацию",
    fallback:
      "Я простой помощник с заранее заданными ответами, поэтому могу понять не всё — но помогу с любым из этих вопросов:",
    menuButtons: [
      { text: "Что такое PikDB?", action: "what" },
      { text: "Загрузка и лимиты", action: "tiers" },
      { text: "Групповые комнаты", action: "groups" },
      { text: "Защита паролем", action: "secure" },
      { text: "Запустить обучение", action: "tutorial", icon: "tour" },
    ],
    answers: {
      what: "PikDB — это бесплатная платформа для хранения и управления изображениями. Загружайте изображения, получайте ссылки для обмена, раскладывайте их по папкам и делитесь приватно в сквозно-шифрованных групповых комнатах — без входа.",
      free: "Это бесплатно, пока мы в бета-версии. После завершения разработки мы добавим более высокие лимиты и платные планы, сохранив бесплатный уровень с текущими лимитами.",
      upload: "Откройте страницу загрузки, перетащите или выберите изображение (до 65 МБ на файл) — и вы сразу получите ссылку. Всё загруженное появляется в вашей Панели.",
      tiers:
        "Что открывает каждый уровень:\n\n• Без входа — загрузка до 100 МБ суммарно; изображения привязаны к этой сессии браузера.\n• Гостевой вход — добавляет шифрованные групповые комнаты и папки (по-прежнему 100 МБ личных / 50 МБ в группе).\n• Полный аккаунт — безлимитное хранилище, папки и файлы с защитой паролем.\n\nВход позже сохранит ранее загруженные изображения.",
      groups:
        "Групповые комнаты — это сквозно-шифрованные пространства для приватного обмена изображениями с командой. Создайте комнату или войдите по коду — достаточно гостевого входа (полный аккаунт не нужен).",
      secure:
        "Защита паролем — функция полного аккаунта. Включите «Защитить паролем» на странице загрузки или используйте действие с замком у файла в Панели. Гостям и посетителям без входа предложат сначала войти.",
      dashboard:
        "В вашей Панели перечислены все загруженные изображения. Можно искать, переключать вид списка/сетки, добавлять в избранное, перемещать в папки, переименовывать или удалять, а по клику копировать ссылки.",
      download:
        "Каждая загрузка даёт прямую ссылку и ссылку для просмотра. Нажмите на изображение, чтобы скопировать, поделиться, открыть или отсканировать QR-код.",
      privacy:
        "Ваши загрузки не привязаны к личности, пока вы не вошли. Групповые комнаты шифруются сквозным образом, а защищённые файлы хранят хеш пароля — мы никогда не храним ваш пароль в открытом виде.",
      account:
        "Можно пользоваться PikDB без входа, продолжить как гость или создать полный аккаунт. Вход связывает ранее загруженные изображения и открывает больше функций.",
    },
  },
  hi: {
    greeting: "नमस्ते! मैं Etherea हूँ 👋",
    help: "मैं PikDB के बारे में सामान्य सवालों के जवाब दे सकती हूँ। कोई विषय चुनें या अपना सवाल लिखें।",
    placeholder: "अपना सवाल लिखें...",
    reset: "नई चैट शुरू करें",
    assistant: "सहायता सहायक",
    close: "बंद करें",
    menu: "आप क्या जानना चाहेंगे?",
    otherQuestions: "अन्य सवाल",
    startTour: "ट्यूटोरियल शुरू करें",
    goDocs: "दस्तावेज़ खोलें",
    fallback:
      "मैं पहले से तय जवाबों वाली एक सरल सहायक हूँ, इसलिए शायद सब कुछ न समझ पाऊँ — पर इनमें से किसी में मदद कर सकती हूँ:",
    menuButtons: [
      { text: "PikDB क्या है?", action: "what" },
      { text: "अपलोड और सीमाएँ", action: "tiers" },
      { text: "ग्रुप रूम", action: "groups" },
      { text: "पासवर्ड से सुरक्षा", action: "secure" },
      { text: "ट्यूटोरियल शुरू करें", action: "tutorial", icon: "tour" },
    ],
    answers: {
      what: "PikDB एक मुफ़्त इमेज होस्टिंग और प्रबंधन प्लेटफ़ॉर्म है। छवियाँ अपलोड करें, तुरंत साझा करने योग्य लिंक पाएँ, उन्हें फ़ोल्डरों में व्यवस्थित करें और एंड-टू-एंड एन्क्रिप्टेड ग्रुप रूम में निजी तौर पर साझा करें — शुरू करने के लिए लॉगिन ज़रूरी नहीं।",
      free: "यह बीटा चरण में मुफ़्त है। विकास पूरा होने पर हम उच्च सीमाएँ और भुगतान योजनाएँ जोड़ेंगे, मौजूदा सीमाओं वाला मुफ़्त स्तर बनाए रखते हुए।",
      upload: "अपलोड पेज खोलें, कोई छवि खींचें या चुनें (प्रति फ़ाइल 65 MB तक), और आपको तुरंत एक लिंक मिल जाएगा। आपका सब कुछ Dashboard में दिखता है।",
      tiers:
        "हर स्तर क्या अनलॉक करता है:\n\n• बिना लॉगिन — कुल 100 MB तक अपलोड; आपकी छवियाँ इसी ब्राउज़र सत्र में रहती हैं।\n• गेस्ट लॉगिन — एन्क्रिप्टेड ग्रुप रूम और फ़ोल्डर जोड़ता है (फिर भी 100 MB व्यक्तिगत / 50 MB ग्रुप)।\n• पूर्ण खाता — असीमित स्टोरेज, फ़ोल्डर और पासवर्ड-सुरक्षित फ़ाइलें।\n\nबाद में लॉगिन करने पर पहले अपलोड की गई छवियाँ जुड़ जाती हैं।",
      groups:
        "ग्रुप रूम एंड-टू-एंड एन्क्रिप्टेड स्थान हैं जहाँ आप किसी टीम के साथ निजी तौर पर छवियाँ साझा कर सकते हैं। कोड से एक बनाएँ या जुड़ें — गेस्ट लॉगिन काफ़ी है (पूर्ण खाता ज़रूरी नहीं)।",
      secure:
        "पासवर्ड सुरक्षा पूर्ण खाते की सुविधा है। अपलोड पेज पर \"पासवर्ड से सुरक्षित करें\" चालू करें, या Dashboard में किसी फ़ाइल पर लॉक क्रिया का उपयोग करें। गेस्ट और बिना लॉगिन वालों से पहले लॉगिन करने को कहा जाता है।",
      dashboard:
        "आपका Dashboard हर अपलोड की गई छवि दिखाता है। आप खोज सकते हैं, सूची/ग्रिड दृश्य बदल सकते हैं, पसंदीदा बना सकते हैं, फ़ोल्डर में ले जा सकते हैं, नाम बदल सकते हैं या हटा सकते हैं — और लिंक कॉपी करने के लिए किसी भी छवि पर क्लिक करें।",
      download:
        "हर अपलोड आपको एक सीधा लिंक और एक व्यू लिंक देता है। कॉपी, साझा, खोलने या QR कोड स्कैन करने के लिए किसी छवि पर क्लिक करें।",
      privacy:
        "जब तक आप लॉगिन नहीं करते, आपके अपलोड आपकी पहचान से नहीं जुड़े होते। ग्रुप रूम एंड-टू-एंड एन्क्रिप्टेड हैं, और सुरक्षित फ़ाइलें पासवर्ड हैश से सुरक्षित होती हैं — हम आपका असली पासवर्ड कभी संग्रहीत नहीं करते।",
      account:
        "आप PikDB को बिना लॉगिन इस्तेमाल कर सकते हैं, गेस्ट के रूप में जारी रख सकते हैं, या पूर्ण खाता बना सकते हैं। लॉगिन करने पर पहले अपलोड की गई छवियाँ जुड़ती हैं और अधिक सुविधाएँ अनलॉक होती हैं।",
    },
  },
}

const TUTORIAL_PATH_PREFIXES = ["/dashboard", "/upload"]

export default function ChatInterface({ onClose }: { onClose: () => void }) {
  const router = useRouter()
  const pathname = usePathname()
  const { lang } = useLanguage()
  const t = COPY[lang in COPY ? lang : "en"]

  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState("")
  const [typing, setTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const seqRef = useRef(0)

  const nextId = () => `m-${Date.now()}-${seqRef.current++}`

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  useEffect(() => {
    scrollToBottom()
  }, [messages, typing])

  // Follow-up buttons shown under every answer.
  const followUps = (): QuickButton[] => [
    { text: t.startTour, action: "tutorial", icon: "tour" },
    { text: t.goDocs, action: "docs", icon: "docs" },
    { text: t.otherQuestions, action: "menu" },
  ]

  const pushAssistant = (content: string, buttons?: QuickButton[]) => {
    setTyping(true)
    window.setTimeout(() => {
      setTyping(false)
      setMessages((prev) => [...prev, { id: nextId(), role: "assistant", content, buttons }])
    }, 450)
  }

  // Greeting on open. The follow-up (help + menu) is scheduled with a cleaned-up
  // timer so React StrictMode's double-invoke in dev can't queue it twice.
  useEffect(() => {
    setMessages([{ id: nextId(), role: "assistant", content: t.greeting }])
    setTyping(true)
    const timer = window.setTimeout(() => {
      setTyping(false)
      setMessages((prev) => [
        ...prev,
        { id: nextId(), role: "assistant", content: `${t.help}\n\n${t.menu}`, buttons: t.menuButtons },
      ])
    }, 450)
    return () => window.clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const answerFor = (action: string) => {
    const content = t.answers[action]
    if (content) pushAssistant(content, followUps())
    else pushAssistant(t.fallback, t.menuButtons)
  }

  const startTutorial = () => {
    const onTutorialPage = TUTORIAL_PATH_PREFIXES.some(
      (p) => pathname === p || pathname.startsWith(`${p}/`)
    )
    if (onTutorialPage) {
      window.dispatchEvent(new CustomEvent("pikdb:start-tutorial"))
    } else {
      try {
        sessionStorage.setItem("pikdb:autostart-tutorial", "1")
      } catch {
        /* ignore */
      }
      router.push("/dashboard")
    }
    onClose()
  }

  const runAction = (action: string, label?: string) => {
    if (label) {
      setMessages((prev) => [...prev, { id: nextId(), role: "user", content: label }])
    }
    if (action === "tutorial") {
      startTutorial()
      return
    }
    if (action === "docs") {
      router.push("/docs")
      onClose()
      return
    }
    if (action === "menu") {
      pushAssistant(t.menu, t.menuButtons)
      return
    }
    answerFor(action)
  }

  const handleSend = () => {
    const text = input.trim()
    if (!text) return
    setMessages((prev) => [...prev, { id: nextId(), role: "user", content: text }])
    setInput("")
    const q = text.toLowerCase()
    const match = KEYWORDS.find((k) => k.words.some((w) => q.includes(w)))
    if (match) answerFor(match.action)
    else pushAssistant(t.fallback, t.menuButtons)
  }

  const resetChat = () => {
    setMessages([{ id: nextId(), role: "assistant", content: t.greeting }])
    pushAssistant(`${t.help}\n\n${t.menu}`, t.menuButtons)
  }

  const BotAvatar = () => (
    <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface shadow-sm ring-1 ring-line">
      <Image src="/assets/icons/Etherea.webp" alt="Etherea" width={28} height={28} className="h-7 w-7 object-cover" />
    </div>
  )

  const buttonIcon = (icon?: QuickButton["icon"]) => {
    if (icon === "tour") return <GraduationCap className="h-3.5 w-3.5" />
    if (icon === "docs") return <BookOpen className="h-3.5 w-3.5" />
    return <Sparkles className="h-3 w-3" />
  }

  return (
    <div className="flex h-[520px] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-line bg-cream shadow-2xl animate-in slide-in-from-bottom-5 duration-300">
      {/* Header */}
      <div className="flex items-center justify-between bg-ink px-4 py-3 text-bg">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-white/20 ring-2 ring-white/30">
            <Image src="/assets/icons/Etherea.webp" alt="Etherea" width={36} height={36} className="h-9 w-9 object-cover" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold">Etherea</p>
            <p className="flex items-center gap-1 text-[11px] text-bg/80">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-limeAccent animate-pulse" />
              {t.assistant}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" onClick={resetChat} title={t.reset} className="h-8 w-8 text-bg hover:bg-bg/20">
            <RotateCw className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={onClose} title={t.close} className="h-8 w-8 text-bg hover:bg-bg/20">
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-3 overflow-y-auto bg-cream/60 p-4">
        {messages.map((message) => {
          const isUser = message.role === "user"
          return (
            <div key={message.id} className={`flex items-end gap-2 ${isUser ? "justify-end" : "justify-start"}`}>
              {!isUser && <BotAvatar />}
              <div
                className={`max-w-[80%] animate-in slide-in-from-bottom-2 px-3.5 py-2.5 text-sm shadow-sm duration-300 ${
                  isUser
                    ? "rounded-2xl rounded-br-md bg-leaf text-bg"
                    : "rounded-2xl rounded-bl-md bg-surface text-ink ring-1 ring-line"
                }`}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
                {message.buttons && message.buttons.length > 0 && (
                  <div className="mt-2.5 space-y-1.5">
                    {message.buttons.map((button, idx) => (
                      <button
                        key={idx}
                        onClick={() => runAction(button.action, button.text)}
                        className="flex w-full items-center gap-1.5 rounded-lg border border-leaf/30 bg-leaf/5 px-3 py-1.5 text-left text-xs font-medium text-leaf transition-colors hover:bg-leaf/15"
                      >
                        {buttonIcon(button.icon)}
                        {button.text}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )
        })}

        {typing && (
          <div className="flex items-end gap-2 justify-start">
            <BotAvatar />
            <div className="flex space-x-1 rounded-2xl rounded-bl-md bg-surface px-3.5 py-3 shadow-sm ring-1 ring-line">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-leaf" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-leaf" style={{ animationDelay: "0.1s" }} />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-leaf" style={{ animationDelay: "0.2s" }} />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-line bg-surface p-3">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSend()
          }}
          className="flex items-center gap-2"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.placeholder}
            className="flex-1 rounded-full border-line bg-cream text-sm focus-visible:ring-leaf/40"
          />
          <Button
            type="submit"
            size="icon"
            disabled={!input.trim()}
            className="h-9 w-9 flex-shrink-0 rounded-full bg-leaf shadow-sm transition-transform hover:scale-105 hover:bg-leaf/90"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  )
}
