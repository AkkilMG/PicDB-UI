"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useSession } from "next-auth/react";
import { useLanguage } from "@/contexts/language-context";
import {
  DEFAULT_PREFERENCES,
  normalizePreferences,
  type UserPreferences,
} from "@/lib/preferences";

const STORAGE_KEY = "pikdb_preferences";

interface SettingsContextValue {
  preferences: UserPreferences;
  loading: boolean;
  saving: boolean;
  persisted: boolean;
  refresh: () => Promise<void>;
  updatePreferences: (patch: Record<string, unknown>) => Promise<UserPreferences>;
  markNotificationsRead: () => Promise<void>;
}

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

function readLocalPreferences(): UserPreferences {
  if (typeof window === "undefined") return DEFAULT_PREFERENCES;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? normalizePreferences(JSON.parse(raw)) : DEFAULT_PREFERENCES;
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

function writeLocalPreferences(preferences: UserPreferences) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
  } catch {
    // Ignore storage failures (private mode, quota, etc.).
  }
}

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const { status } = useSession();
  const { lang, setLanguage } = useLanguage();
  const [preferences, setPreferences] = useState<UserPreferences>(DEFAULT_PREFERENCES);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [persisted, setPersisted] = useState(false);
  const appliedLanguage = useRef<string | null>(null);

  const applyPreferences = useCallback(
    (next: UserPreferences) => {
      setPreferences(next);
      writeLocalPreferences(next);

      if (next.language !== lang && appliedLanguage.current !== next.language) {
        appliedLanguage.current = next.language;
        setLanguage(next.language);
      }

      if (typeof document !== "undefined") {
        const prefersDark =
          typeof window !== "undefined" &&
          window.matchMedia?.("(prefers-color-scheme: dark)").matches;
        const shouldUseDark = next.theme === "system" && prefersDark;
        document.documentElement.classList.toggle("dark", shouldUseDark);
      }
    },
    [lang, setLanguage]
  );

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/settings", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load preferences");
      const data = await res.json();
      const next = normalizePreferences(data?.preferences);
      setPersisted(data?.persisted === true);
      applyPreferences(next);
    } catch {
      const local = readLocalPreferences();
      setPersisted(false);
      applyPreferences(local);
    } finally {
      setLoading(false);
    }
  }, [applyPreferences]);

  useEffect(() => {
    void refresh();
  }, [refresh, status]);

  const updatePreferences = useCallback(
    async (patch: Record<string, unknown>) => {
      setSaving(true);
      const local = normalizePreferences({
        ...preferences,
        ...patch,
        notifications: {
          ...preferences.notifications,
          ...(typeof patch.notifications === "object" && patch.notifications
            ? patch.notifications
            : {}),
        },
        permissions: {
          ...preferences.permissions,
          ...(typeof patch.permissions === "object" && patch.permissions
            ? patch.permissions
            : {}),
        },
      });

      applyPreferences(local);

      try {
        const res = await fetch("/api/settings", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(patch),
        });
        if (!res.ok) throw new Error("Failed to save preferences");
        const data = await res.json();
        const saved = normalizePreferences(data?.preferences);
        setPersisted(data?.persisted === true);
        applyPreferences(saved);
        return saved;
      } catch {
        setPersisted(false);
        writeLocalPreferences(local);
        return local;
      } finally {
        setSaving(false);
      }
    },
    [applyPreferences, preferences]
  );

  const markNotificationsRead = useCallback(async () => {
    await updatePreferences({
      notifications: { lastReadAt: new Date().toISOString() },
    });
  }, [updatePreferences]);

  const value = useMemo(
    () => ({
      preferences,
      loading,
      saving,
      persisted,
      refresh,
      updatePreferences,
      markNotificationsRead,
    }),
    [
      preferences,
      loading,
      saving,
      persisted,
      refresh,
      updatePreferences,
      markNotificationsRead,
    ]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
  return ctx;
}
