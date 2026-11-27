"use client";

import Link from "next/link";
import { CloudUpload, Globe, Languages, Menu, Search, Send, Settings } from "lucide-react";
import { useLanguage, type Lang } from "@/contexts/language-context";
import {
  enSideNav,
  esSideNav,
  hiSideNav,
  ruSideNav,
  jaSideNav,
  ptSideNav,
  zhSideNav,
  arSideNav,
  deSideNav,
  filSideNav,
  viSideNav,
  bnSideNav,
  knSideNav,
  trSideNav,
  idSideNav,
  taSideNav,
  mrSideNav,
  teSideNav,
  mlSideNav,
  guSideNav,
  paSideNav,
  haSideNav,
  yoSideNav,
  igSideNav,
  mkSideNav,
  sqSideNav,
  urSideNav,
  faSideNav,
  heSideNav,
  nlSideNav,
  fiSideNav,
  itSideNav,
  frSideNav,
  msSideNav,
  thSideNav,
  siSideNav,
} from "@/config/text/sidenav.text";
import {
  enAdmin, esAdmin, hiAdmin, ruAdmin,
  jaAdmin, ptAdmin, zhAdmin, arAdmin, deAdmin, filAdmin, viAdmin,
  bnAdmin, knAdmin, trAdmin, idAdmin, taAdmin, mrAdmin, teAdmin, mlAdmin,
  guAdmin, paAdmin, haAdmin, yoAdmin, igAdmin, mkAdmin, sqAdmin,
  urAdmin, faAdmin, heAdmin, nlAdmin, fiAdmin, itAdmin, frAdmin,
  msAdmin, thAdmin, siAdmin,
} from "@/config/text/admin.text";
import {
  adminQuickLinks,
  userQuickLinks,
  type NavKey,
} from "@/components/layout/nav-config";
import NotificationBell from "@/components/notifications/notification-bell";
import ProfileMenu from "@/components/layout/profile-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { LANGUAGES, getLanguagesByRegion, type LanguageOption } from "@/config/text/languages";
import LanguageFlag from "@/components/layout/language-flag";
import { useState, useMemo } from "react";

const sideNavMap: Record<Lang, typeof enSideNav> = {
  en: enSideNav, es: esSideNav, ru: ruSideNav, hi: hiSideNav,
  ja: jaSideNav, pt: ptSideNav, zh: zhSideNav, ar: arSideNav, de: deSideNav,
  fil: filSideNav, vi: viSideNav, bn: bnSideNav, kn: knSideNav, tr: trSideNav,
  id: idSideNav, ta: taSideNav, mr: mrSideNav, te: teSideNav, ml: mlSideNav,
  gu: guSideNav, pa: paSideNav, ha: haSideNav, yo: yoSideNav, ig: igSideNav,
  mk: mkSideNav, sq: sqSideNav, ur: urSideNav, fa: faSideNav, he: heSideNav,
  nl: nlSideNav, fi: fiSideNav, it: itSideNav, fr: frSideNav,
  ms: msSideNav, th: thSideNav, si: siSideNav,
};
const adminMap: Record<Lang, typeof enAdmin> = {
  en: enAdmin, es: esAdmin, ru: ruAdmin, hi: hiAdmin,
  ja: jaAdmin, pt: ptAdmin, zh: zhAdmin, ar: arAdmin, de: deAdmin,
  fil: filAdmin, vi: viAdmin, bn: bnAdmin, kn: knAdmin, tr: trAdmin,
  id: idAdmin, ta: taAdmin, mr: mrAdmin, te: teAdmin, ml: mlAdmin,
  gu: guAdmin, pa: paAdmin, ha: haAdmin, yo: yoAdmin, ig: igAdmin,
  mk: mkAdmin, sq: sqAdmin, ur: urAdmin, fa: faAdmin, he: heAdmin,
  nl: nlAdmin, fi: fiAdmin, it: itAdmin, fr: frAdmin,
  ms: msAdmin, th: thAdmin, si: siAdmin,
};

// Keys that should render as icon-only in the quick links nav.
const ICON_ONLY_KEYS: NavKey[] = ["report", "testimonial"];

interface TopbarProps {
  variant: "user" | "admin";
  onMenuOpen: () => void;
  search?: {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
  };
}

