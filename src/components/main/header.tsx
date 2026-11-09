"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Check, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { useSettings } from "@/contexts/settings-context";
import { headerTextMap, type HeaderText } from "@/config/text/header.text";
import { cn } from "@/lib/utils";

const LANGUAGES = [
  { id: "en" as const, name: "English", short: "EN", icon: "/assets/images/english.webp" },
  { id: "es" as const, name: "Español", short: "ES", icon: "/assets/images/spanish.webp" },
  { id: "ru" as const, name: "Русский", short: "RU", icon: "/assets/images/russian.webp" },
  { id: "hi" as const, name: "हिन्दी", short: "HI", icon: "/assets/images/hindi.webp" },
];

const TEXT_SIZE_LABEL_INDEX = { normal: 0, large: 1, xlarge: 2 } as const;
const TEXT_SIZE_NEXT = { normal: "large", large: "xlarge", xlarge: "normal" } as const;

export default function Header() {
  const pathname = usePathname();
  const { lang, setLanguage } = useLanguage();
  const { preferences, updatePreferences } = useSettings();
  const t: HeaderText = headerTextMap[lang] ?? headerTextMap.en;

  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const current = LANGUAGES.find((item) => item.id === lang) ?? LANGUAGES[0];
  const isHome = pathname === "/";
  const sectionHref = (hash: string) => (isHome ? `#${hash}` : `/#${hash}`);

  const navItems = useMemo(
    () => [
      { label: t.nav.try, href: sectionHref("try") },
      { label: t.nav.people, href: sectionHref("people") },
      { label: t.nav.how, href: sectionHref("how") },
      { label: t.nav.secure, href: sectionHref("secure") },
      { label: t.nav.reviews, href: "/testimonials" },
    ],
    // sectionHref closes over isHome and pathname, which is enough here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isHome, t]
  );

  useEffect(() => {
    setLangOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!langOpen) return;
    const onPointer = (event: MouseEvent) => {
      if (!langRef.current?.contains(event.target as Node)) setLangOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLangOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [langOpen]);

  const cycleTextSize = () => {
    const next = TEXT_SIZE_NEXT[preferences.textSize] ?? "normal";
    void updatePreferences({ textSize: next });
  };

  const toggleTheme = () => {
    const isDark =
      document.documentElement.dataset.theme === "dark" ||
      document.documentElement.classList.contains("dark");
    void updatePreferences({ theme: isDark ? "light" : "dark" });
  };

  const selectLanguage = (id: (typeof LANGUAGES)[number]["id"]) => {
    setLanguage(id);
    void updatePreferences({ language: id });
    setLangOpen(false);
  };

  return (
    <>
      <a
        href={t.announcement.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-[#172033] text-center text-xs font-medium text-[#FFF8E1] py-2 transition hover:opacity-90"
      >
        <span className="inline-flex items-center justify-center gap-2 px-3">
          <svg className="kOqhQd" aria-hidden="true" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path fill="none" d="M0,0h40v40H0V0z"></path><g><path d="M19.7,19.2L4.3,35.3c0,0,0,0,0,0c0.5,1.7,2.1,3,4,3c0.8,0,1.5-0.2,2.1-0.6l0,0l17.4-9.9L19.7,19.2z" fill="#EA4335"></path><path d="M35.3,16.4L35.3,16.4l-7.5-4.3l-8.4,7.4l8.5,8.3l7.5-4.2c1.3-0.7,2.2-2.1,2.2-3.6C37.5,18.5,36.6,17.1,35.3,16.4z" fill="#FBBC04"></path><path d="M4.3,4.7C4.2,5,4.2,5.4,4.2,5.8v28.5c0,0.4,0,0.7,0.1,1.1l16-15.7L4.3,4.7z" fill="#4285F4"></path><path d="M19.8,20l8-7.9L10.5,2.3C9.9,1.9,9.1,1.7,8.3,1.7c-1.9,0-3.6,1.3-4,3c0,0,0,0,0,0L19.8,20z" fill="#34A853"></path></g></svg>
          <span>
            {t.announcement.label} · <span className="underline">{t.announcement.action}</span>
          </span>
        </span>
      </a>

      <header className="sticky top-0 z-50 border-b border-ink/10 bg-bg/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
          <Link href="/" className="flex items-center gap-2.5" aria-label="PikDB home">
            <Image
              src="/assets/logo/pikdb-mark-128.png"
              alt=""
              width={36}
              height={36}
              priority
              className="h-9 w-9 rounded-xl"
            />
            <span className="font-display text-2xl font-extrabold tracking-tight text-ink">
              PikDB
            </span>
          </Link>

          <nav className="hidden items-center gap-1 text-sm font-medium lg:flex" aria-label="Main">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-ink transition hover:bg-sun/40"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={cycleTextSize}
              title={t.textSize}
              aria-label={`${t.textSize}: ${t.textSizeLabels[TEXT_SIZE_LABEL_INDEX[preferences.textSize]]}`}
              className="pk-btn pk-card grid h-10 w-10 place-items-center rounded-full text-sm font-bold text-ink"
            >
              A<sup className="ml-0.5 text-[9px]">
                {preferences.textSize === "normal" ? "+" : preferences.textSize === "large" ? "++" : "••"}
              </sup>
            </button>

            <div className="relative" ref={langRef}>
              <button
                type="button"
                onClick={() => setLangOpen((open) => !open)}
                aria-haspopup="listbox"
                aria-expanded={langOpen}
                aria-label={t.language}
                className="pk-btn pk-card flex items-center gap-2 rounded-full py-1.5 pl-2 pr-2.5 text-sm font-semibold text-ink sm:pr-3"
              >
                <Image
                  src={current.icon}
                  alt=""
                  width={24}
                  height={24}
                  className="h-6 w-6 rounded-full"
                />
                <span>{current.short}</span>
                <ChevronDown className="hidden h-3.5 w-3.5 text-ink/60 sm:block" />
              </button>
              {langOpen && (
                <div
                  role="listbox"
                  aria-label={t.language}
                  className="pk-card absolute right-0 mt-2 w-48 rounded-2xl p-1.5 text-sm font-medium"
                >
                  {LANGUAGES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={item.id === lang}
                      onClick={() => selectLanguage(item.id)}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-ink transition hover:bg-sun/40"
                    >
                      <Image
                        src={item.icon}
                        alt=""
                        width={24}
                        height={24}
                        className="h-6 w-6 rounded-full"
                      />
                      <span>{item.name}</span>
                      {item.id === lang && <Check className="ml-auto h-4 w-4 text-sky" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t.theme}
              title={t.theme}
              className="pk-btn pk-card grid h-10 w-10 place-items-center rounded-full text-ink"
            >
              <Moon className="pk-logo-dark h-4 w-4" />
              <Sun className="pk-logo-light h-4 w-4" />
            </button>

            <Link
              href="/upload"
              className="pk-btn pk-cta hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm sm:flex"
            >
              <span>{t.upload}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t.openMenu}
              className="pk-btn pk-card grid h-10 w-10 place-items-center rounded-full text-ink lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            aria-label={t.closeMenu}
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-[#172033]/60 backdrop-blur-sm"
          />
          <div className="absolute inset-x-3 top-3 rounded-3xl bg-bg p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="font-display text-xl font-extrabold text-ink">PikDB</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={t.closeMenu}
                className="pk-card grid h-10 w-10 place-items-center rounded-full text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-5 grid gap-1 text-base font-medium" aria-label="Mobile">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-3 py-3 text-ink transition hover:bg-sun/40"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-3 py-3 text-ink transition hover:bg-sun/40"
              >
                {t.dashboard}
              </Link>
            </nav>
            <div className="mt-5 grid gap-2">
              <Link
                href="/upload"
                onClick={() => setMobileOpen(false)}
                className={cn("pk-btn pk-cta flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm")}
              >
                {t.upload}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={cycleTextSize}
                className="pk-card rounded-full px-5 py-3 text-sm font-semibold text-ink"
              >
                {t.textSize}: {t.textSizeLabels[TEXT_SIZE_LABEL_INDEX[preferences.textSize]]}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
