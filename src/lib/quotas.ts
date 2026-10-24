export const NORMAL_GUEST_STORAGE_LIMIT_BYTES = 100 * 1024 * 1024;
export const GROUP_GUEST_STORAGE_LIMIT_BYTES = 50 * 1024 * 1024;
export const GUEST_STORAGE_LIMIT_BYTES = NORMAL_GUEST_STORAGE_LIMIT_BYTES;

export function storageLimitFor(accountType: "guest" | "account" | null | undefined): number | null {
  return accountType === "account" ? null : NORMAL_GUEST_STORAGE_LIMIT_BYTES;
}

export function groupStorageLimitFor(accountType: "guest" | "account" | null | undefined): number | null {
  return accountType === "account" ? null : GROUP_GUEST_STORAGE_LIMIT_BYTES;
}

export function formatStorageSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 MB";
  if (bytes >= 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${bytes} bytes`;
}
