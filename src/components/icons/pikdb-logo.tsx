import Image from "next/image";

type PikDBLogoProps = {
  /**
   * Surface the logo sits on.
   * "light" renders the cream tile for light surfaces, "dark" renders the bare
   * glyph for dark surfaces so the mark does not glow against a black bar.
   */
  tone?: "light" | "dark";
  /** Height of the app mark in pixels; the wordmark scales with it. */
  size?: number;
  className?: string;
  priority?: boolean;
};

const wordmarkSize = (size: number) =>
  size <= 24 ? "text-md" : size <= 32 ? "text-lg" : size <= 48 ? "text-xl" : "text-lg";

export default function PikDBLogo({
  tone = "dark",
  size = 48,
  className = "",
  priority = false,
}: PikDBLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 py-4 ${className}`}>
      <Image
        src={
          tone === "dark"
            ? "/assets/logo/pikdb-glyph-128.png"
            : "/assets/logo/pikdb-mark-128.png"
        }
        alt=""
        width={size}
        height={size}
        sizes={`${size}px`}
        priority={priority}
        className="shrink-0"
      />
      <span
        className={`font-bold leading-none tracking-tight ${wordmarkSize(size)} ${
          tone === "dark" ? "text-white" : "text-gray-900"
        }`}
      >
        PikDB
      </span>
    </span>
  );
}
