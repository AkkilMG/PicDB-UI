"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, UsersRound } from "lucide-react";
import type { HomeText } from "@/config/text/home.text";
import { cn } from "@/lib/utils";
import { createArt } from "@/components/home/home-utils";

type DemoFile = { id: string; name: string; url: string; link: string; sent: boolean };
type ChatMessage = { id: string; kind: "photo" | "text"; url?: string; link?: string; text?: string };

const SAMPLE_NAMES = ["sunrise.jpg", "ocean.jpg", "forest.jpg"];

export default function TrySection({ text }: { text: HomeText }) {
  const [files, setFiles] = useState<DemoFile[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [typing, setTyping] = useState(false);
  const [over, setOver] = useState(false);
  const folderRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropPoint = useRef<{ x: number; y: number } | null>(null);
  const objectUrls = useRef<string[]>([]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const pendingTimers = timers.current;
    const pendingUrls = objectUrls.current;
    return () => {
      pendingTimers.forEach((timer) => clearTimeout(timer));
      pendingUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const flyToFolder = (url: string, fromX: number, fromY: number) => {
    const folder = folderRef.current;
    if (!folder) return;
    const rect = folder.getBoundingClientRect();
    const img = document.createElement("img");
    img.src = url;
    Object.assign(img.style, {
      position: "fixed",
      zIndex: "90",
      width: "78px",
      height: "78px",
      objectFit: "cover",
      borderRadius: "14px",
      left: `${fromX - 39}px`,
      top: `${fromY - 39}px`,
      pointerEvents: "none",
      boxShadow: "0 10px 30px rgba(0,0,0,.25)",
    });
    document.body.appendChild(img);
    const dx = rect.left + rect.width / 2 - fromX;
    const dy = rect.top + rect.height / 2 - fromY;
    const animation = img.animate(
      [
        { transform: "none", opacity: 1 },
        {
          transform: `translate(${dx * 0.4}px, ${dy * 0.4 - 50}px) rotate(-8deg) scale(1.1)`,
          opacity: 1,
          offset: 0.45,
        },
        { transform: `translate(${dx}px, ${dy}px) scale(.2) rotate(10deg)`, opacity: 0 },
      ],
      { duration: 850, easing: "cubic-bezier(.6,0,.3,1)", fill: "both" }
    );
    animation.onfinish = () => img.remove();
  };

  const sendToChat = (url: string, link: string) => {
    const message: ChatMessage = { id: `photo-${Date.now()}-${Math.random()}`, kind: "photo", url, link };
    setMessages((current) => [...current, message]);
    setTyping(true);

    const typingTimer = setTimeout(() => setTyping(false), 500);
    const replyTimer = setTimeout(() => {
      const reply = text.try.replies[Math.floor(Math.random() * text.try.replies.length)];
      setMessages((current) => [
        ...current,
        { id: `reply-${Date.now()}-${Math.random()}`, kind: "text", text: reply },
      ]);
    }, 1900);
    timers.current.push(typingTimer, replyTimer);
  };

  const addFiles = (incoming: { name: string; url: string; revoke?: boolean }[]) => {
    const origin = dropPoint.current ?? {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };
    incoming.slice(0, 5).forEach((item, index) => {
      const id = Math.random().toString(36).slice(2, 8);
      const link = `pikdb.com/i/${id}`;
      const timer = setTimeout(() => {
        flyToFolder(item.url, origin.x, origin.y);
        setFiles((current) => [
          { id, name: item.name, url: item.url, link, sent: false },
          ...current,
        ]);
        if (index === 0) sendToChat(item.url, link);
      }, index * 170);
      timers.current.push(timer);
    });
  };

  const handleInput = (list: FileList | null) => {
    if (!list) return;
    const items = Array.from(list)
      .filter((file) => file.type.startsWith("image/"))
      .slice(0, 5)
      .map((file) => {
        const url = URL.createObjectURL(file);
        objectUrls.current.push(url);
        return { name: file.name, url, revoke: true };
      });
    if (items.length) addFiles(items);
  };

  const useSamples = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    dropPoint.current = { x: rect.left + rect.width / 2, y: rect.top };
    addFiles(
      SAMPLE_NAMES.map((name, index) => ({ name, url: createArt(index, 420) }))
    );
  };

  const sendFile = (file: DemoFile) => {
    setFiles((current) => current.map((item) => (item.id === file.id ? { ...item, sent: true } : item)));
    sendToChat(file.url, file.link);
  };

  return (
    <section id="try" className="mx-auto max-w-5xl scroll-mt-24 px-5 py-24 sm:py-28">
      <div className="pk-reveal in mx-auto max-w-2xl text-center">
        <p className="pk-hand text-3xl text-sky">{text.try.eyebrow}</p>
        <h2 className="font-display text-4xl font-extrabold leading-[1.02] text-ink sm:text-6xl">
          {text.try.title[0]}
          <span className="pk-gt">{text.try.title[1]}</span>
        </h2>
        <p className="mt-3 text-mut">{text.try.description}</p>
      </div>

      <div className="mt-12 grid items-start gap-6 md:grid-cols-2">
        <div
          ref={stageRef}
          className={cn("pk-stage rounded-[2rem] p-5 text-center pk-card", over && "over")}
          onDragEnter={(event) => {
            event.preventDefault();
            setOver(true);
          }}
          onDragOver={(event) => {
            event.preventDefault();
            setOver(true);
          }}
          onDragLeave={(event) => {
            event.preventDefault();
            setOver(false);
          }}
          onDrop={(event) => {
            event.preventDefault();
            setOver(false);
            dropPoint.current = { x: event.clientX, y: event.clientY };
            handleInput(event.dataTransfer.files);
          }}
        >
          <button
            type="button"
            className="pk-tile block w-full rounded-3xl border-2 border-dashed border-ink/20 bg-sun2/50 py-10 transition hover:border-sun"
            onClick={() => inputRef.current?.click()}
          >
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(event) => {
                handleInput(event.target.files);
                event.target.value = "";
              }}
            />
            <div ref={folderRef} className="relative mx-auto h-28 w-28">
              <Image
                src="/assets/logo/pikdb-glyph-128.png"
                alt=""
                width={112}
                height={112}
                className="pk-bob h-full w-full object-contain"
              />
              <span
                className={cn(
                  "absolute right-0 top-0 grid h-8 w-8 place-items-center rounded-full bg-[#172033] text-sm font-bold text-[#FFF8E1] transition-transform",
                  files.length > 0 ? "scale-100" : "scale-0"
                )}
              >
                {files.length}
              </span>
            </div>
            <p className="mt-3 font-display text-2xl font-bold text-ink">{text.try.dropTitle}</p>
            <p className="mt-1 text-sm text-mut">{text.try.dropSub}</p>
          </button>

          <button
            type="button"
            onClick={useSamples}
            className="pk-btn pk-cta mx-auto mt-4 flex items-center gap-2 rounded-full px-6 py-3 text-sm"
          >
            <Sparkles className="h-4 w-4" />
            {text.try.sampleCta}
          </button>

          <div className="mt-4 space-y-2 text-left">
            {files.map((file) => (
              <div
                key={file.id}
                className="pk-msg flex items-center gap-3 rounded-2xl bg-sun2/60 p-2.5"
              >
                <img src={file.url} alt="" className="h-11 w-11 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">{file.name}</p>
                  <p className="truncate font-mono text-xs text-mut">{file.link}</p>
                </div>
                <button
                  type="button"
                  onClick={() => sendFile(file)}
                  className="pk-btn pk-cta rounded-lg px-3 py-1.5 text-xs"
                >
                  {file.sent ? text.try.sent : text.try.send}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="pk-card flex min-h-[320px] flex-col rounded-[2rem] p-5">
          <div className="flex items-center gap-3 border-b border-ink/10 pb-4">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-sky2">
              <UsersRound className="h-5 w-5 text-ink/70" />
            </span>
            <div className="leading-tight text-ink">
              <b>{text.try.chatName}</b>
              <p className="flex items-center gap-1.5 text-xs text-emerald-500">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
                {text.try.chatOnline}
              </p>
            </div>
          </div>

          <div className="flex-1 space-y-3 py-4 text-sm" aria-live="polite">
            {messages.length === 0 && (
              <p className="mt-16 text-center text-mut">{text.try.emptyChat}</p>
            )}
            {messages.map((message) =>
              message.kind === "photo" ? (
                <div
                  key={message.id}
                  className="pk-msg ml-auto w-52 rounded-2xl rounded-br-sm bg-sun p-2 text-[#172033]"
                >
                  <img
                    src={message.url}
                    alt=""
                    className="aspect-video w-full rounded-xl object-cover"
                  />
                  <p className="mt-1.5 px-1 font-mono text-[11px]">{message.link}</p>
                </div>
              ) : (
                <p
                  key={message.id}
                  className="pk-msg w-fit rounded-2xl rounded-bl-sm bg-ink/5 px-4 py-2 text-ink"
                >
                  {message.text}
                </p>
              )
            )}
            {typing && (
              <p className="pk-msg pk-typing w-fit rounded-2xl bg-ink/5 px-4 py-2">
                <i />
                <i />
                <i />
              </p>
            )}
          </div>

          <Link href="/upload" className="pk-btn pk-cta rounded-full py-3 text-center text-sm">
            {text.try.realCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
