"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { redirectToProvider, redirectToSignIn, redirectToSignUp } from "@/lib/auth";
import {
  Bell,
  Camera,
  Check,
  Clipboard,
  ExternalLink,
  KeyRound,
  Loader2,
  Mail,
  MapPin,
  Mic,
  Monitor,
  PanelLeft,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  Type,
  User,
  X,
} from "lucide-react";
import type { IconType } from "react-icons";
import { SiGithub, SiGoogle, SiZoho } from "react-icons/si";
import { providerLabel, type OAuthProvider } from "@/lib/identity";
import { useSettings } from "@/contexts/settings-context";
import { useNotifications } from "@/components/notifications/notification-provider";
import { useLanguage } from "@/contexts/language-context";
import { useIdentity } from "@/components/identity/identity-provider";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { PermissionValue } from "@/lib/preferences";
import { cn } from "@/lib/utils";
import { enSettings, esSettings, ruSettings, hiSettings, jaSettings, ptSettings, zhSettings, arSettings, deSettings, filSettings, viSettings, bnSettings, knSettings, trSettings, idSettings, taSettings, mrSettings, teSettings, mlSettings, guSettings, paSettings, haSettings, yoSettings, igSettings, mkSettings, sqSettings, urSettings, faSettings, heSettings, nlSettings, fiSettings, itSettings, frSettings, msSettings, thSettings, siSettings } from '@/config/text/settings.text';
import { LANGUAGES as ALL_LANGUAGES, getLanguagesByRegion, type LanguageOption } from "@/config/text/languages";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import LanguageFlag from "@/components/layout/language-flag";
import ActiveSessions from "@/components/settings/active-sessions";

const langTextMap = { en: enSettings, es: esSettings, ru: ruSettings, hi: hiSettings, ja: jaSettings, pt: ptSettings, zh: zhSettings, ar: arSettings, de: deSettings, fil: filSettings, vi: viSettings, bn: bnSettings, kn: knSettings, tr: trSettings, id: idSettings, ta: taSettings, mr: mrSettings, te: teSettings, ml: mlSettings, gu: guSettings, pa: paSettings, ha: haSettings, yo: yoSettings, ig: igSettings, mk: mkSettings, sq: sqSettings, ur: urSettings, fa: faSettings, he: heSettings, nl: nlSettings, fi: fiSettings, it: itSettings, fr: frSettings, ms: msSettings, th: thSettings, si: siSettings } as const;

const PERMISSION_ITEMS = [
  { key: "camera", textKey: "camera", icon: Camera },
  { key: "microphone", textKey: "microphone", icon: Mic },
  { key: "geolocation", textKey: "location", icon: MapPin },
  { key: "clipboard", textKey: "clipboard", icon: Clipboard },
] as const;

type PermissionKey = (typeof PERMISSION_ITEMS)[number]["key"];

/** Brand icon + accent colour for each OAuth provider offered by Arkynox Auth. */
const PROVIDER_META: Record<OAuthProvider, { icon: IconType; color: string }> = {
  google: { icon: SiGoogle, color: "#EA4335" },
  zoho: { icon: SiZoho, color: "#E42527" },
  github: { icon: SiGithub, color: "#181717" },
};

/** Display order in the Security tab. */
const PROVIDER_ORDER: OAuthProvider[] = ["google", "zoho", "github"];

const STATUS_STYLES: Record<PermissionValue, string> = {
  granted: "bg-leaf-soft text-leaf",
  denied: "bg-red-50 text-red-600",
  prompt: "bg-amberAccent/15 text-amber-600",
  unsupported: "bg-cream text-mutedInk",
  unknown: "bg-cream text-mutedInk",
};

function StatusBadge({ value, labels }: { value: PermissionValue; labels: Record<PermissionValue, string> }) {
  return (
    <span className={cn("rounded-full px-2.5 py-1 text-[10px] font-semibold", STATUS_STYLES[value] ?? STATUS_STYLES.unknown)}>
      {labels[value] ?? labels.unknown}
    </span>
  );
}

