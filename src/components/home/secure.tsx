"use client";

import { useState } from "react";
import Image from "next/image";
import { Lock, MoveHorizontal } from "lucide-react";
import type { HomeText } from "@/config/text/home.text";
import { Art, Reveal } from "@/components/home/home-utils";

export default function SecureSection({ text }: { text: HomeText }) {
  const [value, setValue] = useState(50);

  return (
    <section id="secure" className="mx-auto max-w-5xl scroll-mt-24 px-5 py-24 sm:py-28">
      <Reveal className="text-center">
        <Image
          src="/assets/icons/Etherea.webp"
          alt={text.secure.ethereaAlt}
          width={80}
          height={80}
          className="pk-pixelated pk-bob mx-auto h-20 w-20"
        />
        <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.02] text-ink sm:text-6xl">
          {text.secure.heading}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-mut">{text.secure.body}</p>
      </Reveal>

      <Reveal className="mt-10">
        <div
          className="relative aspect-[16/9] select-none overflow-hidden rounded-[2rem] border border-ink/10 bg-sf"
          style={{ "--p": `${value}%` } as React.CSSProperties}
        >
          <Art index={3} size={1200} className="absolute inset-0 h-full w-full object-cover pk-encrypted" />
          <div className="absolute inset-0 grid place-items-center">
            <span className="flex items-center gap-2 rounded-2xl bg-[#172033]/70 px-5 py-3 text-sm text-[#FFF8E1]">
              <Lock className="h-4 w-4" />
              {text.secure.encrypted}
            </span>
          </div>

          <div
            className="absolute inset-0"
            style={{ clipPath: "inset(0 calc(100% - var(--p)) 0 0)" }}
          >
            <Art index={3} size={1200} className="h-full w-full object-cover" />
          </div>

          <div
            className="absolute bottom-0 top-0 w-1 bg-surface shadow"
            style={{ left: "var(--p)" }}
          >
            <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-surface text-ink shadow-lg">
              <MoveHorizontal className="h-5 w-5" />
            </span>
          </div>

          <span className="absolute left-4 top-4 rounded-full bg-sun px-3 py-1 text-xs font-semibold text-[#172033]">
            {text.secure.you}
          </span>
          <span className="absolute right-4 top-4 rounded-full bg-[#172033] px-3 py-1 text-xs font-semibold text-[#FFF8E1]">
            {text.secure.stranger}
          </span>

          <input
            type="range"
            min={0}
            max={100}
            value={value}
            onChange={(event) => setValue(Number(event.target.value))}
            aria-label={text.secure.heading}
            className="pk-compare-input"
          />
        </div>
      </Reveal>
    </section>
  );
}
