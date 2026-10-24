export const USERNAME_REGEX = /^[a-z0-9][a-z0-9._-]{2,29}$/;

const RESERVED_USERNAMES = new Set([
  "admin",
  "administrator",
  "root",
  "system",
  "support",
  "help",
  "api",
  "auth",
  "login",
  "signin",
  "signup",
  "settings",
  "dashboard",
  "upload",
  "group",
  "groups",
  "policy",
  "privacy",
  "terms",
  "security",
  "pikdb",
  "arkynox",
  "null",
  "undefined",
  "anonymous",
  "guest",
]);

export function normalizeUsername(value: unknown): string {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

export interface UsernameValidation {
  ok: boolean;
  username: string;
  error?: string;
}

export function validateUsername(value: unknown): UsernameValidation {
  const username = normalizeUsername(value);

  if (!username) {
    return { ok: false, username, error: "Username is required." };
  }
  if (username.length < 3 || username.length > 30) {
    return { ok: false, username, error: "Username must be 3 to 30 characters long." };
  }
  if (!USERNAME_REGEX.test(username)) {
    return {
      ok: false,
      username,
      error: "Use only lowercase letters, numbers, dots, underscores, and hyphens.",
    };
  }
  if (RESERVED_USERNAMES.has(username)) {
    return { ok: false, username, error: "This username is reserved." };
  }

  return { ok: true, username };
}