interface TokenEntry {
  id: string;
  name: string;
  expiresAt: string;
  createdAt: string;
  status: "active" | "used" | "expired" | "revoked";
}

type SettingsTab = "profile" | "appearance" | "notifications" | "security" | "permissions";

const TAB_ICON: Record<SettingsTab, React.ComponentType<{ className?: string }>> = {
  profile: User,
  appearance: Sun,
  notifications: Bell,
  security: ShieldCheck,
  permissions: Sparkles,
};

export default function SettingsPage() {
  const { lang } = useLanguage();
  const t = langTextMap[lang] ?? enSettings;
  const { preferences, loading, saving, persisted, updatePreferences } = useSettings();
  const { permission, requestPermission, refresh } = useNotifications();
  const { identity, refresh: refreshIdentity } = useIdentity();
  const [permissions, setPermissions] = useState<Record<string, PermissionValue>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");

  // Token state
  const [tokenName, setTokenName] = useState("");
  const [tokenExpiry, setTokenExpiry] = useState("1d");
  const [tokenLoading, setTokenLoading] = useState(false);
  const [tokens, setTokens] = useState<TokenEntry[]>([]);
  const [tokensLoading, setTokensLoading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Token dialog state (one-time view)
  const [showTokenDialog, setShowTokenDialog] = useState(false);
  const [showCreateTokenDialog, setShowCreateTokenDialog] = useState(false);
  const [generatedToken, setGeneratedToken] = useState<string | null>(null);
  const [tokenCopied, setTokenCopied] = useState(false);

  // Language picker state
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [langSearch, setLangSearch] = useState("");

  const filteredLanguages = useMemo(() => {
    if (!langSearch.trim()) return getLanguagesByRegion();
    const q = langSearch.toLowerCase();
    const result: Record<string, LanguageOption[]> = {};
    for (const opt of ALL_LANGUAGES) {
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
  }, [langSearch]);

  const currentLanguage = ALL_LANGUAGES.find((l) => l.code === preferences.language);

  const statusLabels: Record<PermissionValue, string> = {
    granted: t.allowed,
    denied: t.blocked,
    prompt: t.askFirst,
    unsupported: t.unsupported,
    unknown: t.unknown,
  };

  const refreshPermissions = useCallback(async () => {
    if (typeof navigator === "undefined" || !navigator.permissions?.query) return;
    const names: [PermissionKey, PermissionName][] = [
      ["camera", "camera" as PermissionName],
      ["microphone", "microphone" as PermissionName],
      ["geolocation", "geolocation"],
      ["clipboard", "clipboard-read" as PermissionName],
    ];
    const entries = await Promise.all(
      names.map(async ([key, name]) => {
        try {
          const status = await navigator.permissions.query({ name });
          return [key, status.state as PermissionValue] as const;
        } catch {
          return [key, "unsupported"] as const;
        }
      })
    );
    setPermissions(Object.fromEntries(entries));
  }, []);

  useEffect(() => {
    void refreshPermissions();
  }, [refreshPermissions]);

  // Fetch tokens when security tab is active
  const fetchTokens = useCallback(async () => {
    if (!identity?.hasUsername || identity?.hasGoogleAuth) return;
    setTokensLoading(true);
    try {
      const res = await fetch("/api/v1/identity/pair");
      if (res.ok) {
        const data = await res.json();
        setTokens(Array.isArray(data.tokens) ? data.tokens : []);
      }
    } catch {
      // Ignore fetch failures.
    } finally {
      setTokensLoading(false);
    }
  }, [identity?.hasUsername, identity?.hasGoogleAuth]);

  useEffect(() => {
    if (activeTab === "security") {
      void fetchTokens();
    }
  }, [activeTab, fetchTokens]);

  const request = async (key: PermissionKey) => {
    setBusy(key);
    setMessage(null);
    try {
      if (key === "camera") {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        stream.getTracks().forEach((track) => track.stop());
      } else if (key === "microphone") {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((track) => track.stop());
      } else if (key === "geolocation") {
        await new Promise<void>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(
            () => resolve(),
            (error) => reject(error)
          );
        });
      } else if (key === "clipboard") {
        try {
          await navigator.clipboard.readText();
        } catch {
          await navigator.clipboard.writeText("PikDB");
        }
      }
      setMessage(t.messages.permissionUpdated);
      await refreshPermissions();
    } catch {
      setMessage(t.messages.permissionDenied);
      await refreshPermissions();
    } finally {
      setBusy(null);
    }
  };

  const toggleNotifications = async (enabled: boolean) => {
    setMessage(null);
    if (!enabled) {
      await updatePreferences({ notifications: { browserEnabled: false } });
      return;
    }
    setBusy("notifications");
    const result = await requestPermission();
    setBusy(null);
    if (result !== "granted") {
      setMessage(t.messages.notificationsBlocked);
    } else {
      await updatePreferences({ notifications: { browserEnabled: true } });
    }
  };

  const sendTest = async () => {
    if (typeof window === "undefined" || !("Notification" in window)) return;
    if (Notification.permission !== "granted") {
      setMessage(t.messages.enableFirst);
      return;
    }
    const registration = await navigator.serviceWorker.getRegistration();
    const options: NotificationOptions = {
      body: t.testBody,
      icon: "/assets/logo/android-chrome-192x192.png",
      badge: "/assets/logo/pikdb-mark-64.png",
      tag: "pikdb-test",
    };
    if (registration?.showNotification) {
      await registration.showNotification(t.testTitle, options);
    } else {
      new Notification(t.testTitle, options);
    }
    setMessage(t.messages.testSent);
  };

  const handleGenerateToken = async () => {
    if (!identity?.hasUsername) {
      setMessage(t.tokenRequiresAccount);
      return;
    }
    if (!tokenName.trim()) return;

    setTokenLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/v1/identity/pair", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expiresIn: tokenExpiry, name: tokenName.trim() }),
      });
      const result = await res.json();
      if (!res.ok || !result.token) {
        setMessage(result.error || t.tokenGenerationFailed);
        return;
      }
      // Show the one-time token dialog
      setShowCreateTokenDialog(false);
      setGeneratedToken(result.token);
      setTokenCopied(false);
      setShowTokenDialog(true);
      setTokenName("");
      await fetchTokens();
    } catch {
      setMessage(t.tokenGenerationFailed);
    } finally {
      setTokenLoading(false);
    }
  };

  const handleCopyToken = async () => {
    if (!generatedToken) return;
    try {
      await navigator.clipboard.writeText(generatedToken);
      setTokenCopied(true);
    } catch {
      // Ignore copy failures.
    }
  };

  const handleTokenDialogClose = () => {
    setShowTokenDialog(false);
    setGeneratedToken(null);
    setTokenCopied(false);
  };

  const handleDeleteToken = async (tokenId: string) => {
    setDeletingId(tokenId);
    try {
      const res = await fetch(`/api/v1/identity/pair?id=${encodeURIComponent(tokenId)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        await fetchTokens();
      }
    } catch {
      // Ignore delete failures.
    } finally {
      setDeletingId(null);
    }
  };

  const handleConnectProvider = (provider: OAuthProvider) => {
    setMessage(null);
    redirectToProvider(provider, "/dashboard/settings");
  };

  const tabKeys: SettingsTab[] = ["profile", "appearance", "notifications", "security", "permissions"];

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return iso;
    }
  };

  const tokenStatusStyle = (status: TokenEntry["status"]) => {
    switch (status) {
      case "active":
        return "bg-leaf-soft text-leaf";
      case "used":
        return "bg-blue-50 text-blue-600";
      case "expired":
        return "bg-cream text-mutedInk";
      case "revoked":
        return "bg-red-50 text-red-600";
    }
  };

  const tokenStatusLabel = (status: TokenEntry["status"]) => {
    switch (status) {
      case "active":
        return t.tokenTable.active;
      case "used":
        return t.tokenTable.used;
      case "expired":
        return t.tokenTable.expired;
      case "revoked":
        return t.tokenTable.revoked;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="app-label">{t.label}</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{t.title}</h1>
            <p className="mt-1 text-sm text-ink-soft">{t.subtitle}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2 pt-1 text-[11px] text-mutedInk">
            <span>{persisted ? t.synced : t.deviceOnly}</span>
            {saving || loading ? (
              <span className="inline-flex items-center gap-1">
                <Loader2 className="h-3 w-3 animate-spin" />
                {t.saving}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-leaf">
                <Check className="h-3 w-3" />
                {t.upToDate}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Top Tab Navigation */}
      <nav className="flex gap-1 overflow-x-auto border-b border-line pb-px">
        {tabKeys.map((key) => {
          const Icon = TAB_ICON[key];
          const label = t.tabs[key];
          const isActive = activeTab === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className={cn(
                "inline-flex items-center gap-1.5 border-b-2 px-3 py-2 text-xs font-semibold transition whitespace-nowrap",
                isActive
                  ? "border-leaf text-leaf"
                  : "border-transparent text-mutedInk hover:text-ink"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          );
        })}
      </nav>

      {/* Message toast */}
      {message && (
        <div className="rounded-lg border border-line bg-cream px-3 py-2 text-[11px] text-ink-soft">
          {message}
        </div>
      )}

      {/* Tab Content */}
      <div className="space-y-6">

          {/* ────── PROFILE TAB ────── */}
          {activeTab === "profile" && (
            <section className="app-card p-5">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-leaf" />
                <h2 className="text-sm font-semibold text-ink">{t.profile}</h2>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-cream px-3 py-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-mutedInk">{t.username}</p>
                  <p className="mt-0.5 truncate text-sm font-medium text-ink">{identity?.username || identity?.name || t.notSet}</p>
                </div>
                <div className="rounded-xl bg-cream px-3 py-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-mutedInk">{t.email}</p>
                  <p className="mt-0.5 truncate text-sm font-medium text-ink">{identity?.email || t.notSet}</p>
                </div>
              </div>
            </section>
          )}

          {/* ────── APPEARANCE TAB ────── */}
          {activeTab === "appearance" && (
            <section className="app-card p-5">
              <div className="flex items-center gap-2">
                <Sun className="h-4 w-4 text-leaf" />
                <h2 className="text-sm font-semibold text-ink">{t.appearance}</h2>
              </div>
              <div className="mt-4 space-y-4">
                <div>
                  <p className="app-label">{t.language}</p>
                  <div className="mt-2">
                    <DropdownMenu open={langDropdownOpen} onOpenChange={(open) => { setLangDropdownOpen(open); if (!open) setLangSearch(""); }}>
                      <DropdownMenuTrigger asChild>
                        <button
                          type="button"
                          className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-xs font-semibold text-ink transition hover:bg-cream"
                        >
                          {currentLanguage ? (
                            <>
                              <LanguageFlag flag={currentLanguage.flag} label={currentLanguage.label} size={20} />
                              <span>{currentLanguage.native}</span>
                            </>
                          ) : (
                            <span className="text-mutedInk">Select language</span>
                          )}
                          <svg className="h-3.5 w-3.5 text-mutedInk" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start" className="w-64 max-h-80 overflow-y-auto scrollbar p-0">
                        {/* Search input */}
                        <div className="sticky top-0 z-10 border-b border-line bg-cream px-2 py-1.5">
                          <div className="relative">
                            <Search className="pointer-events-none absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-mutedInk" />
                            <input
                              value={langSearch}
                              onChange={(e) => setLangSearch(e.target.value)}
                              placeholder="Search language…"
                              className="h-7 w-full rounded-lg border border-line bg-surface pl-7 pr-2 text-xs text-ink outline-none placeholder:text-mutedInk focus:border-leaf focus:ring-1 focus:ring-leaf/20"
                              onKeyDown={(e) => e.stopPropagation()}
                            />
                          </div>
                        </div>
                        {/* Grouped language list */}
                        <div className="py-1">
                          {Object.entries(filteredLanguages).map(([region, langs]) => (
                            <div key={region}>
                              <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-mutedInk">
                                {region}
                              </div>
                              {langs.map((opt) => {
                                const isSelected = preferences.language === opt.code;
                                return (
                                  <DropdownMenuItem
                                    key={opt.code}
                                    onClick={() => {
                                      void updatePreferences({ language: opt.code });
                                      setLangDropdownOpen(false);
                                      setLangSearch("");
                                    }}
                                    className={cn(
                                      "flex cursor-pointer items-center gap-2 px-2.5 py-1.5 text-xs",
                                      isSelected && "bg-cream font-semibold text-ink"
                                    )}
                                  >
                                    <LanguageFlag flag={opt.flag} label={opt.label} size={20} />
                                    <span className="flex-1 truncate">{opt.native}</span>
                                    {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-leaf" />}
                                  </DropdownMenuItem>
                                );
                              })}
                            </div>
                          ))}
                        </div>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-line p-3">
                  <div className="flex items-center gap-2">
                    <Monitor className="h-4 w-4 text-ink-soft" />
                    <div>
                      <p className="text-xs font-semibold text-ink">{t.theme}</p>
                      <p className="text-[11px] text-mutedInk">{t.themeDescription}</p>
                    </div>
                  </div>
                  <div className="flex rounded-lg bg-cream p-1">
                    {(["light", "dark", "system"] as const).map((theme) => (
                      <button
                        key={theme}
                        type="button"
                        onClick={() => void updatePreferences({ theme })}
                        className={cn(
                          "rounded-md px-2.5 py-1 text-[11px] font-semibold capitalize transition",
                          preferences.theme === theme ? "bg-surface text-ink shadow-sm" : "text-mutedInk"
                        )}
                      >
                        {theme === "light" ? t.themeLight : theme === "dark" ? t.themeDark : t.themeSystem}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-line p-3">
                  <div className="flex items-center gap-2">
                    <Type className="h-4 w-4 text-ink-soft" />
                    <div>
                      <p className="text-xs font-semibold text-ink">{t.textSize}</p>
                      <p className="text-[11px] text-mutedInk">{t.textSizeDescription}</p>
                    </div>
                  </div>
                  <div className="flex rounded-lg bg-cream p-1">
                    {([
                      ["normal", t.textSizeNormal],
                      ["large", t.textSizeLarge],
                      ["xlarge", t.textSizeXLarge],
                    ] as const).map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => void updatePreferences({ textSize: value })}
                        className={cn(
                          "rounded-md px-2.5 py-1 text-[11px] font-semibold transition",
                          preferences.textSize === value ? "bg-surface text-ink shadow-sm" : "text-mutedInk"
                        )}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-line p-3">
                  <div className="flex items-center gap-2">
                    <PanelLeft className="h-4 w-4 text-ink-soft" />
                    <div>
                      <p className="text-xs font-semibold text-ink">{t.compactSidebar}</p>
                      <p className="text-[11px] text-mutedInk">{t.compactDescription}</p>
                    </div>
                  </div>
                  <Switch
                    checked={preferences.sidebarCompact}
                    onCheckedChange={(checked) => void updatePreferences({ sidebarCompact: checked })}
                  />
                </div>
              </div>
            </section>
          )}

          {/* ────── NOTIFICATIONS TAB ────── */}
          {activeTab === "notifications" && (
            <section className="app-card p-5">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-leaf" />
                <h2 className="text-sm font-semibold text-ink">{t.browserNotifications}</h2>
                <span className="ml-auto">
                  <StatusBadge value={permission} labels={statusLabels} />
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-line p-3">
                <div>
                  <p className="text-xs font-semibold text-ink">{t.desktopAlerts}</p>
                  <p className="text-[11px] text-mutedInk">{t.desktopDescription}</p>
                </div>
                <Switch
                  checked={preferences.notifications.browserEnabled && permission === "granted"}
                  onCheckedChange={(checked) => void toggleNotifications(checked)}
                  disabled={busy === "notifications"}
                />
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" className="app-btn-ghost !py-2 text-xs" onClick={() => void sendTest()}>
                  {t.sendTest}
                </button>
                <button type="button" className="app-btn-ghost !py-2 text-xs" onClick={() => void refresh()}>
                  {t.refreshInbox}
                </button>
              </div>
            </section>
          )}

          {/* ────── SECURITY TAB ────── */}
          {activeTab === "security" && (
            <section className="app-card p-5">
              <div className="flex items-center gap-2">
                <KeyRound className="h-4 w-4 text-leaf" />
                <h2 className="text-sm font-semibold text-ink">{t.security}</h2>
              </div>
              <p className="mt-1 text-[11px] text-mutedInk">{t.securityDescription}</p>

              <div className="mt-4 space-y-5">
                {/* Arkynox Auth — connect with Google, Zoho or GitHub */}
                <div className="space-y-2">
                  <div>
                    <p className="text-xs font-semibold text-ink">{t.linkedAccounts}</p>
                    <p className="text-[11px] text-mutedInk">{t.linkedAccountsDesc}</p>
                  </div>
                  <div className="space-y-2">
                    {/* Email & password */}
                    {identity?.email ? (
                      <div className="flex items-center justify-between gap-3 rounded-xl border border-line p-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <Mail className="h-4 w-4 shrink-0 text-leaf" />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-ink">{t.emailPassword}</p>
                            <p className="truncate text-[11px] text-mutedInk">
                              {t.emailPasswordSetDesc.replace("{email}", identity?.email ?? "")}
                            </p>
                          </div>
                        </div>
                        <a
                          href="https://auth.arkynox.com/account"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-line px-3 py-1.5 text-[11px] font-semibold text-ink transition hover:bg-cream"
                        >
                          {t.manageAuth}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-3 rounded-xl border border-line p-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <Mail className="h-4 w-4 shrink-0 text-leaf" />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-ink">{t.emailPassword}</p>
                            <p className="text-[11px] text-mutedInk">{t.emailPasswordUnsetDesc}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => redirectToSignIn("/dashboard/settings")}
                          className="shrink-0 rounded-lg bg-leaf px-3 py-1.5 text-[11px] font-semibold text-bg transition hover:bg-leaf/90"
                        >
                          {t.setUpAuth}
                        </button>
                      </div>
                    )}

                    {PROVIDER_ORDER.map((provider) => {
                      const meta = PROVIDER_META[provider];
                      const ProviderIcon = meta.icon;
                      const label = providerLabel(provider);
                      const connected = identity?.connectedProviders?.includes(provider) ?? false;
                      return connected ? (
                        <div
                          key={provider}
                          className="flex items-center gap-3 rounded-xl border border-leaf/30 bg-leaf-soft p-3"
                        >
                          <ProviderIcon className="h-4 w-4 shrink-0" style={{ color: meta.color }} />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-ink">
                              {t.providerConnected.replace("{provider}", label)}
                            </p>
                            <p className="text-[11px] text-mutedInk">
                              {t.providerConnectedDesc.replace("{provider}", label)}
                            </p>
                          </div>
                          <Check className="ml-auto h-4 w-4 shrink-0 text-leaf" />
                        </div>
                      ) : (
                        <div
                          key={provider}
                          className="flex items-center justify-between gap-3 rounded-xl border border-line p-3"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <ProviderIcon className="h-4 w-4 shrink-0" style={{ color: meta.color }} />
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-ink">
                                {t.connectProvider.replace("{provider}", label)}
                              </p>
                              <p className="text-[11px] text-mutedInk">
                                {t.connectProviderDesc.replace("{provider}", label)}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleConnectProvider(provider)}
                            className="shrink-0 rounded-lg bg-leaf px-3 py-1.5 text-[11px] font-semibold text-bg transition hover:bg-leaf/90"
                          >
                            {t.connectProvider.replace("{provider}", label)}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Account type & guest limitations */}
                {identity?.accountType === "guest" ? (
                  <div className="rounded-xl border border-amberAccent/40 bg-amberAccent/10 p-3">
                    <div className="flex items-start gap-2.5">
                      <User className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-ink">{t.guestAccount}</p>
                        <p className="mt-0.5 text-[11px] text-mutedInk">{t.guestAccountDesc}</p>
                        <ul className="mt-2 space-y-1.5">
                          {[
                            t.guestLimitStorage,
                            t.guestLimitGroup,
                            t.guestLimitFolders,
                            t.guestLimitRecovery,
                          ].map((item, index) => (
                            <li
                              key={index}
                              className="flex items-start gap-2 text-[11px] text-ink-soft"
                            >
                              <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-amberAccent" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <button
                          type="button"
                          onClick={() => redirectToSignUp("/dashboard/settings")}
                          className="mt-3 rounded-lg bg-leaf px-3 py-1.5 text-[11px] font-semibold text-bg transition hover:bg-leaf/90"
                        >
                          {t.guestUpgradeCta}
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-leaf/30 bg-leaf-soft p-3">
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-ink">{t.fullAccount}</p>
                        <p className="mt-0.5 text-[11px] text-mutedInk">{t.fullAccountDesc}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Active sessions across devices */}
                <ActiveSessions />

                {/* Token management — moved to Arkynox Auth */}
                <div className="rounded-xl border border-line bg-surface/60 p-3">
                  <div className="flex items-start gap-2.5">
                    <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                    <div>
                      <p className="text-xs font-semibold text-ink">{t.devicePairing}</p>
                      <p className="mt-1 text-[11px] leading-relaxed text-mutedInk">
                        {t.devicePairingMoved}
                      </p>
                      <a
                        href="https://auth.arkynox.com/account"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-leaf hover:underline"
                      >
                        {t.devicePairingLink}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ────── PERMISSIONS TAB ────── */}
          {activeTab === "permissions" && (
            <section className="app-card p-5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-leaf" />
                <h2 className="text-sm font-semibold text-ink">{t.browserPermissions}</h2>
              </div>
              <p className="mt-1 text-[11px] text-mutedInk">{t.permissionsDescription}</p>

              <div className="mt-4 space-y-2.5">
                {PERMISSION_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const value = permissions[item.key] ?? "unknown";
                  const copy = t.permissionItems[item.textKey];
                  return (
                    <div key={item.key} className="flex items-start gap-3 rounded-xl border border-line p-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cream">
                        <Icon className="h-4 w-4 text-ink-soft" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-xs font-semibold text-ink">{copy.label}</p>
                          <StatusBadge value={value} labels={statusLabels} />
                        </div>
                        <p className="mt-0.5 text-[11px] text-mutedInk">{copy.description}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void request(item.key)}
                        disabled={busy === item.key || value === "granted"}
                        className="rounded-lg border border-line px-2 py-1 text-[10px] font-semibold text-ink-soft transition hover:bg-cream disabled:opacity-40"
                      >
                        {busy === item.key ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : value === "granted" ? (
                          <Check className="h-3 w-3 text-leaf" />
                        ) : value === "denied" ? (
                          <X className="h-3 w-3 text-red-500" />
                        ) : (
                          t.allow
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
    </div>
  );
}
