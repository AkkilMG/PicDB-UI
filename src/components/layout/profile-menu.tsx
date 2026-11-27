"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/auth-context";
import { useLanguage, type Lang } from "@/contexts/language-context";
import {
  ChevronDown,
  LayoutDashboard,
  LogIn,
  LogOut,
  Settings,
  ShieldCheck,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  enSideNav, esSideNav, hiSideNav, ruSideNav,
  jaSideNav, ptSideNav, zhSideNav, arSideNav, deSideNav, filSideNav, viSideNav,
  bnSideNav, knSideNav, trSideNav, idSideNav, taSideNav, mrSideNav, teSideNav, mlSideNav,
  guSideNav, paSideNav, haSideNav, yoSideNav, igSideNav, mkSideNav, sqSideNav,
  urSideNav, faSideNav, heSideNav, nlSideNav, fiSideNav, itSideNav, frSideNav,
  msSideNav, thSideNav, siSideNav,
} from "@/config/text/sidenav.text";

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

interface ProfileMenuProps {
  variant: "user" | "admin";
}

export default function ProfileMenu({ variant }: ProfileMenuProps) {
  const { lang } = useLanguage();
  const { data: session, status, signOut } = useAuth();
  const user = session?.user;
  const t = sideNavMap[lang] ?? enSideNav;

  if (status === "loading") {
    return <div className="h-9 w-9 animate-pulse rounded-full bg-surface" />;
  }

  if (!user) {
    return (
      <Link
        href={variant === "admin" ? "/admin" : "/signin"}
        className="inline-flex h-9 items-center gap-2 rounded-full border border-line bg-surface px-3 text-xs font-semibold text-ink transition-colors hover:bg-cream"
      >
        <LogIn className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">{t.signIn}</span>
      </Link>
    );
  }

  const initial = (user.name || user.email || "?").charAt(0).toUpperCase();
  const homeHref = variant === "admin" ? "/admin/analysis" : "/dashboard";
  const settingsHref = variant === "admin" ? "/admin/settings" : "/dashboard/settings";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface py-1 pl-1 pr-2 text-left transition-colors hover:bg-cream"
          aria-label={t.accountLabel}
        >
          {user.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.image}
              alt=""
              className="h-7 w-7 rounded-full border border-line object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-xs font-semibold text-bg">
              {initial}
            </span>
          )}
          <span className="hidden max-w-28 truncate text-xs font-semibold text-ink sm:block">
            {user.name || user.email}
          </span>
          <ChevronDown className="hidden h-3.5 w-3.5 text-mutedInk sm:block" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60 rounded-2xl border-line p-2">
        <DropdownMenuLabel className="px-2 py-2">
          <p className="truncate text-sm font-semibold text-ink">{user.name || t.accountLabel}</p>
          <p className="truncate text-[11px] font-normal text-mutedInk">{user.email}</p>
          {variant === "admin" && (
            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-leaf-soft px-2 py-0.5 text-[10px] font-semibold text-leaf">
              <ShieldCheck className="h-3 w-3" />
              {t.adminPanel}
            </span>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-line" />
        <DropdownMenuItem asChild className="rounded-xl px-2 py-2 text-xs font-medium">
          <Link href={homeHref}>
            <LayoutDashboard className="h-3.5 w-3.5" />
            {t.dashboard}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className="rounded-xl px-2 py-2 text-xs font-medium">
          <Link href={settingsHref}>
            <Settings className="h-3.5 w-3.5" />
            {t.settings}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-line" />
        <DropdownMenuItem
          className="rounded-xl px-2 py-2 text-xs font-medium text-red-600 focus:text-red-600"
          onSelect={() => void signOut({ callbackUrl: "/" })}
        >
          <LogOut className="h-3.5 w-3.5" />
          {t.signOut}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