function LanguagePicker() {
  const { lang, setLanguage } = useLanguage();
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search.trim()) return getLanguagesByRegion();
    const q = search.toLowerCase();
    const result: Record<string, LanguageOption[]> = {};
    for (const opt of LANGUAGES) {
      if (
        opt.label.toLowerCase().includes(q) ||
        opt.native.toLowerCase().includes(q) ||
        opt.code.toLowerCase().includes(q)
      ) {
        if (!result[opt.region]) result[opt.region] = [];
        result[opt.region].push(opt);
      }
    }
    return result;
  }, [search]);

  const current = LANGUAGES.find((l) => l.code === lang);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink-soft transition-colors hover:bg-cream hover:text-ink"
          aria-label="Change language"
        >
          <Languages className="h-4 w-4" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60 max-h-80 overflow-y-auto scrollbar">
        {/* Search input */}
        <div className="sticky top-0 z-10 border-b border-line bg-cream px-2 py-1.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-mutedInk" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search language…"
              className="h-7 w-full rounded-lg border border-line bg-surface pl-7 pr-2 text-xs text-ink outline-none placeholder:text-mutedInk focus:border-leaf focus:ring-1 focus:ring-leaf/20"
            />
          </div>
        </div>
        {/* Grouped language list */}
        {Object.entries(filtered).map(([region, langs]) => (
          <div key={region}>
            <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-mutedInk">
              {region}
            </div>
            {langs.map((opt) => (
              <DropdownMenuItem
                key={opt.code}
                onClick={() => { setLanguage(opt.code); setSearch(""); }}
                className={cn(
                  "flex cursor-pointer items-center gap-2 text-sm",
                  lang === opt.code && "bg-cream font-semibold text-ink"
                )}
              >
                <LanguageFlag flag={opt.flag} label={opt.label} />
                <span className="flex-1">{opt.native}</span>
                {lang === opt.code && <span className="text-leaf">✓</span>}
              </DropdownMenuItem>
            ))}
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function Topbar({ variant, onMenuOpen, search }: TopbarProps) {
  const { lang } = useLanguage();
  const userText = sideNavMap[lang] ?? enSideNav;
  const adminText = (adminMap[lang] ?? enAdmin).sidenav;

  const labels: Record<NavKey, string> = {
    dashboard: userText.dashboard,
    upload: userText.upload,
    groupRoom: userText.groupRoom,
    notifications: userText.notification,
    favorite: userText.favorite,
    trash: userText.trash,
    report: variant === "admin" ? adminText.reports : userText.report,
    testimonial: userText.giveTestimonial,
    settings: userText.settings,
    analysis: adminText.analysis,
    reports: adminText.reports,
    testimonials: adminText.testimonials,
    developers: adminText.developers,
    sendNotification: adminText.sendNotification,
    registerAdmin: adminText.registerAdmin,
  };

  const quickLinks = (variant === "admin" ? adminQuickLinks : userQuickLinks).filter(
    (item) => item.key !== "settings"
  );
  const settingsHref = variant === "admin" ? "/admin/settings" : "/dashboard/settings";

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-cream/90 backdrop-blur-md">
      <div className="flex h-16 items-center gap-2 px-3 sm:px-5">
        <button
          type="button"
          onClick={onMenuOpen}
          className="rounded-xl border border-line bg-surface p-2 text-ink-soft hover:text-ink lg:hidden"
          aria-label={userText.openNavigation}
        >
          <Menu className="h-4 w-4" />
        </button>

        <Link href="/" className="mr-1 flex items-center gap-2 lg:hidden">
          <span className="text-base font-bold tracking-tight text-ink">PikDB</span>
        </Link>

        {search ? (
          <label className="relative flex min-w-0 flex-1 items-center md:max-w-sm lg:max-w-md">
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-mutedInk" />
            <input
              value={search.value}
              onChange={(event) => search.onChange(event.target.value)}
              placeholder={search.placeholder || userText.quickSearch}
              className="h-9 w-full rounded-xl border border-line bg-surface pl-9 pr-3 text-[13px] text-ink outline-none transition placeholder:text-mutedInk focus:border-leaf focus:ring-2 focus:ring-leaf/20"
            />
          </label>
        ) : (
          <div className="flex-1" />
        )}

        <nav className="ml-auto hidden items-center gap-1 md:flex">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            const isIconOnly = ICON_ONLY_KEYS.includes(item.key);
            return (
              <Link
                key={item.key}
                href={item.href}
                title={labels[item.key]}
                className={cn(
                  "inline-flex h-9 items-center rounded-full border border-line bg-surface text-[11px] font-semibold text-ink-soft transition-colors hover:bg-cream hover:text-ink",
                  isIconOnly ? "w-9 justify-center px-0" : "gap-1.5 px-2.5 xl:px-3"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {!isIconOnly && <span className="hidden xl:inline">{labels[item.key]}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-1">
          <LanguagePicker />

          <NotificationBell variant={variant} />
          <Link
            href={settingsHref}
            title={labels.settings}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink-soft transition-colors hover:bg-cream hover:text-ink"
          >
            <Settings className="h-4 w-4" />
          </Link>

          {variant === "user" ? (
            <Link href="/upload" className="app-btn-accent hidden h-9 !py-0 sm:inline-flex">
              <CloudUpload className="h-4 w-4" />
              {userText.uploadAction}
            </Link>
          ) : (
            <Link
              href="/admin/notification/new"
              className="app-btn-accent hidden h-9 !py-0 sm:inline-flex"
            >
              <Send className="h-4 w-4" />
              {userText.sendNotificationAction}
            </Link>
          )}

          <ProfileMenu variant={variant} />
        </div>
      </div>
    </header>
  );
}
