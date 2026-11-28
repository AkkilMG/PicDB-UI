"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  Ban,
  ImageUp,
  Lock,
  MousePointerClick,
  TriangleAlert,
  UserX,
} from "lucide-react";
import type { HomeText } from "@/config/text/home.text";
import { cn } from "@/lib/utils";
import { Art } from "@/components/home/home-utils";

const TRUST_ICONS = [BadgeCheck, UserX, Lock, Ban];

export default function Hero({ text }: { text: HomeText }) {
  const personas = text.hero.personas;
  const [active, setActive] = useState(0);
  const [typed, setTyped] = useState("");
  const [phase, setPhase] = useState<"typing" | "holding" | "deleting">("typing");
  const [rescued, setRescued] = useState(false);
  const [moving, setMoving] = useState(false);
  const [used, setUsed] = useState(15.1);
  const [count, setCount] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timers.current.forEach((timer) => clearTimeout(timer));
    timers.current = [];
  };

  const rescue = () => {
    if (rescued || moving) return;
    setMoving(true);
    for (let i = 0; i < 9; i += 1) {
      const timer = setTimeout(() => setCount(i + 1), i * 110);
      timers.current.push(timer);
    }
    const start = 15.1;
    const end = 5.2;
    const started = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / 2200);
      const eased = 1 - Math.pow(1 - progress, 3);
      setUsed(start + (end - start) * eased);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    const done = setTimeout(() => {
      setMoving(false);
      setRescued(true);
    }, 2300);
    timers.current.push(done);
  };

  const replay = () => {
    clearTimers();
    setRescued(false);
    setMoving(false);
    setUsed(15.1);
    setCount(0);
    const timer = setTimeout(rescue, 260);
    timers.current.push(timer);
  };

  useEffect(() => {
    const auto = setTimeout(() => {
      if (!moving && !rescued) rescue();
    }, 3200);
    return () => {
      clearTimeout(auto);
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // "I'm a __" — type the persona label, hold while its subline shows,
  // pause ~5s, erase, then advance to the next persona.
  const introBase = text.hero.intro.replace(/[….:：\s]+$/u, "");
  const current = personas[active]?.label ?? "";

  // restart the cycle cleanly when the language (and thus labels) changes
  useEffect(() => {
    setActive(0);
    setTyped("");
    setPhase("typing");
  }, [text.hero.intro]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (phase === "typing") {
      if (typed.length < current.length) {
        timer = setTimeout(() => setTyped(current.slice(0, typed.length + 1)), 70);
      } else {
        timer = setTimeout(() => setPhase("holding"), 450);
      }
    } else if (phase === "holding") {
      // subline is shown; hold an extra 5s before changing personas
      timer = setTimeout(() => setPhase("deleting"), 5000);
    } else {
      if (typed.length > 0) {
        timer = setTimeout(() => setTyped(current.slice(0, typed.length - 1)), 32);
      } else {
        setActive((index) => (index + 1) % Math.max(1, personas.length));
        setPhase("typing");
      }
    }
    return () => clearTimeout(timer);
  }, [typed, phase, current, personas.length]);

  const words = [text.hero.headline[0], text.hero.headline[1], text.hero.headline[2]];

  return (
    <section className="pk-mesh relative overflow-hidden px-5 pb-24 pt-8">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p
            className="pk-hand mb-3 flex min-h-[2rem] flex-wrap items-baseline text-3xl text-mut"
            aria-label={`${introBase} ${current}`}
          >
            <span aria-hidden>{introBase}&nbsp;</span>
            <span aria-hidden className="font-semibold text-ink">
              {typed}
            </span>
            <span aria-hidden className="pk-caret" />
          </p>

          <h1
            key={words.join("|")}
            className="font-display text-5xl font-extrabold leading-[1] tracking-tight text-ink sm:text-6xl xl:text-[4.5rem]"
          >
            <span className="pk-word" style={{ animationDelay: "0ms" }}>
              {words[0]}
            </span>{" "}
            <span className="pk-word pk-gt" style={{ animationDelay: "70ms" }}>
              {words[1]}
            </span>{" "}
            <span className="pk-word" style={{ animationDelay: "140ms" }}>
              {words[2]}
            </span>
          </h1>

          <p
            key={active}
            className="mt-5 min-h-[3.5rem] max-w-xl text-lg text-mut"
            style={{ animation: "fadeIn .45s ease" }}
          >
            {personas[active]?.subline}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/upload"
              className="pk-btn pk-cta pk-pulse flex items-center gap-2 rounded-full px-8 py-4 text-lg"
            >
              <ImageUp className="h-5 w-5" />
              <span>{text.hero.primaryCta}</span>
            </Link>
            <a
              href="#try"
              className="pk-btn pk-card flex items-center gap-2 rounded-full px-8 py-4 font-medium text-ink"
            >
              <MousePointerClick className="h-5 w-5" />
              <span>{text.hero.secondaryCta}</span>
            </a>
          </div>

          <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-2 text-sm font-medium text-mut sm:flex sm:flex-wrap">
            {text.hero.trust.map((item, index) => {
              const Icon = TRUST_ICONS[index % TRUST_ICONS.length];
              return (
                <li key={item} className="flex items-center gap-1.5">
                  <Icon className="h-4 w-4 text-sky" />
                  {item}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative flex justify-center">
          <div className="absolute -left-1 top-10 z-10 hidden -rotate-3 items-center gap-3 rounded-2xl border border-ink/10 bg-sf p-3 pr-4 shadow-lg sm:flex pk-bob">
            <Image
              src="/assets/icons/Etherea.webp"
              alt=""
              width={36}
              height={36}
              className="pk-pixelated h-9 w-9"
            />
            <div className="text-xs leading-tight text-ink">
              <b>{text.hero.phone.floatingName}</b>
              <br />
              <span className="text-mut">{text.hero.phone.floatingLine}</span>
            </div>
          </div>

          <div className="relative w-[290px] rotate-2 rounded-[2.8rem] bg-[#172033] p-2.5 shadow-[0_40px_80px_-20px_rgba(23,32,51,.5)]">
            <div className="relative flex h-[560px] flex-col overflow-hidden rounded-[2.2rem] bg-sf">
              <div className="mx-auto mt-2 h-5 w-20 rounded-full bg-[#172033]" />

              <div
                className={cn(
                  "mx-3 mt-4 rounded-2xl border p-3 transition-all duration-700",
                  rescued ? "border-sky/50 bg-sky2" : "border-red/40 bg-red/15"
                )}
              >
                <p
                  className={cn(
                    "flex items-center gap-1.5 text-xs font-semibold",
                    rescued ? "text-emerald-600" : "text-red"
                  )}
                >
                  {rescued ? "✓" : <TriangleAlert className="h-3.5 w-3.5" />}
                  {rescued ? text.hero.phone.storageFreed : text.hero.phone.storageTitle}
                </p>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-ink/10">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-300",
                      rescued ? "bg-sky" : "bg-red"
                    )}
                    style={{ width: `${(used / 15.4) * 100}%` }}
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-mut">
                  {text.hero.phone.storageUsed.replace("15.1", used.toFixed(1)).replace("15,1", used.toFixed(1).replace(".", ","))}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-1.5 p-3">
                {Array.from({ length: 9 }).map((_, index) => (
                  <div
                    key={index}
                    className="transition-opacity duration-500"
                    style={{ opacity: index < count ? 0 : 1 }}
                  >
                    <Art
                      index={index}
                      size={120}
                      className="aspect-square w-full rounded-lg object-cover"
                    />
                  </div>
                ))}
              </div>

              <div className="relative mt-auto p-4 text-center">
                <div className="relative mx-auto h-20 w-20">
                  <Image
                    src="/assets/logo/pikdb-glyph-128.png"
                    alt=""
                    width={80}
                    height={80}
                    className="h-full w-full object-contain"
                  />
                  <span
                    className={cn(
                      "absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-[#172033] text-xs font-bold text-[#FFF8E1] transition-transform",
                      count > 0 ? "scale-100" : "scale-0"
                    )}
                  >
                    {count}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={rescued ? replay : rescue}
                  disabled={moving}
                  className={cn(
                    "pk-btn pk-cta mt-3 w-full rounded-2xl py-3 text-sm",
                    !rescued && !moving && "pk-pulse"
                  )}
                >
                  {rescued
                    ? text.hero.phone.replayCta
                    : moving
                      ? text.hero.phone.movingCta
                      : text.hero.phone.moveCta}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
