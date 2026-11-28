"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight, GraduationCap, Settings, X, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { requestTutorial } from "@/lib/tutorial";
import { useLanguage } from "@/contexts/language-context";
import { useLibrary } from "@/contexts/library-context";
import { useIdentity } from "@/components/identity/identity-provider";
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
  adminSidebarNav,
  isNavActive,
  userSidebarNav,
  type NavItem,
  type NavKey,
} from "@/components/layout/nav-config";
import { cn, formatFileSize } from "@/lib/utils";
import type { Lang } from "@/config/text/languages";

const userTextMap: Record<Lang, typeof enSideNav> = {
  en: enSideNav, es: esSideNav, ru: ruSideNav, hi: hiSideNav,
  ja: jaSideNav, pt: ptSideNav, zh: zhSideNav, ar: arSideNav, de: deSideNav,
  fil: filSideNav, vi: viSideNav, bn: bnSideNav, kn: knSideNav, tr: trSideNav,
  id: idSideNav, ta: taSideNav, mr: mrSideNav, te: teSideNav, ml: mlSideNav,
  gu: guSideNav, pa: paSideNav, ha: haSideNav, yo: yoSideNav, ig: igSideNav,
  mk: mkSideNav, sq: sqSideNav, ur: urSideNav, fa: faSideNav, he: heSideNav,
  nl: nlSideNav, fi: fiSideNav, it: itSideNav, fr: frSideNav,
  ms: msSideNav, th: thSideNav, si: siSideNav,
};
const adminTextMap: Record<Lang, typeof enAdmin> = {
  en: enAdmin, es: esAdmin, ru: ruAdmin, hi: hiAdmin,
  ja: jaAdmin, pt: ptAdmin, zh: zhAdmin, ar: arAdmin, de: deAdmin,
  fil: filAdmin, vi: viAdmin, bn: bnAdmin, kn: knAdmin, tr: trAdmin,
  id: idAdmin, ta: taAdmin, mr: mrAdmin, te: teAdmin, ml: mlAdmin,
  gu: guAdmin, pa: paAdmin, ha: haAdmin, yo: yoAdmin, ig: igAdmin,
  mk: mkAdmin, sq: sqAdmin, ur: urAdmin, fa: faAdmin, he: heAdmin,
  nl: nlAdmin, fi: fiAdmin, it: itAdmin, fr: frAdmin,
  ms: msAdmin, th: thAdmin, si: siAdmin,
};

interface SidebarProps {
  variant: "user" | "admin";
  compact: boolean;
  mobileOpen: boolean;
  onClose: () => void;
  onToggleCompact: () => void;
}

