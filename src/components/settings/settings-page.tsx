"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import {
  Bell,
  Camera,
  Check,
  Clipboard,
  Loader2,
  MapPin,
  Mic,
  Monitor,
  PanelLeft,
  ShieldCheck,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { useSettings } from "@/contexts/settings-context";
import { useNotifications } from "@/components/notifications/notification-provider";
import { useLanguage } from "@/contexts/language-context";
import { Switch } from "@/components/ui/switch";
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
  prompt: "bg-amberAccent/15 text-[#8a6a24]",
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

export default function SettingsPage() {
  const { data: session } = useSession();
  const { lang } = useLanguage();
  const t = langTextMap[lang] ?? enSettings;
  const { preferences, loading, saving, persisted, updatePreferences } = useSettings();
  const { permission, requestPermission, refresh } = useNotifications();
  const [permissions, setPermissions] = useState<Record<string, PermissionValue>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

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

  const user = session?.user as { name?: string | null; email?: string | null } | undefined;

  return (
    <div className="space-y-6">
      <div>
        <p className="app-label">{t.label}</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{t.title}</h1>
        <p className="mt-1 text-sm text-ink-soft">{t.subtitle}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <section className="app-card p-5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-leaf" />
              <h2 className="text-sm font-semibold text-ink">{t.profile}</h2>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-cream px-3 py-2.5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-mutedInk">{t.name}</p>
                <p className="mt-0.5 truncate text-sm font-medium text-ink">{user?.name || t.notSet}</p>
              </div>
              <div className="rounded-xl bg-cream px-3 py-2.5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-mutedInk">{t.email}</p>
                <p className="mt-0.5 truncate text-sm font-medium text-ink">{user?.email || t.notSet}</p>
              </div>
            </div>
          </section>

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
                          : "border-line bg-white text-ink-soft hover:text-ink"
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
                  {(["light", "system"] as const).map((theme) => (
                    <button
                      key={theme}
                      type="button"
                      onClick={() => void updatePreferences({ theme })}
                      className={cn(
                        "rounded-md px-2.5 py-1 text-[11px] font-semibold capitalize transition",
                        preferences.theme === theme ? "bg-white text-ink shadow-sm" : "text-mutedInk"
                      )}
                    >
                      {theme === "light" ? t.themeLight : t.themeSystem}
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
        </div>

        <div className="space-y-6">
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

          <div className="app-card p-4">
            <div className="flex items-center justify-between text-[11px] text-mutedInk">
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
            {message && <p className="mt-2 text-[11px] text-ink-soft">{message}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
