"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession } from "@/contexts/auth-context";
import { AUTH_SERVER_URL, AUTH_CLIENT_ID } from "@/config/env.config";

// Build the OAuth redirect URL for connecting Google via the auth server.
function getGoogleOAuthUrl(callbackUrl: string): string {
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const redirectUri = `${origin}/api/auth/callback`;
  const url = new URL("/api/auth/oauth/google", AUTH_SERVER_URL);
  url.searchParams.set("client_id", AUTH_CLIENT_ID);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("state", callbackUrl);
  return url.toString();
}
import {
  Bell,
  Camera,
  Check,
  Clipboard,
  KeyRound,
  Loader2,
  MapPin,
  Mic,
  Monitor,
  PanelLeft,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  Type,
  User,
  X,
} from "lucide-react";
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
import type { AppLanguage, PermissionValue } from "@/lib/preferences";
import { cn } from "@/lib/utils";
import { enSettings, esSettings, hiSettings, ruSettings } from "@/config/text/settings.text";

const langTextMap = { en: enSettings, es: esSettings, ru: ruSettings, hi: hiSettings } as const;

const LANGUAGES: { value: AppLanguage; label: string }[] = [
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "ru", label: "Русский" },
  { value: "hi", label: "हिन्दी" },
];

const PERMISSION_ITEMS = [
  { key: "camera", textKey: "camera", icon: Camera },
  { key: "microphone", textKey: "microphone", icon: Mic },
  { key: "geolocation", textKey: "location", icon: MapPin },
  { key: "clipboard", textKey: "clipboard", icon: Clipboard },
] as const;

