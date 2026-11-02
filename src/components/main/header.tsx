"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/contexts/language-context";
import PikDBLogo from "@/components/icons/pikdb-logo";

const Language = [
  { id: "en" as const, name: "English", icon: "/assets/images/english.webp" },
  { id: "es" as const, name: "Español", icon: "/assets/images/spanish.webp" },
  { id: "ru" as const, name: "русский", icon: "/assets/images/russian.webp" },
  { id: "hi" as const, name: "हिन्दी", icon: "/assets/images/hindi.webp" },
];

const Header = () => {
  const pathname = usePathname();
  const { lang, setLanguage } = useLanguage();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const langIndex = Language.findIndex((l) => l.id === lang);
  const currentLang = langIndex !== -1 ? langIndex : 0;

  const changeLanguage = (c: number) => {
    let newLang: number;
    if (c === 0) {
      newLang = currentLang === Language.length - 1 ? 0 : currentLang + 1;
    } else {
      newLang = currentLang === 0 ? Language.length - 1 : currentLang - 1;
    }
    setLanguage(Language[newLang].id);
  };

  const navHref = pathname === "/dashboard" ? "/upload" : "/dashboard";
  const navLabel = pathname === "/dashboard" ? "Upload" : "Dashboard";

  return (
    <>
      <nav className="sticky top-0 z-20 border-b border-line bg-cream/95 backdrop-blur">
        <div className="container mx-auto flex items-center justify-between px-4">
          <div>
            <Link href="/" aria-label="PikDB home">
              <PikDBLogo tone="light" size={48} priority />
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href={navHref} className="app-btn-ghost py-2">
              {navLabel}
            </Link>
            <button
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-ink-soft transition-colors hover:text-ink"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              type="button"
              aria-label="Language and menu"
            >
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="3" cy="3" r="2" fill="currentColor" />
                <circle cx="10" cy="3" r="2" fill="currentColor" />
                <circle cx="17" cy="3" r="2" fill="currentColor" />
                <circle cx="3" cy="10" r="2" fill="currentColor" />
                <circle cx="10" cy="10" r="2" fill="currentColor" />
                <circle cx="17" cy="10" r="2" fill="currentColor" />
                <circle cx="3" cy="17" r="2" fill="currentColor" />
                <circle cx="10" cy="17" r="2" fill="currentColor" />
                <circle cx="17" cy="17" r="2" fill="currentColor" />
              </svg>
            </button>
          </div>
        </div>
      </nav>
      <div
        className={`fixed right-0 top-12 z-20 mr-4 mt-9 w-52 divide-y divide-line rounded-xl border border-line bg-white shadow-sm md:mr-24 md:mt-14 ${
          dropdownOpen ? "" : "hidden"
        }`}
      >
        <ul className="py-2 text-sm text-ink-soft">
          <li>
            <div className="flex items-center justify-between px-2 py-2">
              <button
                onClick={() => changeLanguage(1)}
                className="rounded-lg p-1 text-ink-soft transition-colors hover:bg-cream hover:text-ink"
                aria-label="Previous language"
              >
                <Image src="/assets/icons/left_arrow.svg" alt="" width={24} height={24} />
              </button>
              <span className="flex items-center font-semibold text-ink">
                <Image src="/assets/icons/translation.svg" alt="" width={16} height={16} className="mr-2" />
                {Language[currentLang].name}
                <Image
                  src={Language[currentLang].icon}
                  alt={Language[currentLang].name}
                  width={24}
                  height={24}
                  className="ml-2"
                />
              </span>
              <button
                onClick={() => changeLanguage(0)}
                className="rounded-lg p-1 text-ink-soft transition-colors hover:bg-cream hover:text-ink"
                aria-label="Next language"
              >
                <Image src="/assets/icons/right_arrow.svg" alt="" width={24} height={24} />
              </button>
            </div>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Header;