export default function Sidebar({
  variant,
  compact,
  mobileOpen,
  onClose,
  onToggleCompact,
}: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { lang } = useLanguage();
  const { storageUsed } = useLibrary();
  const { identity } = useIdentity();
  const isFirstRender = useRef(true);
  const userText = userTextMap[lang] ?? enSideNav;
  const adminText = (adminTextMap[lang] ?? enAdmin).sidenav;

  const items = variant === "admin" ? adminSidebarNav : userSidebarNav;
  const labels: Record<NavKey, string> = {
    dashboard: userText.dashboard,
    upload: userText.upload,
    groupRoom: userText.groupRoom,
    notifications: variant === "admin" ? adminText.notifications : userText.notification,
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

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    onClose();
  }, [pathname, onClose]);

  const limit = identity?.limits.normalBytes ?? null;
  const percent = limit ? Math.min(100, Math.round((storageUsed / limit) * 100)) : 0;

  const settingsHref = variant === "admin" ? "/admin/settings" : "/dashboard/settings";

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex h-screen flex-col border-r border-line bg-cream px-3 py-5 transition-all duration-300",
          compact ? "lg:w-20" : "lg:w-64",
          "w-64",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex items-center justify-between px-2">
          <Link href="/" className="flex items-center gap-2 overflow-hidden">
            <Image
              src="/assets/logo/pikdb-mark-128.png"
              alt="PikDB"
              width={34}
              height={34}
              className="shrink-0 rounded-xl"
            />
            <span className={cn("text-lg font-bold tracking-tight text-ink", compact && "lg:hidden")}>
              PikDB
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-ink-soft hover:bg-surface lg:hidden"
            aria-label={userText.closeNavigation}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className={cn("mt-4 px-2", compact && "lg:hidden")}>
          <p className="app-label">
            {variant === "admin" ? adminText.adminPanel : userText.workspace}
          </p>
        </div>

        <nav className="mt-3 flex-1 space-y-1 overflow-y-auto scrollbar-hide">
          {items.map((item: NavItem) => {
            const active = isNavActive(pathname, item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.key}
                href={item.href}
                title={compact ? labels[item.key] : undefined}
                className={cn(
                  active ? "app-sidebar-link-active" : "app-sidebar-link",
                  `side-nav-${item.key}`,
                  compact && "lg:justify-center lg:px-0"
                )}
              >
                <Icon className="h-[18px] w-[18px] shrink-0" />
                <span className={cn("truncate", compact && "lg:hidden")}>{labels[item.key]}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-4 space-y-3">
          {variant === "user" ? (
            <div className={cn("rounded-2xl bg-surface p-3 shadow-sm", compact && "lg:hidden")}>
              <div className="flex items-center justify-between gap-2">
                <p className="i18n-ellipsis text-[11px] font-semibold uppercase tracking-[0.12em] text-mutedInk">
                  {userText.storage}
                </p>
                <span className="shrink-0 text-[11px] font-semibold text-ink">{percent}%</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-cream">
                <div
                  className="h-full rounded-full bg-leaf transition-all"
                  style={{ width: `${Math.max(percent, storageUsed > 0 ? 4 : 0)}%` }}
                />
              </div>
              <p className="mt-1.5 text-[11px] text-mutedInk">
                {formatFileSize(storageUsed)}
                {limit ? ` ${userText.storageOf} ${formatFileSize(limit)}` : ` ${userText.storageUsed}`}
              </p>
            </div>
          ) : (
            <div className={cn("rounded-2xl bg-ink p-4 text-bg", compact && "lg:hidden")}>
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-limeAccent text-[#141414]">
                <Zap className="h-3.5 w-3.5" />
              </div>
              <p className="mt-2 text-sm font-semibold">{userText.adminPanel}</p>
              <p className="mt-0.5 text-[11px] text-bg/60">
                {userText.adminPanelDescription}
              </p>
            </div>
          )}

          {variant === "user" && (
            <button
              type="button"
              onClick={() => {
                requestTutorial(pathname, (href) => router.push(href));
                onClose();
              }}
              title={userText.takeTour}
              className={cn(
                "app-sidebar-link w-full",
                compact && "lg:justify-center lg:px-0"
              )}
            >
              <GraduationCap className="h-[18px] w-[18px] shrink-0" />
              <span className={cn("truncate", compact && "lg:hidden")}>{userText.takeTour}</span>
            </button>
          )}

          <Link
            href={settingsHref}
            title={userText.settings}
            className={cn(
              "app-sidebar-link",
              compact && "lg:justify-center lg:px-0",
              isNavActive(pathname, settingsHref) && "bg-surface text-ink shadow-sm"
            )}
          >
            <Settings className="h-[18px] w-[18px] shrink-0" />
            <span className={cn(compact && "lg:hidden")}>{userText.settings}</span>
          </Link>

          <button
            type="button"
            onClick={onToggleCompact}
            className="hidden w-full items-center justify-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-[11px] font-semibold text-ink-soft transition-colors hover:text-ink lg:flex"
            aria-label={compact ? userText.expand : userText.collapse}
          >
            {compact ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            <span className={cn(compact && "hidden")}>{userText.collapse}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
