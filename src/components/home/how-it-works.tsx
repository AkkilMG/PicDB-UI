"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Copy, LockKeyhole } from "lucide-react";
import type { HomeText } from "@/config/text/home.text";
import { cn } from "@/lib/utils";
import { Art } from "@/components/home/home-utils";

export default function HowItWorks({ text }: { text: HomeText }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      const value = span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 0;
      setProgress(value);
      setStep(Math.min(2, Math.floor(value * 3)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="how" ref={sectionRef} className="relative h-[300vh] scroll-mt-24 sm:h-[360vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pt-10 lg:grid-cols-2">
          <div className="space-y-7">
            <p className="pk-hand text-3xl text-sky">{text.how.eyebrow}</p>
            {text.how.steps.map((item, index) => (
              <div
                key={item.title}
                className={cn("pk-step", index === step && "on")}
              >
                <h3 className="font-display text-3xl font-extrabold text-ink sm:text-5xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-mut">{item.body}</p>
              </div>
            ))}
            <div className="h-1.5 w-52 overflow-hidden rounded bg-ink/10">
              <div
                className="h-full bg-gradient-to-r from-sun to-sky transition-[width] duration-200"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
          </div>

          <div className="relative h-[380px] overflow-hidden rounded-[2.5rem] border border-ink/10 bg-gradient-to-br from-sun2 to-sky2 sm:h-[500px]">
            <div className={cn("pk-stage-panel", step === 0 && "on")}>
              <Image
                src="/assets/images/phone.webp"
                alt={text.how.phoneAlt}
                width={240}
                height={420}
                className="h-[85%] w-auto object-contain drop-shadow-2xl"
              />
            </div>

            <div className={cn("pk-stage-panel", step === 1 && "on")}>
              <div className="relative h-56 w-56 overflow-hidden rounded-3xl">
                <Art index={1} size={420} className="h-full w-full object-cover pk-encrypted" />
                <span className="absolute inset-0 grid place-items-center">
                  <LockKeyhole className="h-14 w-14 text-white drop-shadow" />
                </span>
              </div>
              <p className="font-display text-xl font-bold text-ink">{text.how.sealedTitle}</p>
            </div>

            <div className={cn("pk-stage-panel", step === 2 && "on")}>
              <Art index={2} size={360} className="h-44 w-44 rounded-3xl object-cover shadow-xl" />
              <div className="pk-card flex items-center gap-2 rounded-2xl px-5 py-3 font-mono text-sm text-ink">
                {text.how.linkLabel}
                <Copy className="h-4 w-4 text-sky" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
