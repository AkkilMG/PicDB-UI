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
import { useSession } from "@/contexts/auth-context";
import { useLanguage } from "@/contexts/language-context";
import { ALL_LANGS, isRtl } from "@/config/text/languages";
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
    const parsed = raw ? normalizePreferences(JSON.parse(raw)) : DEFAULT_PREFERENCES;
    // `lang` predates the preferences object; keep it authoritative so
    // existing visitors don't get their language reset on first load.
    const legacyLang = window.localStorage.getItem("lang");
    if (legacyLang && ALL_LANGS.includes(legacyLang as any)) {
      return { ...parsed, language: legacyLang as UserPreferences["language"] };
    }
    return parsed;
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

function writeLocalPreferences(preferences: UserPreferences) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    window.localStorage.setItem("lang", preferences.language);
    window.localStorage.setItem("pk-theme", preferences.theme);
    window.localStorage.setItem("pk-fs", preferences.textSize);
  } catch {
    // Ignore storage failures (private mode, quota, etc.).
  }
}

const TEXT_SIZE_PX: Record<UserPreferences["textSize"], string> = {
  normal: "16px",
  large: "18px",
  xlarge: "20px",
};

function resolveDark(theme: UserPreferences["theme"]) {
  if (theme === "dark") return true;
  if (theme === "system") {
    return typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  }
  return false;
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
        const dark = resolveDark(next.theme);
        const root = document.documentElement;
        root.classList.toggle("dark", dark);
        root.dataset.theme = dark ? "dark" : "light";
        root.style.fontSize = TEXT_SIZE_PX[next.textSize] ?? TEXT_SIZE_PX.normal;
        root.lang = next.language;
        root.dir = isRtl(next.language) ? "rtl" : "ltr";
        try {
          window.localStorage.setItem("pk-theme", next.theme);
          window.localStorage.setItem("pk-fs", next.textSize);
        } catch {
          // Ignore storage failures.
        }
      }
    },
    [lang, setLanguage]
  );

  // React to OS theme changes while the user is on "system".
  useEffect(() => {
    if (typeof window === "undefined" || preferences.theme !== "system") return;
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark = mql.matches;
      document.documentElement.classList.toggle("dark", dark);
      document.documentElement.dataset.theme = dark ? "dark" : "light";
    };
    mql.addEventListener("change", apply);
    return () => mql.removeEventListener("change", apply);
  }, [preferences.theme]);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/settings", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load preferences");
      const data = await res.json();
      const persisted = data?.persisted === true;
      // Guests have no server-side preferences, so keep their device choices
      // instead of resetting theme, language and text size to the defaults.
      const next = persisted
        ? normalizePreferences(data?.preferences)
        : readLocalPreferences();
      setPersisted(persisted);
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
        const res = await fetch("/api/v1/settings", {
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
