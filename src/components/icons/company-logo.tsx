import Image from "next/image";

type CompanyLogoProps = {
  /**
   * Surface the logo sits on.
   * "light" renders the black-ink emblem for light surfaces, "dark" the white-ink emblem for dark ones.
   */
  tone?: "light" | "dark";
  className?: string;
  alt?: string;
  /** Rendered width of the emblem in pixels; the mark is taller than it is wide. */
  size?: number;
};

export default function CompanyLogo({
  tone = "light",
  className = "",
  alt = "Arkynox",
  size = 32,
}: CompanyLogoProps) {
  return (
    <Image
      src={
        tone === "light"
          ? "/assets/logo/company-emblem-light-128.png"
          : "/assets/logo/company-emblem-dark-128.png"
      }
      alt={alt}
      fill
      sizes={`${size}px`}
      className={`object-contain ${className}`}
    />
  );
}
