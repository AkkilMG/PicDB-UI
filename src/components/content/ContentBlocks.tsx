import React from "react";
import Link from "next/link";
import {
  HelpCircle,
  Lightbulb,
  Info,
  AlertTriangle,
  KeyRound,
  Wrench,
  ArrowRight,
  Quote,
  BookMarked,
  ExternalLink,
} from "lucide-react";
import type { Block } from "@/content/types";
import RichText from "@/components/content/RichText";
import AnnotatedScreenshot from "@/components/content/AnnotatedScreenshot";

/** Turns authored text into a stable, URL-safe anchor id. */
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

const calloutStyles: Record<
  string,
  { icon: React.ComponentType<{ className?: string }>; label: string; wrap: string; chip: string }
> = {
  why: {
    icon: HelpCircle,
    label: "Why this matters",
    wrap: "border-sky/30 bg-sky/5",
    chip: "bg-sky/15 text-sky2",
  },
  how: {
    icon: Wrench,
    label: "How it works",
    wrap: "border-leaf/30 bg-leaf-soft/40",
    chip: "bg-leaf-soft text-leaf",
  },
  tip: {
    icon: Lightbulb,
    label: "Tip",
    wrap: "border-amberAccent/40 bg-amberAccent/10",
    chip: "bg-amberAccent/20 text-ink",
  },
  note: {
    icon: Info,
    label: "Note",
    wrap: "border-line bg-cream",
    chip: "bg-surface text-ink-soft",
  },
  warning: {
    icon: AlertTriangle,
    label: "Important",
    wrap: "border-red/30 bg-red/5",
    chip: "bg-red/10 text-red",
  },
  key: {
    icon: KeyRound,
    label: "Key point",
    wrap: "border-leaf/30 bg-leaf-soft/40",
    chip: "bg-leaf-soft text-leaf",
  },
};

