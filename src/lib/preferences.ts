import type { Lang } from "@/config/text/languages";
import { ALL_LANGS } from "@/config/text/languages";

export type AppLanguage = Lang;

export type PermissionValue =
  | "granted"
  | "denied"
  | "prompt"
  | "unsupported"
  | "unknown";

export interface NotificationPreferences {
  browserEnabled: boolean;
  lastReadAt: string | null;
  permission?: PermissionValue;
}

export interface PermissionPreferences {
  camera?: PermissionValue;
  microphone?: PermissionValue;
  geolocation?: PermissionValue;
  notifications?: PermissionValue;
  clipboard?: PermissionValue;
  persistentStorage?: PermissionValue;
}

export type AppTheme = "light" | "dark" | "system";
export type AppTextSize = "normal" | "large" | "xlarge";

export interface UserPreferences {
  language: AppLanguage;
  theme: AppTheme;
  textSize: AppTextSize;
  sidebarCompact: boolean;
  notifications: NotificationPreferences;
  permissions: PermissionPreferences;
  updatedAt?: string;
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  language: "en",
  theme: "light",
  textSize: "normal",
  sidebarCompact: false,
  notifications: {
    browserEnabled: false,
    lastReadAt: null,
    permission: "unknown",
  },
  permissions: {},
};

const LANGUAGES: AppLanguage[] = ALL_LANGS;
const THEMES: AppTheme[] = ["light", "dark", "system"];
const TEXT_SIZES: AppTextSize[] = ["normal", "large", "xlarge"];
const PERMISSION_VALUES: PermissionValue[] = [
  "granted",
  "denied",
  "prompt",
  "unsupported",
  "unknown",
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readLanguage(value: unknown): AppLanguage | undefined {
  return typeof value === "string" && LANGUAGES.includes(value as AppLanguage)
    ? (value as AppLanguage)
    : undefined;
}

function readTheme(value: unknown): AppTheme | undefined {
  return typeof value === "string" && THEMES.includes(value as AppTheme)
    ? (value as AppTheme)
    : undefined;
}

function readTextSize(value: unknown): AppTextSize | undefined {
  return typeof value === "string" && TEXT_SIZES.includes(value as AppTextSize)
    ? (value as AppTextSize)
    : undefined;
}

function readPermission(value: unknown): PermissionValue | undefined {
  return typeof value === "string" && PERMISSION_VALUES.includes(value as PermissionValue)
    ? (value as PermissionValue)
    : undefined;
}

function readBoolean(value: unknown): boolean | undefined {
  return typeof value === "boolean" ? value : undefined;
}

function readNullableString(value: unknown): string | null | undefined {
  if (value === null) return null;
  if (typeof value === "string") return value;
  return undefined;
}

export function normalizePreferences(raw: unknown): UserPreferences {
  if (!isRecord(raw)) return { ...DEFAULT_PREFERENCES };

  const notifications = isRecord(raw.notifications) ? raw.notifications : {};
  const permissions = isRecord(raw.permissions) ? raw.permissions : {};

  return {
    language: readLanguage(raw.language) ?? DEFAULT_PREFERENCES.language,
    theme: readTheme(raw.theme) ?? DEFAULT_PREFERENCES.theme,
    textSize: readTextSize(raw.textSize) ?? DEFAULT_PREFERENCES.textSize,
    sidebarCompact: readBoolean(raw.sidebarCompact) ?? DEFAULT_PREFERENCES.sidebarCompact,
    notifications: {
      browserEnabled:
        readBoolean(notifications.browserEnabled) ?? DEFAULT_PREFERENCES.notifications.browserEnabled,
      lastReadAt:
        readNullableString(notifications.lastReadAt) ?? DEFAULT_PREFERENCES.notifications.lastReadAt,
      permission:
        readPermission(notifications.permission) ?? DEFAULT_PREFERENCES.notifications.permission,
    },
    permissions: {
      camera: readPermission(permissions.camera),
      microphone: readPermission(permissions.microphone),
      geolocation: readPermission(permissions.geolocation),
      notifications: readPermission(permissions.notifications),
      clipboard: readPermission(permissions.clipboard),
      persistentStorage: readPermission(permissions.persistentStorage),
    },
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : undefined,
  };
}

export function mergePreferences(
  current: UserPreferences,
  patch: unknown
): UserPreferences {
  if (!isRecord(patch)) return current;

  const notifications = isRecord(patch.notifications) ? patch.notifications : null;
  const permissions = isRecord(patch.permissions) ? patch.permissions : null;

  const next: UserPreferences = {
    ...current,
    notifications: { ...current.notifications },
    permissions: { ...current.permissions },
  };

  const language = readLanguage(patch.language);
  if (language) next.language = language;

  const theme = readTheme(patch.theme);
  if (theme) next.theme = theme;

  const textSize = readTextSize(patch.textSize);
  if (textSize) next.textSize = textSize;

  const compact = readBoolean(patch.sidebarCompact);
  if (compact !== undefined) next.sidebarCompact = compact;

  if (notifications) {
    const browserEnabled = readBoolean(notifications.browserEnabled);
    if (browserEnabled !== undefined) next.notifications.browserEnabled = browserEnabled;

    const lastReadAt = readNullableString(notifications.lastReadAt);
    if (lastReadAt !== undefined) next.notifications.lastReadAt = lastReadAt;

    const permission = readPermission(notifications.permission);
    if (permission) next.notifications.permission = permission;
  }

  if (permissions) {
    const keys: (keyof PermissionPreferences)[] = [
      "camera",
      "microphone",
      "geolocation",
      "notifications",
      "clipboard",
      "persistentStorage",
    ];
    for (const key of keys) {
      const value = readPermission(permissions[key]);
      if (value) next.permissions[key] = value;
    }
  }

  return next;
}
