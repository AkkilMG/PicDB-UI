"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Send, X } from "lucide-react";
import type { HomeText } from "@/config/text/home.text";
import { useLanguage } from "@/contexts/language-context";
import { useSettings } from "@/contexts/settings-context";
import { cn } from "@/lib/utils";

type Action = { label: string; href: string };
type BotReply = { text: string; actions?: Action[]; chips?: string[] };
type Message = { id: string; role: "user" | "bot"; text: string; actions?: Action[] };

const TEXT_SIZE_NEXT = { normal: "large", large: "xlarge", xlarge: "normal" } as const;

const TOPIC_KEYWORDS: Record<number, string[]> = {
  0: ["free", "cost", "price", "pay", "paid", "plan", "gratis", "precio", "coste", "pago", "бесплат", "цена", "оплат", "मुफ़्त", "कीमत", "भुगतान"],
  1: ["upload", "drop", "add", "save", "subir", "sube", "cargar", "загруз", "добав", "अपलोड", "डाल"],
  2: ["secure", "safe", "encrypt", "privacy", "private", "seguro", "cifrad", "privacidad", "безопас", "шифр", "приват", "सुरक्षित", "एन्क्रिप्ट", "गोपनीय"],
  3: ["android", "app", "phone", "mobile", "aplicación", "aplicacion", "прилож", "телефон", "ऐप", "फोन"],
};

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function MessageText({ text }: { text: string }) {
  const parts = text.split("**");
  return (
    <span className="whitespace-pre-wrap">
      {parts.map((part, index) =>
        index % 2 === 1 ? <b key={index}>{part}</b> : <span key={index}>{part}</span>
      )}
    </span>
  );
}

