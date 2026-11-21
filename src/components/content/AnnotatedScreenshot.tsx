"use client";

import { useState } from "react";
import { ImageIcon } from "lucide-react";
import type { Screenshot } from "@/content/types";

/**
 * Renders a product screenshot with numbered "markings" (annotations) layered
 * over it and explained in a legend below — so new users understand exactly
 * which part of the interface each step refers to.
 *
 * If the screenshot file is not present yet, a labelled placeholder is shown
 * (keeping the page usable and the annotation legend intact) instead of a
 * broken-image icon.
 */
export default function AnnotatedScreenshot({ screenshot }: { screenshot: Screenshot }) {
  const [failed, setFailed] = useState(false);
  const { src, alt, caption, annotations } = screenshot;

  return (
    <figure className="my-8">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-cream shadow-sm">
        {failed ? (
          <div
            className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 text-center text-ink-soft"
            role="img"
            aria-label={alt}
          >
            <ImageIcon className="h-8 w-8 text-mutedInk" aria-hidden />
            <span className="max-w-xs px-6 text-sm">{alt}</span>
            <span className="text-[11px] text-mutedInk">Screenshot preview</span>
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="block h-auto w-full"
          />
        )}

        {/* Numbered markings overlaid on the interface */}
        {annotations?.map((a) => (
          <span
            key={a.n}
            className="absolute z-10 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-leaf text-xs font-bold text-white shadow-lg ring-2 ring-leaf/30"
            style={{ left: `${a.x}%`, top: `${a.y}%` }}
            aria-hidden
          >
            {a.n}
          </span>
        ))}
      </div>

      {/* Legend: explains each marking in plain language */}
      {annotations && annotations.length > 0 && (
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {annotations.map((a) => (
            <li key={a.n} className="flex items-start gap-2 text-sm text-ink-soft">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-leaf-soft text-[11px] font-bold text-leaf">
                {a.n}
              </span>
              <span>{a.label}</span>
            </li>
          ))}
        </ul>
      )}

      {caption && (
        <figcaption className="mt-3 text-center text-sm text-mutedInk">{caption}</figcaption>
      )}
    </figure>
  );
}