type PermissionKey = (typeof PERMISSION_ITEMS)[number]["key"];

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
  const { data: session } = useSession();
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
      const res = await fetch("/api/identity/pair");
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
      const res = await fetch("/api/identity/pair", {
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
      const res = await fetch(`/api/identity/pair?id=${encodeURIComponent(tokenId)}`, {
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

  const handleConnectGoogle = async () => {
    setMessage(null);
    window.location.href = getGoogleOAuthUrl("/dashboard/settings");
  };

  const user = session?.user as { username?: string | null; email?: string | null } | undefined;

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
                  <p className="mt-0.5 truncate text-sm font-medium text-ink">{identity?.username || user?.username || t.notSet}</p>
                </div>
                <div className="rounded-xl bg-cream px-3 py-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-mutedInk">{t.email}</p>
                  <p className="mt-0.5 truncate text-sm font-medium text-ink">{user?.email || t.notSet}</p>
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
                  <div className="mt-2 flex flex-wrap gap-2">
                    {LANGUAGES.map((language) => (
                      <button
                        key={language.value}
                        type="button"
                        onClick={() => void updatePreferences({ language: language.value })}
                        className={cn(
                          "rounded-xl border px-3 py-1.5 text-xs font-semibold transition",
                          preferences.language === language.value
                            ? "border-leaf bg-leaf-soft text-leaf"
                            : "border-line bg-surface text-ink-soft hover:text-ink"
                        )}
                      >
                        {language.label}
                      </button>
                    ))}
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
                {/* Google Auth */}
                {!identity?.hasGoogleAuth ? (
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-line p-3">
                    <div>
                      <p className="text-xs font-semibold text-ink">{t.connectGoogle}</p>
                      <p className="text-[11px] text-mutedInk">{t.connectGoogleDesc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleConnectGoogle()}
                      className="rounded-lg bg-leaf px-3 py-1.5 text-[11px] font-semibold text-bg transition hover:bg-leaf/90"
                    >
                      {t.connectGoogle}
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 rounded-xl border border-leaf/30 bg-leaf-soft p-3">
                    <Check className="h-4 w-4 text-leaf" />
                    <div>
                      <p className="text-xs font-semibold text-ink">{t.googleConnected}</p>
                      <p className="text-[11px] text-mutedInk">{t.googleConnectedDesc}</p>
                    </div>
                  </div>
                )}

                {/* Token generation — only for username-only users */}
                {identity?.hasUsername && !identity?.hasGoogleAuth ? (
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-semibold text-ink">{t.devicePairing}</p>
                      <p className="text-[11px] text-mutedInk">{t.devicePairingDesc}</p>
                    </div>

                    {/* Create Token button */}
                    <button
                      type="button"
                      onClick={() => {
                        setTokenName("");
                        setTokenExpiry("1d");
                        setShowCreateTokenDialog(true);
                      }}
                      className="app-btn-primary !py-2 text-xs"
                    >
                      {t.generateToken}
                    </button>

                    {/* Token table */}
                    <div className="space-y-2">
                      {tokensLoading ? (
                        <div className="flex items-center gap-2 py-4 text-xs text-mutedInk">
                          <Loader2 className="h-3 w-3 animate-spin" />
                          Loading tokens...
                        </div>
                      ) : tokens.length === 0 ? (
                        <p className="py-4 text-center text-xs text-mutedInk">{t.tokenTable.noTokens}</p>
                      ) : (
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead className="text-[11px]">{t.tokenTable.name}</TableHead>
                              <TableHead className="text-[11px]">{t.tokenTable.expires}</TableHead>
                              <TableHead className="text-[11px] text-right">{t.tokenTable.actions}</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {tokens.map((token) => (
                              <TableRow key={token.id}>
                                <TableCell className="text-xs font-medium">{token.name}</TableCell>
                                <TableCell className="text-[11px] text-mutedInk">{formatDate(token.expiresAt)}</TableCell>
                                <TableCell className="text-right">
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(token.id)}
                                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2 py-1 text-[10px] font-semibold text-red-600 transition hover:bg-red-50"
                                    title={t.tokenTable.revoke}
                                  >
                                    <Trash2 className="h-3 w-3" />
                                    {t.tokenTable.revoke}
                                  </button>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      )}
                    </div>
                  </div>
                ) : null}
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

      {/* Confirm Delete Dialog */}
      <Dialog open={!!confirmDeleteId} onOpenChange={(open) => { if (!open) setConfirmDeleteId(null) }}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Trash2 className="h-5 w-5 text-red-500" />
              {t.tokenTable.revoke}
            </DialogTitle>
            <DialogDescription>
              {t.tokenTable.revokeConfirm}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setConfirmDeleteId(null)}>
              {t.tokenDialog.cancel}
            </Button>
            <Button
              variant="destructive"
              onClick={async () => {
                if (!confirmDeleteId) return;
                await handleDeleteToken(confirmDeleteId);
                setConfirmDeleteId(null);
              }}
              disabled={deletingId !== null}
            >
              {deletingId !== null ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              {t.tokenTable.revoke}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Token Dialog */}
      <Dialog open={showCreateTokenDialog} onOpenChange={setShowCreateTokenDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <KeyRound className="h-5 w-5 text-leaf" />
              {t.generateToken}
            </DialogTitle>
            <DialogDescription>
              {t.devicePairingDesc}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="token-name">{t.tokenNameLabel}</Label>
              <Input
                id="token-name"
                value={tokenName}
                onChange={(e) => setTokenName(e.target.value)}
                placeholder={t.tokenNamePlaceholder}
                autoFocus
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="token-expiry">{t.tokenExpiresIn}</Label>
              <select
                id="token-expiry"
                value={tokenExpiry}
                onChange={(e) => setTokenExpiry(e.target.value)}
                className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-leaf"
              >
                {Object.entries(t.expiresInOptions).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>

            <p className="text-[11px] text-amber-700">⚠ {t.tokenWarning}</p>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setShowCreateTokenDialog(false)}
            >
              {t.tokenDialog.cancel}
            </Button>
            <Button
              onClick={() => void handleGenerateToken()}
              disabled={tokenLoading || !tokenName.trim()}
            >
              {tokenLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              {t.tokenDialog.create}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* One-time token dialog */}
      <Dialog open={showTokenDialog} onOpenChange={(open) => { if (!open) handleTokenDialogClose() }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <KeyRound className="h-5 w-5 text-leaf" />
              {t.tokenDialog.title}
            </DialogTitle>
            <DialogDescription>
              {t.tokenDialog.description}
            </DialogDescription>
          </DialogHeader>

          {generatedToken && (
            <div className="space-y-3">
              <div className="rounded-lg bg-cream p-3">
                <code className="block break-all rounded bg-surface px-3 py-2 font-mono text-xs text-ink select-all">
                  {generatedToken}
                </code>
              </div>
              <button
                type="button"
                onClick={() => void handleCopyToken()}
                className={cn(
                  "flex w-full items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition",
                  tokenCopied
                    ? "border-leaf bg-leaf-soft text-leaf"
                    : "border-line bg-surface text-ink hover:bg-cream"
                )}
              >
                {tokenCopied ? (
                  <>
                    <Check className="h-4 w-4" />
                    {t.tokenDialog.copied}
                  </>
                ) : (
                  <>
                    <Clipboard className="h-4 w-4" />
                    {t.copyToken}
                  </>
                )}
              </button>
              <p className="text-[10px] text-amber-700">⚠ {t.tokenWarning}</p>
            </div>
          )}

          <DialogFooter>
            <button
              type="button"
              onClick={handleTokenDialogClose}
              className="app-btn-primary w-full text-xs"
            >
              {t.tokenDialog.close}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