export default function EthereaChat({ text }: { text: HomeText["chat"] }) {
  const { lang } = useLanguage();
  const { preferences, updatePreferences } = useSettings();
  const [open, setOpen] = useState(false);
  const [openedOnce, setOpenedOnce] = useState(false);
  const [nudge, setNudge] = useState(false);
  const [busy, setBusy] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const chipLabels = useMemo(() => text.chips.map((chip) => chip.label), [text.chips]);
  const [quickChips, setQuickChips] = useState<string[]>(chipLabels);
  const previousLang = useRef(lang);

  useEffect(() => {
    if (previousLang.current === lang) return;
    previousLang.current = lang;
    setInput("");
    setQuickChips(chipLabels);
    if (openedOnce) {
      setMessages([
        {
          id: `welcome-${lang}`,
          role: "bot",
          text: `${text.greeting} ${text.intro}`,
        },
      ]);
    }
  }, [lang, chipLabels, openedOnce, text.greeting, text.intro]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!openedOnce) setNudge(true);
    }, 14000);
    return () => clearTimeout(timer);
  }, [openedOnce]);

  useEffect(() => {
    if (scrollerRef.current) scrollerRef.current.scrollTop = scrollerRef.current.scrollHeight;
  }, [messages, typing]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const pushBot = (reply: BotReply) => {
    setMessages((current) => [
      ...current,
      {
        id: `bot-${Date.now()}-${Math.random()}`,
        role: "bot",
        text: reply.text,
        actions: reply.actions,
      },
    ]);
    if (reply.chips?.length) setQuickChips(reply.chips);
  };

  const buildReply = (raw: string): BotReply => {
    const normalized = normalize(raw);
    const tokens = normalized.split(" ").filter(Boolean);
    const tokenSet = new Set(tokens);

    if (/^(hi|hello|hey|hola|привет|नमस्ते|namaste|yo)\b/.test(normalized) && tokens.length < 4) {
      return { text: text.greetingReply, chips: chipLabels };
    }

    if (/(thanks|thank you|thx|de nada|gracias|спасибо|धन्यवाद)/.test(normalized)) {
      return { text: text.thanks, actions: [{ label: text.open, href: "/upload" }] };
    }

    if (/(who are you|your name|etherea|bot|human|quién eres|quien eres|кто ты|तुम कौन)/.test(normalized)) {
      return { text: `${text.greeting} ${text.intro}` };
    }

    if (/(theme|dark mode|light mode|night mode|тёмн|темн|тема|modo oscuro|tema|डार्क|लाइट|थीम)/.test(normalized)) {
      const isDark =
        document.documentElement.dataset.theme === "dark" ||
        document.documentElement.classList.contains("dark");
      void updatePreferences({ theme: isDark ? "light" : "dark" });
      return { text: text.themeChanged };
    }

    if (/(text size|bigger text|larger text|font size|tamaño|texto grande|шрифт|размер текста|टेक्स्ट|फ़ॉन्ट|साइज़)/.test(normalized)) {
      const next = TEXT_SIZE_NEXT[preferences.textSize] ?? "normal";
      void updatePreferences({ textSize: next });
      return { text: text.textSizeChanged };
    }

    if (/(can.?t|cannot|not work|fail|error|stuck|broken|problem|issue|no funciona|falla|atasco|не работает|ошибк|не получается|समस्या|गड़बड़|काम नहीं)/.test(normalized)) {
      return {
        text: text.trouble,
        actions: [{ label: text.email, href: "mailto:contact@arkynox.com" }],
        chips: chipLabels.slice(0, 3),
      };
    }

    const scored = text.chips.map((chip, index) => {
      const haystack = normalize(`${chip.label} ${chip.answer}`);
      const haystackTokens = new Set(haystack.split(" "));
      let score = 0;
      tokenSet.forEach((token) => {
        if (token.length > 2 && haystackTokens.has(token)) score += 2;
      });
      (TOPIC_KEYWORDS[index] ?? []).forEach((keyword) => {
        if (normalized.includes(keyword)) score += 3;
      });
      return { chip, score };
    });

    const best = scored.sort((a, b) => b.score - a.score)[0];
    if (best && best.score >= 3) {
      const actions: Action[] = best.chip.href
        ? [
            {
              label: best.chip.href.startsWith("mailto:") ? text.email : text.open,
              href: best.chip.href,
            },
          ]
        : [];
      return {
        text: best.chip.answer,
        actions,
        chips: chipLabels.filter((label) => label !== best.chip.label).slice(0, 3),
      };
    }

    return { text: text.fallback, chips: chipLabels.slice(0, 3) };
  };

  const send = (raw: string) => {
    const value = raw.trim();
    if (!value || busy) return;
    setBusy(true);
    setInput("");
    setMessages((current) => [
      ...current,
      { id: `user-${Date.now()}-${Math.random()}`, role: "user", text: value },
    ]);
    setQuickChips([]);
    setTyping(true);
    const reply = buildReply(value);
    timerRef.current = setTimeout(() => {
      setTyping(false);
      pushBot(reply);
      setBusy(false);
    }, 550);
  };

  const openChat = () => {
    setOpen((current) => !current);
    setNudge(false);
    if (!openedOnce) {
      setOpenedOnce(true);
      setMessages([
        {
          id: "welcome",
          role: "bot",
          text: `${text.greeting} ${text.intro}`,
        },
      ]);
      setQuickChips(chipLabels);
    }
    setTimeout(() => inputRef.current?.focus(), 300);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="fixed bottom-4 right-4 z-[60]">
      {nudge && !open && (
        <div className="pk-msg absolute bottom-[4.8rem] right-0 w-56 rounded-2xl rounded-br-none border border-ink/10 bg-sf p-4 text-sm shadow-xl">
          <b className="text-ink">{text.greeting}</b>
          <br />
          <span className="text-mut">{text.intro}</span>
        </div>
      )}

      <section
        id="chat"
        aria-label={text.title}
        className={cn(
          "pk-chat absolute bottom-[4.8rem] right-0 flex h-[min(540px,calc(100vh-8rem))] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-3xl border border-ink/10 bg-sf shadow-2xl",
          !open && "closed"
        )}
      >
        <div className="flex items-center gap-3 bg-sun px-4 py-3 text-[#172033]">
          <Image
            src="/assets/icons/Etherea.webp"
            alt=""
            width={36}
            height={36}
            className="pk-pixelated pk-bob h-9 w-9"
          />
          <div className="leading-tight">
            <b className="font-display text-lg font-extrabold">{text.title}</b>
            <p className="text-xs opacity-70">{text.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={text.close}
            className="ml-auto rounded-full p-1 transition hover:bg-black/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div
          ref={scrollerRef}
          className="flex-1 space-y-3 overflow-y-auto p-4 text-sm"
          aria-live="polite"
          lang={lang}
        >
          {messages.map((message) =>
            message.role === "user" ? (
              <div key={message.id} className="pk-msg flex justify-end">
                <p className="max-w-[85%] rounded-2xl rounded-br-md bg-sun px-4 py-2.5 font-medium text-[#172033]">
                  <MessageText text={message.text} />
                </p>
              </div>
            ) : (
              <div key={message.id} className="pk-msg flex gap-2">
                <Image
                  src="/assets/icons/Etherea.webp"
                  alt=""
                  width={24}
                  height={24}
                  className="pk-pixelated mt-1 h-6 w-6 shrink-0"
                />
                <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-ink/5 px-4 py-2.5 leading-relaxed text-ink">
                  <MessageText text={message.text} />
                  {message.actions && message.actions.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {message.actions.map((action) => (
                        <a
                          key={action.href}
                          href={action.href}
                          className="pk-btn pk-cta rounded-lg px-3 py-2 text-xs font-semibold"
                          target={action.href.startsWith("mailto:") ? undefined : undefined}
                        >
                          {action.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )
          )}
          {typing && (
            <div className="pk-msg flex gap-2">
              <Image
                src="/assets/icons/Etherea.webp"
                alt=""
                width={24}
                height={24}
                className="pk-pixelated mt-1 h-6 w-6 shrink-0"
              />
              <p className="pk-typing w-fit rounded-2xl bg-ink/5 px-4 py-3">
                <i />
                <i />
                <i />
              </p>
            </div>
          )}
        </div>

        {quickChips.length > 0 && (
          <div className="flex flex-wrap gap-2 px-3 pb-2">
            {quickChips.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => send(chip)}
                className="pk-btn rounded-full border border-ink/10 bg-sf px-3 py-1.5 text-xs font-medium text-ink transition hover:bg-sun/40"
              >
                {chip}
              </button>
            ))}
          </div>
        )}

        <form
          className="flex gap-2 border-t border-ink/10 p-3"
          onSubmit={(event) => {
            event.preventDefault();
            send(input);
          }}
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            autoComplete="off"
            aria-label={text.placeholder}
            placeholder={text.placeholder}
            className="min-w-0 flex-1 rounded-xl bg-ink/5 px-4 py-3 text-sm text-ink outline-none placeholder:text-mut focus:ring-2 focus:ring-sky"
          />
          <button
            type="submit"
            aria-label={text.send}
            disabled={busy}
            className="pk-btn pk-cta grid w-11 place-items-center rounded-xl disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </section>

      <button
        type="button"
        onClick={openChat}
        aria-label={open ? text.close : text.title}
        className="pk-btn pk-cta ml-auto flex h-16 w-16 items-center justify-center rounded-full"
      >
        <Image
          src="/assets/icons/Etherea.webp"
          alt=""
          width={40}
          height={40}
          className="pk-pixelated pk-bob h-10 w-10"
        />
      </button>
    </div>
  );
}
