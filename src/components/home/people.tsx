"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { HomeText } from "@/config/text/home.text";
import { cn } from "@/lib/utils";
import { Art, Reveal, PERSONA_ICON } from "@/components/home/home-utils";

export default function PeopleSection({ text }: { text: HomeText }) {
  const [active, setActive] = useState(0);
  const persona = text.people.personas[active] ?? text.people.personas[0];
  const cta = text.people.cta.replace("{persona}", persona.label.toLowerCase());

  return (
    <section id="people" className="scroll-mt-24 bg-sun2/60 px-5 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="pk-hand text-3xl text-sky">{text.people.eyebrow}</p>
          <h2 className="font-display text-4xl font-extrabold leading-[1.02] text-ink sm:text-6xl">
            {text.people.title[0]}
            <span className="pk-gt">{text.people.title[1]}</span>
          </h2>
        </Reveal>

        <Reveal className="mt-12 grid gap-6 lg:grid-cols-[300px_1fr]">
          <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col" role="tablist" aria-label={text.people.eyebrow}>
            {text.people.personas.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={index === active}
                onClick={() => setActive(index)}
                className={cn(
                  "pk-persona pk-btn pk-card flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-left font-medium text-ink transition",
                  index === active && "on"
                )}
              >
                <span className="grid h-7 w-7 place-items-center text-ink/70" aria-hidden>
                  {(() => {
                    const Icon = PERSONA_ICON[item.id];
                    return Icon ? <Icon className="h-4 w-4" /> : null;
                  })()}
                </span>
                {item.label}
              </button>
            ))}
          </div>

          <div className="pk-card grid min-h-[340px] items-center gap-8 rounded-[2rem] p-8 md:grid-cols-[1fr_auto] md:p-10">
            <div key={persona.id} className="pk-msg">
              <p className="pk-hand text-3xl text-sky flex items-center gap-2">
                {(() => {
                  const Icon = PERSONA_ICON[persona.id];
                  return Icon ? <Icon className="h-6 w-6" /> : null;
                })()}
                {persona.label}
              </p>
              <p className="mt-2 font-display text-2xl font-extrabold leading-snug text-ink sm:text-4xl">
                “{persona.quote}”
              </p>
              <p className="mt-4 text-sm text-mut">
                <b className="text-ink">
                  {persona.name}, {persona.age}
                </b>{" "}
                · {persona.location}
              </p>
              <p className="mt-1 inline-flex rounded-full bg-sun/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/70">
                {text.love.example}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {persona.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-sun2 px-3 py-1.5 text-xs font-medium text-ink"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                href="/upload"
                className="pk-btn pk-cta mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm"
              >
                {cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div key={`${persona.id}-art`} className="mx-auto grid w-44 grid-cols-2 gap-2">
              {[0, 1, 2, 3].map((n) => (
                <Art
                  key={n}
                  index={active + n}
                  size={220}
                  className={cn(
                    "aspect-square rounded-2xl object-cover",
                    n % 3 === 0 && "col-span-2 aspect-[2/1]"
                  )}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
