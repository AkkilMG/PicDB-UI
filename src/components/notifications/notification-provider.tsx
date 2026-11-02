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
import { useSettings } from "@/contexts/settings-context";
import type { PermissionValue } from "@/lib/preferences";

export interface AppNotification {
  _id: string;
  title: string;
  body: string;
  deleted?: boolean;
  createdAt?: string;
}

interface NotificationContextValue {
  notifications: AppNotification[];
  unreadCount: number;
  loading: boolean;
  permission: PermissionValue;
  readIds: Set<string>;
  refresh: () => Promise<void>;
  requestPermission: () => Promise<PermissionValue>;
  markAllRead: () => Promise<void>;
  markOneRead: (id: string) => Promise<void>;
}

const NotificationContext = createContext<NotificationContextValue | undefined>(undefined);

const SEEN_KEY = "pikdb_seen_notifications";
const READ_KEY = "pikdb_read_notifications";
const POLL_INTERVAL_MS = 60_000;

function notificationTime(notification: AppNotification): number {
  if (notification.createdAt) {
    const value = new Date(notification.createdAt).getTime();
    if (!Number.isNaN(value)) return value;
  }
  if (/^[a-f0-9]{24}$/i.test(notification._id)) {
    return Number.parseInt(notification._id.slice(0, 8), 16) * 1000;
  }
  return 0;
}

function readSeenIds(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = window.localStorage.getItem(SEEN_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function writeSeenIds(ids: Set<string>) {
  try {
    window.localStorage.setItem(SEEN_KEY, JSON.stringify([...ids].slice(-200)));
  } catch {
    // Ignore storage failures.
  }
}

function readReadIds(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = window.localStorage.getItem(READ_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function writeReadIds(ids: Set<string>) {
  try {
    window.localStorage.setItem(READ_KEY, JSON.stringify([...ids].slice(-500)));
  } catch {
    // Ignore storage failures.
  }
}

function toPermissionValue(value: NotificationPermission | PermissionState): PermissionValue {
  if (value === "granted" || value === "denied" || value === "prompt") return value;
  return "unknown";
}

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const { preferences, loading: settingsLoading, updatePreferences, markNotificationsRead } =
    useSettings();
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [readIds, setReadIds] = useState<Set<string>>(() => readReadIds());
  const [permission, setPermission] = useState<PermissionValue>(() => {
    if (typeof window === "undefined" || !("Notification" in window)) return "unsupported";
    return toPermissionValue(Notification.permission);
  });
  const initializedRef = useRef(false);
  const registrationRef = useRef<ServiceWorkerRegistration | null>(null);
  const preferencesRef = useRef(preferences);

  useEffect(() => {
    preferencesRef.current = preferences;
  }, [preferences]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("Notification" in window)) {
      setPermission("unsupported");
      return;
    }
    setPermission(toPermissionValue(Notification.permission));

    if (!navigator.permissions?.query) return;
    let cancelled = false;
    navigator.permissions
      .query({ name: "notifications" as PermissionName })
      .then((status) => {
        if (cancelled) return;
        setPermission(toPermissionValue(status.state));
        status.onchange = () => setPermission(toPermissionValue(status.state));
      })
      .catch(() => {
        // Some browsers do not expose the notifications permission.
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        registrationRef.current = registration;
      })
      .catch((error) => {
        console.warn("Service worker registration failed:", error);
      });
  }, []);

  const showNativeNotification = useCallback((notification: AppNotification) => {
    if (typeof window === "undefined" || !("Notification" in window)) return;
    if (Notification.permission !== "granted") return;

    const options: NotificationOptions = {
      body: notification.body,
      icon: "/assets/logo/android-chrome-192x192.png",
      badge: "/assets/logo/pikdb-mark-64.png",
      tag: notification._id,
      data: { url: "/dashboard/notification" },
    };

    const registration = registrationRef.current;
    if (registration?.showNotification) {
      void registration.showNotification(notification.title || "PikDB", options);
      return;
    }

    try {
      new Notification(notification.title || "PikDB", options);
    } catch {
      // Notification constructor can throw in some embedded browsers.
    }
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/notification", { cache: "no-store" });
      if (!res.ok) {
        setNotifications([]);
        initializedRef.current = true;
        return;
      }
      const data = await res.json();
      const items: AppNotification[] = Array.isArray(data?.notifications)
        ? data.notifications.filter((item: AppNotification) => !item.deleted)
        : [];

      setNotifications(items);

      const seen = readSeenIds();
      const shouldNotify =
        initializedRef.current &&
        !settingsLoading &&
        preferencesRef.current.notifications.browserEnabled &&
        Notification.permission === "granted";

      if (shouldNotify) {
        for (const item of items) {
          if (!seen.has(item._id)) {
            showNativeNotification(item);
          }
        }
      }

      for (const item of items) seen.add(item._id);
      writeSeenIds(seen);
      initializedRef.current = true;
    } catch {
      setNotifications([]);
      initializedRef.current = true;
    } finally {
      setLoading(false);
    }
  }, [settingsLoading, showNativeNotification]);

  useEffect(() => {
    void refresh();
    const timer = window.setInterval(() => void refresh(), POLL_INTERVAL_MS);
    const onFocus = () => void refresh();
    const onVisibility = () => {
      if (document.visibilityState === "visible") void refresh();
    };

    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [refresh]);

  const requestPermission = useCallback(async (): Promise<PermissionValue> => {
    if (typeof window === "undefined" || !("Notification" in window)) {
      setPermission("unsupported");
      await updatePreferences({ permissions: { notifications: "unsupported" } });
      return "unsupported";
    }

    const result = await Notification.requestPermission();
    const value = toPermissionValue(result);
    setPermission(value);
    await updatePreferences({
      notifications: { permission: value, browserEnabled: value === "granted" },
      permissions: { notifications: value },
    });
    return value;
  }, [updatePreferences]);

  const markAllRead = useCallback(async () => {
    await markNotificationsRead();
    // Mark all current notifications as read in local state.
    const allIds = new Set(notifications.map((n) => n._id));
    setReadIds((prev) => {
      const next = new Set([...prev, ...allIds]);
      writeReadIds(next);
      return next;
    });
  }, [markNotificationsRead, notifications]);

  const markOneRead = useCallback(async (id: string) => {
    setReadIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set([...prev, id]);
      writeReadIds(next);
      return next;
    });
  }, []);

  const unreadCount = useMemo(() => {
    // Count notifications that haven't been marked as read (per-item).
    return notifications.filter((item) => !readIds.has(item._id)).length;
  }, [notifications, readIds]);

  const value = useMemo(
    () => ({
      notifications,
      unreadCount,
      loading,
      permission,
      readIds,
      refresh,
      requestPermission,
      markAllRead,
      markOneRead,
    }),
    [notifications, unreadCount, loading, permission, readIds, refresh, requestPermission, markAllRead, markOneRead]
  );

  return (
    <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error("useNotifications must be used within NotificationProvider");
  return ctx;
}