function Callout({ variant, title, text }: { variant: string; title?: string; text: string }) {
  const style = calloutStyles[variant] || calloutStyles.note;
  const Icon = style.icon;
  return (
    <div className={`my-6 rounded-2xl border p-5 ${style.wrap}`}>
      <div className="mb-2 flex items-center gap-2">
        <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${style.chip}`}>
          <Icon className="h-4 w-4" />
        </span>
        <span className="text-sm font-semibold text-ink">{title || style.label}</span>
      </div>
      <p className="text-[15px] leading-relaxed text-ink-soft">
        <RichText text={text} />
      </p>
    </div>
  );
}

function ButtonLink({
  label,
  href,
  variant = "primary",
}: {
  label: string;
  href: string;
  variant?: "primary" | "ghost" | "accent";
}) {
  const cls =
    variant === "accent" ? "app-btn-accent" : variant === "ghost" ? "app-btn-ghost" : "app-btn-primary";
  const external = /^https?:\/\//.test(href);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {label}
        <ExternalLink className="h-4 w-4" />
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {label}
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

function renderBlock(block: Block, index: number): React.ReactNode {
  const key = `b-${index}`;
  switch (block.type) {
    case "lead":
      return (
        <p key={key} className="article-lead mb-8 text-xl leading-relaxed text-ink">
          <RichText text={block.text} keyPrefix={key} />
        </p>
      );

    case "paragraph":
      return (
        <p key={key} className="mb-5 text-[17px] leading-[1.75] text-ink-soft">
          <RichText text={block.text} keyPrefix={key} />
        </p>
      );

    case "heading": {
      const id = block.id || slugifyHeading(block.text);
      if (block.level === 3) {
        return (
          <h3
            key={key}
            id={id}
            className="group mt-10 mb-4 scroll-mt-24 text-xl font-semibold text-ink"
          >
            {block.text}
          </h3>
        );
      }
      return (
        <h2
          key={key}
          id={id}
          className="group mt-12 mb-5 scroll-mt-24 text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]"
        >
          {block.text}
        </h2>
      );
    }

    case "list":
      if (block.ordered) {
        return (
          <ol key={key} className="mb-6 ml-1 space-y-2.5">
            {block.items.map((item, i) => (
              <li key={i} className="flex gap-3 text-[17px] leading-relaxed text-ink-soft">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf-soft text-xs font-bold text-leaf">
                  {i + 1}
                </span>
                <span>
                  <RichText text={item} keyPrefix={`${key}-${i}`} />
                </span>
              </li>
            ))}
          </ol>
        );
      }
      return (
        <ul key={key} className="mb-6 space-y-2.5">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3 text-[17px] leading-relaxed text-ink-soft">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" aria-hidden />
              <span>
                <RichText text={item} keyPrefix={`${key}-${i}`} />
              </span>
            </li>
          ))}
        </ul>
      );

    case "callout":
      return <Callout key={key} variant={block.variant} title={block.title} text={block.text} />;

    case "steps":
      return (
        <ol key={key} className="my-8 space-y-6">
          {block.steps.map((step, i) => (
            <li key={i} id={`step-${i + 1}`} className="scroll-mt-24 app-card p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-leaf text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-ink">{step.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">
                    <RichText text={step.text} keyPrefix={`${key}-s${i}`} />
                  </p>
                </div>
              </div>
              {step.screenshot && <AnnotatedScreenshot screenshot={step.screenshot} />}
              {step.tips && step.tips.length > 0 && (
                <div className="mt-4 rounded-xl border border-amberAccent/30 bg-amberAccent/10 p-4">
                  <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
                    <Lightbulb className="h-4 w-4" /> Tips
                  </div>
                  <ul className="space-y-1.5">
                    {step.tips.map((tip, ti) => (
                      <li key={ti} className="flex gap-2 text-sm text-ink-soft">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amberAccent" aria-hidden />
                        <span>
                          <RichText text={tip} keyPrefix={`${key}-s${i}-t${ti}`} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ol>
      );

    case "screenshot":
      return <AnnotatedScreenshot key={key} screenshot={block.screenshot} />;

    case "code":
      return (
        <figure key={key} className="my-6">
          <pre className="overflow-x-auto rounded-2xl border border-line bg-ink p-5 text-sm leading-relaxed text-bg">
            <code className="font-mono">{block.code}</code>
          </pre>
          {block.caption && (
            <figcaption className="mt-2 text-center text-sm text-mutedInk">{block.caption}</figcaption>
          )}
        </figure>
      );

    case "quote":
      return (
        <blockquote
          key={key}
          className="my-8 rounded-r-2xl border-l-4 border-leaf bg-leaf-soft/40 py-4 pl-5 pr-4"
        >
          <Quote className="mb-2 h-5 w-5 text-leaf" aria-hidden />
          <p className="text-lg font-medium italic leading-relaxed text-ink">
            <RichText text={block.text} keyPrefix={key} />
          </p>
          {block.cite && <cite className="mt-2 block text-sm not-italic text-ink-soft">— {block.cite}</cite>}
        </blockquote>
      );

    case "table":
      return (
        <figure key={key} className="my-8 overflow-x-auto">
          <table className="w-full border-collapse overflow-hidden rounded-xl border border-line text-left text-sm">
            <thead>
              <tr className="bg-cream">
                {block.headers.map((h, hi) => (
                  <th key={hi} className="border-b border-line px-4 py-3 font-semibold text-ink">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, ri) => (
                <tr key={ri} className="even:bg-cream/40">
                  {row.map((cell, ci) => (
                    <td key={ci} className="border-b border-line px-4 py-3 align-top text-ink-soft">
                      <RichText text={cell} keyPrefix={`${key}-${ri}-${ci}`} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {block.caption && (
            <figcaption className="mt-2 text-center text-sm text-mutedInk">{block.caption}</figcaption>
          )}
        </figure>
      );

    case "faq":
      return (
        <div key={key} className="my-8 space-y-3">
          {block.items.map((item, fi) => (
            <details
              key={fi}
              className="group app-card overflow-hidden"
              {...(fi === 0 ? { open: true } : {})}
            >
              <summary className="flex cursor-pointer items-center justify-between gap-3 px-5 py-4 text-[15px] font-semibold text-ink marker:content-['']">
                <span className="speakable-answer">{item.q}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-leaf transition-transform group-open:rotate-90" />
              </summary>
              <div className="border-t border-line px-5 py-4 text-[15px] leading-relaxed text-ink-soft">
                <RichText text={item.a} keyPrefix={`${key}-f${fi}`} />
              </div>
            </details>
          ))}
        </div>
      );

    case "cta":
      return (
        <div key={key} className="my-10 app-card bg-leaf-soft/30 p-6 sm:p-8">
          <h3 className="text-xl font-semibold text-ink">{block.title}</h3>
          {block.text && <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{block.text}</p>}
          <div className="mt-5 flex flex-wrap gap-3">
            {block.buttons.map((b, bi) => (
              <ButtonLink key={bi} label={b.label} href={b.href} variant={b.variant} />
            ))}
          </div>
        </div>
      );

    case "references":
      return (
        <section key={key} className="my-10 app-card p-6">
          <div className="mb-4 flex items-center gap-2">
            <BookMarked className="h-5 w-5 text-leaf" />
            <h2 className="text-lg font-semibold text-ink">References &amp; further reading</h2>
          </div>
          <ul className="space-y-2.5">
            {block.items.map((ref, ri) => {
              const external = /^https?:\/\//.test(ref.href);
              return (
                <li key={ri} className="text-sm leading-relaxed text-ink-soft">
                  {external ? (
                    <a
                      href={ref.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-leaf underline decoration-leaf/30 underline-offset-2 hover:decoration-leaf"
                    >
                      {ref.label}
                    </a>
                  ) : (
                    <Link
                      href={ref.href}
                      className="font-medium text-leaf underline decoration-leaf/30 underline-offset-2 hover:decoration-leaf"
                    >
                      {ref.label}
                    </Link>
                  )}
                  {ref.note && <span className="text-mutedInk"> — {ref.note}</span>}
                </li>
              );
            })}
          </ul>
        </section>
      );

    case "divider":
      return <hr key={key} className="my-10 border-line" />;

    default:
      return null;
  }
}

export default function ContentBlocks({ blocks }: { blocks: Block[] }) {
  return <>{blocks.map((block, index) => renderBlock(block, index))}</>;
}
