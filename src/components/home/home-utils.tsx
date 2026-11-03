"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import type { ComponentType } from "react";
import { Briefcase, Code, GraduationCap, Leaf, Luggage, Palette, ShoppingBag, Users } from "lucide-react";
import { cn } from "@/lib/utils";

export const PERSONA_ICON: Record<string, ComponentType<{ className?: string }>> = {
  student: GraduationCap,
  family: Users,
  creator: Palette,
  dev: Code,
  travel: Luggage,
  senior: Leaf,
  pro: Briefcase,
  shop: ShoppingBag,
};

const PALETTES: [string, string, string][] = [
  ["#FFD84D", "#FF8A5B", "#3B2F63"],
  ["#BDEBFF", "#4CC9F0", "#0B3B5A"],
  ["#FFE9A8", "#9BE564", "#1F5F3A"],
  ["#FFB4A2", "#B5838D", "#355070"],
  ["#C9F0FF", "#FFD84D", "#2A4D69"],
];

/** Draws a small deterministic "photo" on a canvas so the demo needs no files. */
export function createArt(index: number, size = 240): string {
  if (typeof document === "undefined") return "";
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  const palette = PALETTES[Math.abs(index) % PALETTES.length];
  const gradient = ctx.createLinearGradient(0, 0, 0, size);
  gradient.addColorStop(0, palette[0]);
  gradient.addColorStop(0.62, palette[1]);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = "rgba(255,255,255,.88)";
  ctx.beginPath();
  ctx.arc(size * (0.25 + 0.12 * (index % 4)), size * 0.3, size * 0.1, 0, 7);
  ctx.fill();

  [0.62, 0.76].forEach((y, k) => {
    ctx.fillStyle = k ? palette[2] : `${palette[2]}bb`;
    ctx.beginPath();
    ctx.moveTo(0, size);
    for (let t = 0; t <= size; t += 8) {
      ctx.lineTo(t, size * y + Math.sin(t / (30 + index * 7) + k * 2 + index) * size * 0.07);
    }
    ctx.lineTo(size, size);
    ctx.fill();
  });

  return canvas.toDataURL("image/jpeg", 0.88);
}

export function Art({
  index,
  size = 420,
  className,
  alt = "",
}: {
  index: number;
  size?: number;
  className?: string;
  alt?: string;
}) {
  const [src, setSrc] = useState("");
  useEffect(() => {
    setSrc(createArt(index, size));
  }, [index, size]);
  return (
    <img
      src={src || undefined}
      alt={alt}
      className={cn("bg-sun2", className)}
      draggable={false}
      aria-hidden={alt ? undefined : true}
    />
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "figure" | "article";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={cn("pk-reveal", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

export function Stars({
  value = 5,
  tone = "amber",
}: {
  value?: number;
  tone?: "amber" | "ink";
}) {
  const filled = Math.max(0, Math.min(5, Math.round(value)));
  return (
    <p className="text-sm tracking-widest" aria-label={`${value} out of 5`}>
      <span className={tone === "ink" ? "text-[#172033]" : "text-amber-500"}>
        {"★".repeat(filled)}
      </span>
      <span className="text-ink/20">{"★".repeat(5 - filled)}</span>
    </p>
  );
}
