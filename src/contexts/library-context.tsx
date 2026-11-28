"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { ImageEntry, ROOT_FOLDER } from "@/lib/types";
import { useIdentity } from "@/components/identity/identity-provider";

type LocalImage = Record<string, any>;

function normalize(raw: LocalImage, deleted: boolean): ImageEntry {
  return {
    id: String(raw.id),
    link: raw.link || "",
    view: raw.view || "",
    title: raw.title || "untitled",
    size: Number(raw.size) || 0,
    type: raw.type || "image/jpeg",
    createdOn: raw.createdOn || new Date().toISOString(),
    favorite: !!raw.favorite,
    folder: typeof raw.folder === "string" && raw.folder.startsWith("://") ? raw.folder : ROOT_FOLDER,
    deleted,
    deletedOn: raw.deletedOn,
  };
}

function readLocal(key: string): LocalImage[] {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]") || [];
  } catch {
    return [];
  }
}

interface LibraryContextValue {
  loading: boolean;
  images: ImageEntry[];
  trash: ImageEntry[];
  storageUsed: number;
  quotaExceeded: boolean;
  isSignedIn: boolean;
  addImage: (entry: Omit<ImageEntry, "favorite" | "folder" | "deleted" | "createdOn"> & { folder?: string }) => Promise<boolean>;
  softDelete: (id: string) => Promise<void>;
  restore: (id: string) => Promise<void>;
  purge: (id: string) => Promise<void>;
  toggleFavorite: (id: string) => Promise<void>;
  moveImage: (id: string, folder: string) => Promise<void>;
  renameImage: (id: string, title: string) => Promise<void>;
  refresh: () => Promise<void>;
}

const LibraryContext = createContext<LibraryContextValue | null>(null);

export function useLibrary(): LibraryContextValue {
  const ctx = useContext(LibraryContext);
  if (!ctx) throw new Error("useLibrary must be used within LibraryProvider");
  return ctx;
}

export function LibraryProvider({ children }: { children: React.ReactNode }) {
  const { identity, loading: identityLoading, refresh: refreshIdentity } = useIdentity();
  const [images, setImages] = useState<ImageEntry[]>([]);
  const [trash, setTrash] = useState<ImageEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const migratingRef = useRef(false);

  const refresh = useCallback(async () => {
    if (!identity) {
      setImages([]);
      setTrash([]);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/v1/library", { cache: "no-store" });
      const data = await res.json();
      if (data.success) {
        setImages((data.images || []).filter((i: ImageEntry) => !i.deleted));
        setTrash((data.images || []).filter((i: ImageEntry) => i.deleted));
      } else {
        setImages([]);
        setTrash([]);
      }
    } catch {
      setImages([]);
      setTrash([]);
    } finally {
      setLoading(false);
    }
  }, [identity]);

  useEffect(() => {
    if (identityLoading) return;
    if (!identity) {
      setImages([]);
      setTrash([]);
      setLoading(false);
      migratingRef.current = false;
      return;
    }

    const run = async () => {
      if (!migratingRef.current) {
        migratingRef.current = true;
        const links = readLocal("links");
        const localTrash = readLocal("trash");
        if (links.length || localTrash.length) {
          try {
            const res = await fetch("/api/v1/library/migrate", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ links, trash: localTrash }),
            });
            const data = await res.json();
            if (data.success) {
              localStorage.removeItem("links");
              localStorage.removeItem("trash");
              await refreshIdentity();
            }
          } catch {
            // Keep the local copy for another attempt.
          }
        }
      }
      await refresh();
    };

    setLoading(true);
    void run();
  }, [identity, identityLoading, refresh, refreshIdentity]);

  const storageUsed = useMemo(() => {
    const active = images.reduce((s, i) => s + i.size, 0);
    const deleted = trash.reduce((s, i) => s + i.size, 0);
    return active + deleted;
  }, [images, trash]);

  const limitBytes = identity?.limits.normalBytes ?? null;
  const quotaExceeded = limitBytes !== null && storageUsed >= limitBytes;

  const addImage = useCallback(
    async (entry: Omit<ImageEntry, "favorite" | "folder" | "deleted" | "createdOn"> & { folder?: string }) => {
      if (!identity) return false;

      const full: ImageEntry = {
        ...entry,
        createdOn: new Date().toISOString(),
        favorite: false,
        folder: entry.folder || ROOT_FOLDER,
        deleted: false,
      };

      try {
        const res = await fetch("/api/v1/library/items", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(full),
        });
        const data = await res.json();
        if (data.success) {
          setImages((prev) => (prev.some((i) => i.id === full.id) ? prev : [...prev, full]));
          await refreshIdentity();
          return true;
        }
        return false;
      } catch {
        return false;
      }
    },
    [identity, refreshIdentity]
  );

  const softDelete = useCallback(
    async (id: string) => {
      if (!identity) return;
      const item = images.find((i) => i.id === id);
      await fetch("/api/v1/library/items", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      }).catch(() => {});
      setImages((prev) => prev.filter((i) => i.id !== id));
      if (item) {
        setTrash((prev) => [...prev, { ...item, deleted: true, deletedOn: new Date().toISOString() }]);
      }
      await refreshIdentity();
    },
    [identity, images, refreshIdentity]
  );

  const restore = useCallback(
    async (id: string) => {
      if (!identity) return;
      await fetch("/api/v1/library/items", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, restore: true }),
      }).catch(() => {});
      await refresh();
    },
    [identity, refresh]
  );

  const purge = useCallback(
    async (id: string) => {
      if (!identity) return;
      await fetch("/api/v1/library/items", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, purge: true }),
      }).catch(() => {});
      await refresh();
      await refreshIdentity();
    },
    [identity, refresh, refreshIdentity]
  );

  const toggleFavorite = useCallback(
    async (id: string) => {
      if (!identity) return;
      const item = images.find((i) => i.id === id);
      setImages((prev) => prev.map((i) => (i.id === id ? { ...i, favorite: !i.favorite } : i)));
      await fetch("/api/v1/library/items", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, favorite: !item?.favorite }),
      }).catch(() => {});
    },
    [identity, images]
  );

  const moveImage = useCallback(
    async (id: string, folder: string) => {
      if (!identity) return;
      setImages((prev) => prev.map((i) => (i.id === id ? { ...i, folder } : i)));
      await fetch("/api/v1/library/items", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, folder }),
      }).catch(() => {});
    },
    [identity]
  );

  const renameImage = useCallback(
    async (id: string, title: string) => {
      if (!identity) return;
      const nextTitle = title.trim();
      if (!nextTitle) return;
      setImages((prev) => prev.map((i) => (i.id === id ? { ...i, title: nextTitle } : i)));
      await fetch("/api/v1/library/items", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, title: nextTitle }),
      }).catch(() => {});
    },
    [identity]
  );

  const value = useMemo(
    () => ({
      loading: identityLoading || loading,
      images,
      trash,
      storageUsed,
      quotaExceeded,
      isSignedIn: identity?.authenticated === true,
      addImage,
      softDelete,
      restore,
      purge,
      toggleFavorite,
      moveImage,
      renameImage,
      refresh,
    }),
    [identityLoading, loading, identity, images, trash, storageUsed, quotaExceeded, addImage, softDelete, restore, purge, toggleFavorite, moveImage, renameImage, refresh]
  );

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}
