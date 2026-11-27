"use client";

import { flagUrl } from "@/config/text/languages";

interface LanguageFlagProps {
  flag: string;
  label: string;
  size?: number;
  className?: string;
}

/**
 * Renders a circular country flag from flagcdn.com as a crisp PNG.
 * Always loads a 2x resolution source for retina displays.
 */
export default function LanguageFlag({
  flag,
  label,
  size = 24,
  className = "",
}: LanguageFlagProps) {
  const displayPx = size <= 20 ? "h-[18px] w-[18px]" : size <= 24 ? "h-5 w-5" : size <= 28 ? "h-6 w-6" : size <= 32 ? "h-7 w-7" : "h-8 w-8";
  // Load at 2x display size for sharpness, capped at w160
  const srcWidth = Math.min(size * 2, 160);

  return (
    <img
      src={flagUrl(flag, srcWidth)}
      alt={`${label} flag`}
      loading="lazy"
      width={size}
      height={size}
      className={`${displayPx} shrink-0 rounded-full object-cover ring-1 ring-line/50 ${className}`}
    />
  );
}
