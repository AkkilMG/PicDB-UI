import Link from "next/link";
import { Heart } from "lucide-react";
import type { HomeText } from "@/config/text/home.text";
import type { HomeTestimonial } from "@/lib/testimonials";
import { Reveal, Stars } from "@/components/home/home-utils";
import { cn } from "@/lib/utils";

export default function LoveSection({
  text,
  testimonials,
}: {
  text: HomeText;
  testimonials: HomeTestimonial[];
}) {
  const items = testimonials.length ? testimonials : [];
  const loop = [...items, ...items];

  return (
    <section className="pb-24 sm:pb-28">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-5">
        <Reveal>
          <h2 className="font-display text-4xl font-extrabold text-ink sm:text-5xl">
            {text.love.title[0]}
            <span className="pk-gt">{text.love.title[1]}</span>
          </h2>
        </Reveal>
        <Link
          href="/testimonials"
          className="pk-btn pk-card flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-ink"
        >
          <Heart className="h-4 w-4 text-red" />
          {text.love.cta}
        </Link>
      </div>

      {items.length > 0 && (
        <div className="pk-marquee-wrap mt-8 overflow-hidden">
          <div className="pk-marquee flex gap-4 px-2">
            {loop.map((testimonial, index) => {
              const highlight = index % 4 === 1;
              return (
                <figure
                  key={`${testimonial.id}-${index}`}
                  className={cn(
                    "pk-card w-80 shrink-0 rounded-3xl p-6",
                    highlight && "!bg-sun !text-[#172033]"
                  )}
                >
                  <Stars value={testimonial.rating} tone={highlight ? "ink" : "amber"} />
                  <blockquote
                    className={cn(
                      "mt-2 leading-relaxed",
                      highlight ? "text-[#172033]" : "text-ink"
                    )}
                  >
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption
                    className={cn("mt-4 text-sm", highlight ? "text-[#172033]" : "text-ink")}
                  >
                    <b>{testimonial.name}</b>
                    <span className={highlight ? "opacity-70" : "text-mut"}>
                      {" "}
                      · {testimonial.location}
                      {testimonial.company ? ` · ${testimonial.company}` : ""}
                    </span>
                  </figcaption>
                  {/* {testimonial.illustrative && (
                    <span
                      className={cn(
                        "mt-3 inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em]",
                        highlight ? "bg-[#172033]/10 text-[#172033]/70" : "bg-ink/10 text-ink/70"
                      )}
                    >
                      {text.love.example}
                    </span>
                  )} */}
                </figure>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
