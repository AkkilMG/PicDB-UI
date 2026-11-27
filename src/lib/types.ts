export const ROOT_FOLDER = "://";

export interface ImageEntry {
  id: string;
  link: string;
  view: string;
  title: string;
  size: number;
  type: string;
  createdOn: string;
  favorite: boolean;
  folder: string;
  deleted: boolean;
  deletedOn?: string;
  /** When true the file is gated by the /s password-unlock flow. */
  secured?: boolean;
  /** The https://d1.pikdb.com/s/:id link (present when secured). */
  secure?: string;
}

export interface LibraryDoc {
  _id: string;
  images: ImageEntry[];
  totalStoredBytes: number;
  updatedAt: Date;
}

export interface FolderMarker {
  _id?: string;
  id?: string;
  userId: string;
  path: string;
  name: string;
  createdAt: string;
}

export const ANONYMOUS_STORAGE_LIMIT_BYTES = 100 * 1024 * 1024;
export const MAX_IMAGE_SIZE_BYTES = 65 * 1024 * 1024;

export function joinFolder(parent: string, name: string): string {
  const base = parent === ROOT_FOLDER || parent === "" ? ROOT_FOLDER : parent.endsWith("/") ? parent : parent + "/";
  return base + name;
}

export function parentOf(path: string): string {
  if (path === ROOT_FOLDER) return ROOT_FOLDER;
  const trimmed = path.endsWith("/") ? path.slice(0, -1) : path;
  const idx = trimmed.lastIndexOf("/");
  if (idx <= 2) return ROOT_FOLDER;
  return trimmed.slice(0, idx);
}

export function folderName(path: string): string {
  if (path === ROOT_FOLDER) return "Root";
  const trimmed = path.endsWith("/") ? path.slice(0, -1) : path;
  return trimmed.slice(trimmed.lastIndexOf("/") + 1);
}

export function pathSegments(path: string): { name: string; path: string }[] {
  if (path === ROOT_FOLDER || path === "") return [];
  const trimmed = path.endsWith("/") ? path.slice(0, -1) : path;
  const withoutRoot = trimmed.startsWith("://") ? trimmed.slice(3) : trimmed;
  if (!withoutRoot) return [];
  const parts = withoutRoot.split("/");
  const segments: { name: string; path: string }[] = [];
  let acc = ROOT_FOLDER;
  for (const part of parts) {
    if (!part) continue;
    acc = joinFolder(acc, part);
    segments.push({ name: part, path: acc });
  }
  return segments;
}

export function isAncestor(ancestor: string, descendant: string): boolean {
  if (ancestor === ROOT_FOLDER) return descendant !== ROOT_FOLDER;
  return descendant.startsWith(ancestor.endsWith("/") ? ancestor : ancestor + "/");
}

/**
 * Build a canonical URL for a virtual folder path.
 * Each segment is encoded individually so spaces, unicode and reserved
 * characters survive the round-trip through the catch-all route.
 */
export function folderHref(path: string): string {
  if (!path || path === ROOT_FOLDER) return "/dashboard";
  const withoutRoot = path.startsWith(ROOT_FOLDER) ? path.slice(ROOT_FOLDER.length) : path;
  const encoded = withoutRoot
    .split("/")
    .filter(Boolean)
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return encoded ? `/dashboard/${encoded}` : "/dashboard";
}

/** Folder names that would collide with static dashboard routes. */
export const RESERVED_ROOT_FOLDER_NAMES = new Set([
  "dashboard",
  "favorite",
  "folder",
  "group-room",
  "notification",
  "report",
  "settings",
  "trash",
  "upload",
]);

export function isReservedRootFolderName(name: string): boolean {
  return RESERVED_ROOT_FOLDER_NAMES.has(name.trim().toLowerCase());
}

export function isValidFolderSegment(segment: string): boolean {
  return (
    segment.length > 0 &&
    segment.length <= 64 &&
    segment !== "." &&
    segment !== ".." &&
    !segment.includes("/") &&
    !segment.includes("\\") &&
    !/[\u0000-\u001f]/.test(segment)
  );
}

export interface GroupDetails {
  id: string
  name: string
  code: string
  createdAt: string
  username: string
  memberCount: number
}

export interface Member {
  id: string
  username: string
  joinedAt: string
}

export interface ImageMessage {
  id: string
  imageUrl: string
  downloadUrl: string
  viewUrl: string
  username: string
  timestamp: string
  title?: string
  size?: number
}
