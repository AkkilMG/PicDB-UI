"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronRight,
  FolderIcon,
  FolderPlus,
  Home,
  Info,
  Loader2,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import Joyride, { CallBackProps, STATUS } from "react-joyride";
import { FaLightbulb } from "react-icons/fa6";

import MainDashboardList from "./list";
import StorageDrawer from "./storage-drawer";
import UploadMobileResult from "../../upload/upload_result_mobile";
import UploadResult from "../../upload/upload_result";
import QuotaBanner from "../quota-banner";
import MoveImageDialog from "../folder/move-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FolderGridSkeleton, LibraryGridSkeleton } from "@/components/ui/shimmer";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { enDashboard, esDashboard, hiDashboard, ruDashboard } from "@/config/text/dashboard.text";
import { dashboardSteps } from "@/config/steps.tutorial";
import { useLanguage } from "@/contexts/language-context";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useLibrary } from "@/contexts/library-context";
import { useIdentity } from "@/components/identity/identity-provider";
import { toast } from "@/hooks/use-toast";
import {
  createFolder,
  deleteFolder,
  fetchFolders,
  renameFolder,
  type FolderEntry,
} from "@/lib/folder";
import {
  folderHref,
  folderName,
  joinFolder,
  parentOf,
  pathSegments,
  ROOT_FOLDER,
} from "@/lib/types";

const langTextMap = { en: enDashboard, es: esDashboard, ru: ruDashboard, hi: hiDashboard } as const;

interface DashboardProps {
  currentPath?: string;
}

export default function Dashboard({ currentPath = ROOT_FOLDER }: DashboardProps) {
  const router = useRouter();
  const { lang } = useLanguage();
  const data = useMemo(() => langTextMap[lang] ?? enDashboard, [lang]);
  const isMobile = useMediaQuery(720);
  const { identity } = useIdentity();
  const isAccount = identity?.accountType === "account";
  const {
    images,
    loading,
    isSignedIn,
    softDelete,
    toggleFavorite,
    moveImage,
    renameImage,
    refresh,
  } = useLibrary();

  const [link, setLink] = useState("");
  const [title, setTitle] = useState("");
  const [view, setView] = useState("");
  const [id, setId] = useState("");
  const [close, setClose] = useState(true);

  const [query, setQuery] = useState("");
  const [explicitFolders, setExplicitFolders] = useState<FolderEntry[]>([]);
  const [foldersLoading, setFoldersLoading] = useState(true);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [creating, setCreating] = useState(false);
  const [renameTarget, setRenameTarget] = useState<FolderEntry | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [renaming, setRenaming] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<FolderEntry | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [moveTarget, setMoveTarget] = useState<string | null>(null);

  const [renameImageId, setRenameImageId] = useState("");
  const [renameImageValue, setRenameImageValue] = useState("");
  const [renamingImage, setRenamingImage] = useState(false);

  const [storageOpen, setStorageOpen] = useState(false);
  const [runTutorial, setRunTutorial] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [tutorialOpen, setTutorialOpen] = useState(true);

  const fv = data.folderView;
  const isRoot = currentPath === ROOT_FOLDER;
  const segments = useMemo(() => pathSegments(currentPath), [currentPath]);
  const displayName = isRoot ? fv.allFiles : folderName(currentPath);

  useEffect(() => {
    setIsClient(true);
    const tutorial = localStorage.getItem("tutorial");
    if (tutorial) {
      try {
        const tutorialObj = JSON.parse(tutorial);
        if (!tutorialObj.dashboard) {
          setRunTutorial(true);
          localStorage.setItem("tutorial", JSON.stringify({ ...tutorialObj, dashboard: true }));
        }
      } catch {
        /* ignore malformed tutorial state */
      }
    } else {
      setRunTutorial(true);
      localStorage.setItem(
        "tutorial",
        JSON.stringify({ upload: false, dashboard: false, trash: false, report: false })
      );
    }

    // Allow the chatbot's "Start tutorial" button to launch the tour on demand.
    const handleStart = () => {
      setStepIndex(0);
      setRunTutorial(true);
    };
    window.addEventListener("pikdb:start-tutorial", handleStart);
    try {
      if (sessionStorage.getItem("pikdb:autostart-tutorial")) {
        sessionStorage.removeItem("pikdb:autostart-tutorial");
        handleStart();
      }
    } catch {
      /* ignore */
    }
    return () => window.removeEventListener("pikdb:start-tutorial", handleStart);
  }, []);

  const loadFolders = useCallback(async () => {
    setFoldersLoading(true);
    if (!isSignedIn) {
      setExplicitFolders([]);
      setFoldersLoading(false);
      return;
    }
    const result = await fetchFolders(currentPath);
    if (result.success && result.folders) setExplicitFolders(result.folders);
    else setExplicitFolders([]);
    setFoldersLoading(false);
  }, [currentPath, isSignedIn]);

  useEffect(() => {
    void loadFolders();
  }, [loadFolders]);

  // The library provider lives at the app root and persists across navigation,
  // so it can hold a stale snapshot after an upload on /upload. Pull the latest
  // from the server whenever the dashboard mounts so new uploads show up without
  // a full reload. (No-op for anonymous visitors — they have no identity.)
  useEffect(() => {
    void refresh();
  }, [refresh]);

  // Folders can exist implicitly because an image lives inside them. This also
  // gives guests a useful folder view without access to the folder API.
  const implicitFolders = useMemo(() => {
    const base =
      currentPath === ROOT_FOLDER
        ? ROOT_FOLDER
        : currentPath.endsWith("/")
          ? currentPath
          : `${currentPath}/`;
    const map = new Map<string, FolderEntry>();
    for (const img of images) {
      if (!img.folder || img.folder === currentPath || !img.folder.startsWith(base)) continue;
      const rest = img.folder.slice(base.length);
      const segment = rest.split("/")[0];
      if (!segment) continue;
      const path = joinFolder(currentPath, segment);
      if (!map.has(path)) {
        map.set(path, { path, name: segment, createdAt: "", explicit: false });
      }
    }
    return [...map.values()];
  }, [images, currentPath]);

  const folders = useMemo(() => {
    const map = new Map<string, FolderEntry>();
    for (const folder of [...explicitFolders, ...implicitFolders]) {
      map.set(folder.path, folder);
    }
    return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
  }, [explicitFolders, implicitFolders]);

  const scopeImages = useMemo(
    () => (isRoot ? images : images.filter((img) => img.folder === currentPath)),
    [images, isRoot, currentPath]
  );

  const filteredImages = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return scopeImages;
    return scopeImages.filter(
      (img) =>
        img.title.toLowerCase().includes(needle) || img.folder.toLowerCase().includes(needle)
    );
  }, [scopeImages, query]);

  const visibleFolders = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return folders;
    return folders.filter((folder) => folder.name.toLowerCase().includes(needle));
  }, [folders, query]);

  const countInFolder = useCallback(
    (folderPath: string) =>
      images.reduce(
        (count, img) =>
          img.folder === folderPath || img.folder.startsWith(`${folderPath}/`) ? count + 1 : count,
        0
      ),
    [images]
  );

  const renameImageTarget = useMemo(
    () => images.find((img) => img.id === renameImageId) ?? null,
    [images, renameImageId]
  );

  useEffect(() => {
    if (!id) return;
    const found = images.find((item) => item.id === id);
    if (found) {
      setLink(found.link);
      setTitle(found.title);
      setView(found.view);
      setClose(false);
    }
  }, [id, images]);

  const handleClose = useCallback(() => {
    setClose(true);
    setId("");
    setLink("");
    setTitle("");
    setView("");
  }, []);

  const deleteList = useCallback(
    (imageId: string) => {
      void softDelete(imageId);
    },
    [softDelete]
  );

  const favoriteList = useCallback(
    (imageId: string) => {
      void toggleFavorite(imageId);
    },
    [toggleFavorite]
  );

  // Convert a file between secured (password-gated /s link) and normal.
  const secureList = useCallback(
    async (imageId: string) => {
      const target = images.find((img) => img.id === imageId);
      if (!target) return;
      // Password protection is a full-account feature — guests/anonymous are
      // prompted to sign in rather than being able to activate it.
      if (!isAccount) {
        if (window.confirm("Password protection requires a full account. Sign in now?")) {
          router.push("/signin");
        }
        return;
      }
      const makeSecure = !target.secured;
      let password = "";
      if (makeSecure) {
        password = window.prompt("Set a password to secure this file:")?.trim() || "";
        if (!password) return;
        if (password.length < 4) {
          toast({ title: "Password must be at least 4 characters" });
          return;
        }
      } else if (!window.confirm("Remove password protection from this file?")) {
        return;
      }
      try {
        const res = await fetch("/api/library/secure", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: imageId, action: makeSecure ? "secure" : "unsecure", password }),
        });
        const d = await res.json().catch(() => ({}));
        if (!res.ok || !d.success) {
          toast({ title: d.error || "Could not update the file" });
          return;
        }
        toast({ title: makeSecure ? "File is now secured" : "Password protection removed" });
        await refresh();
      } catch {
        toast({ title: "Could not reach the server" });
      }
    },
    [images, refresh, isAccount, router]
  );

  const openRenameImage = useCallback(
    (imageId: string) => {
      const target = images.find((img) => img.id === imageId);
      if (!target) return;
      setRenameImageId(imageId);
      setRenameImageValue(target.title);
    },
    [images]
  );

  const handleRenameImage = async () => {
    if (!renameImageTarget || !renameImageValue.trim()) return;
    setRenamingImage(true);
    await renameImage(renameImageTarget.id, renameImageValue);
    toast({ title: data.list.imageRenamed ?? "Image renamed" });
    setRenameImageId("");
    setRenameImageValue("");
    setRenamingImage(false);
  };

  const requireSignInForFolders = () => {
    toast({ title: fv.signInRequired, description: fv.signInRequiredBody });
  };

  const openCreateModal = () => {
    if (!isSignedIn) return requireSignInForFolders();
    setNewFolderName("");
    setShowCreateModal(true);
  };

  const handleCreate = async () => {
    const name = newFolderName.trim();
    if (!name) return;
    setCreating(true);
    const result = await createFolder(currentPath, name);
    if (result.success) {
      toast({ title: fv.createdTitle, description: fv.createdBody.replace("{name}", name) });
      setNewFolderName("");
      setShowCreateModal(false);
      void loadFolders();
    } else {
      toast({
        title: fv.errorTitle,
        description: result.error || fv.createFailed,
        variant: "destructive",
      });
    }
    setCreating(false);
  };

  const openRenameFolder = (folder: FolderEntry) => {
    if (!isSignedIn) return requireSignInForFolders();
    setRenameTarget(folder);
    setRenameValue(folder.name);
  };

  const handleRename = async () => {
    if (!renameTarget || !renameValue.trim()) return;
    setRenaming(true);
    const result = await renameFolder(renameTarget.path, renameValue.trim());
    if (result.success) {
      toast({ title: fv.renamedTitle });
      const wasCurrent = renameTarget.path === currentPath;
      setRenameTarget(null);
      setRenameValue("");
      await refresh();
      if (wasCurrent && result.newPath) {
        router.push(folderHref(result.newPath));
      } else {
        void loadFolders();
      }
    } else {
      toast({
        title: fv.errorTitle,
        description: result.error || fv.renameFailed,
        variant: "destructive",
      });
    }
    setRenaming(false);
  };

  const openDeleteFolder = (folder: FolderEntry) => {
    if (!isSignedIn) return requireSignInForFolders();
    setDeleteTarget(folder);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const result = await deleteFolder(deleteTarget.path);
    if (result.success) {
      toast({ title: fv.deletedTitle });
      const wasCurrent = deleteTarget.path === currentPath;
      const parent = parentOf(deleteTarget.path);
      setDeleteTarget(null);
      await refresh();
      if (wasCurrent) {
        router.push(folderHref(parent));
      } else {
        void loadFolders();
      }
    } else {
      toast({
        title: fv.errorTitle,
        description: result.error || fv.deleteFailed,
        variant: "destructive",
      });
    }
    setDeleting(false);
  };

  const handleJoyrideCallback = useCallback((joyrideData: CallBackProps) => {
    const { status, index, type }: any = joyrideData;
    if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {
      setRunTutorial(false);
      setStepIndex(0);
    } else {
      setStepIndex(index + (type === "step:after" ? 1 : 0));
    }
  }, []);

  useEffect(() => {
    if (tutorialOpen) {
      const timer = setTimeout(() => setTutorialOpen(false), 10000);
      return () => clearTimeout(timer);
    }
  }, [tutorialOpen]);

  return (
    <>
      {isClient && (
        <Joyride
          steps={dashboardSteps}
          continuous
          showSkipButton
          scrollToFirstStep
          showProgress
          run={runTutorial}
          stepIndex={stepIndex}
          callback={handleJoyrideCallback}
          styles={{ options: { primaryColor: "#5b8c3a", zIndex: 10000 } }}
        />
      )}

      {!tutorialOpen && (
        <div
          className="group fixed -ml-2 bottom-6 left-2 z-40 cursor-pointer sm:bottom-6 sm:left-2"
          onClick={() => setTutorialOpen(true)}
        >
          <div className="flex h-16 w-7 items-center justify-center rounded-r-full bg-amberAccent shadow-lg transition-colors hover:bg-amberAccent/90">
            <FaLightbulb className="h-5 w-5 pr-1 text-white group-hover:animate-pulse" />
          </div>
        </div>
      )}

      <div
        className={`fixed bottom-6 z-40 transition-all duration-500 ease-in-out ${
          tutorialOpen ? "left-6 sm:left-10" : "-left-full"
        }`}
      >
        <button
          className="flex items-center rounded-full bg-amberAccent px-4 py-4 text-[#141414] shadow-xl shadow-amberAccent/40 transition-colors hover:bg-amberAccent/90"
          onClick={() => setRunTutorial(true)}
        >
          <FaLightbulb className="inline-block h-5 w-5" />
          <span className="ml-2 hidden whitespace-nowrap font-semibold transition-opacity duration-200 sm:block">
            {data.main.tutorial}
          </span>
        </button>
      </div>

      {id && !close && (
        isMobile ? (
          <UploadMobileResult
            view={view}
            link={link}
            title={title}
            close={{ close, setClose: handleClose }}
          />
        ) : (
          <UploadResult
            view={view}
            link={link}
            title={title}
            close={{ close, setClose: handleClose }}
          />
        )
      )}

      <QuotaBanner text={data} />

      <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="app-label">{isRoot ? data.header.title : fv.folders}</p>
          <h1 className="mt-0.5 truncate text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {displayName}
          </h1>
          <p className="mt-1 text-sm text-mutedInk">
            {scopeImages.length} {data.list.items ?? "items"}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setStorageOpen(true)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-ink-soft transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf/30"
            aria-label={data.statistics.open ?? "Open storage details"}
            title={data.statistics.details ?? "Storage details"}
          >
            <Info className="h-4 w-4" />
          </button>
          {!isRoot && (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  openRenameFolder({
                    path: currentPath,
                    name: folderName(currentPath),
                    createdAt: "",
                    explicit: true,
                  })
                }
              >
                <Pencil className="h-4 w-4 sm:mr-1" />
                <span className="hidden sm:inline">{fv.rename}</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-red-600 hover:text-red-700"
                onClick={() =>
                  openDeleteFolder({
                    path: currentPath,
                    name: folderName(currentPath),
                    createdAt: "",
                    explicit: true,
                  })
                }
              >
                <Trash2 className="h-4 w-4 sm:mr-1" />
                <span className="hidden sm:inline">{fv.delete}</span>
              </Button>
            </>
          )}
          <Button size="sm" onClick={openCreateModal}>
            <Plus className="mr-1 h-4 w-4" />
            {fv.newFolder}
          </Button>
        </div>
      </div>

      <nav className="mb-5 flex flex-wrap items-center gap-1 text-sm text-mutedInk" aria-label="Breadcrumb">
        <Link href="/dashboard" className="flex items-center gap-1 transition-colors hover:text-ink">
          <Home className="h-4 w-4" />
          {fv.home ?? "Home"}
        </Link>
        {segments.length === 0 ? (
          <>
            <ChevronRight className="h-3 w-3" />
            <span className="font-medium text-ink" aria-current="page">
              {fv.allFiles}
            </span>
          </>
        ) : (
          segments.map((segment, index) => (
            <React.Fragment key={segment.path}>
              <ChevronRight className="h-3 w-3" />
              {index === segments.length - 1 ? (
                <span className="font-medium text-ink" aria-current="page">
                  {segment.name}
                </span>
              ) : (
                <Link
                  href={folderHref(segment.path)}
                  className="transition-colors hover:text-ink"
                >
                  {segment.name}
                </Link>
              )}
            </React.Fragment>
          ))
        )}
      </nav>

      <div className="relative mb-6 max-w-2xl search-zone">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mutedInk" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="h-12 w-full rounded-2xl border border-line bg-surface pl-11 pr-4 text-sm text-ink outline-none transition placeholder:text-mutedInk focus:border-leaf focus:ring-4 focus:ring-leaf/10"
          placeholder={data.header.search}
        />
      </div>

      <section className="mb-6" id="folders">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-base font-semibold text-ink">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-leaf/10 text-leaf">
              <FolderIcon className="h-4 w-4" />
            </span>
            {fv.folders}
            {folders.length > 0 && (
              <span className="text-xs font-normal text-mutedInk">({folders.length})</span>
            )}
          </h2>
          {isSignedIn && (
            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center gap-1 text-xs font-semibold text-leaf transition-colors hover:text-ink"
            >
              <FolderPlus className="h-3.5 w-3.5" />
              {fv.newFolder}
            </button>
          )}
        </div>

        {foldersLoading ? (
          <FolderGridSkeleton />
        ) : visibleFolders.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {visibleFolders.map((folder, index) => (
              <div
                key={folder.path}
                style={{ animationDelay: `${index * 35}ms` }}
                className="group relative animate-[fadeInUp_0.4s_ease-out_both] rounded-2xl border border-line bg-surface p-3 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-leaf/40 hover:shadow-md"
              >
                <Link href={folderHref(folder.path)} className="block">
                  <div className="mb-3 flex h-16 items-center justify-center rounded-xl bg-gradient-to-br from-leaf/15 to-leaf/5">
                    <FolderIcon className="h-7 w-7 text-leaf" />
                  </div>
                  <h3
                    className="truncate text-sm font-semibold text-ink"
                    title={folder.name}
                  >
                    {folder.name}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-mutedInk">
                    {countInFolder(folder.path)} {data.list.items ?? "items"}
                  </p>
                </Link>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-2 top-2 h-7 w-7 opacity-100 transition-opacity focus:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                      aria-label={`${data.list.edit} ${folder.name}`}
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => openRenameFolder(folder)}>
                      <Pencil className="mr-2 h-4 w-4" />
                      {fv.rename}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-red-600"
                      onClick={() => openDeleteFolder(folder)}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      {fv.delete}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
          </div>
        ) : (
          <button
            type="button"
            onClick={openCreateModal}
            className="group flex w-full items-center gap-3 rounded-2xl border border-dashed border-line bg-surface p-4 text-left transition-colors hover:border-leaf/50 hover:bg-cream/60"
          >
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-leaf/10 text-leaf">
              <FolderPlus className="h-5 w-5" />
            </span>
            <span className="text-sm font-medium text-ink-soft">{fv.noFolders}</span>
          </button>
        )}
      </section>

      {loading ? (
        <LibraryGridSkeleton />
      ) : (
        <MainDashboardList
          setStepIndex={setStepIndex}
          text={data}
          data={filteredImages}
          emptyText={isRoot ? data.list.noImage : data.list.noFolders}
          setId={setId}
          deleteList={deleteList}
          favoriteList={favoriteList}
          secureList={secureList}
          moveList={(imageId: string) => setMoveTarget(imageId)}
          renameList={openRenameImage}
        />
      )}

      <StorageDrawer
        open={storageOpen}
        onClose={() => setStorageOpen(false)}
        text={data}
      />

      <MoveImageDialog
        text={data}
        imageId={moveTarget}
        onClose={() => setMoveTarget(null)}
        onMove={async (imageId, folder) => {
          await moveImage(imageId, folder);
          toast({ title: fv.imageMoved });
          setMoveTarget(null);
        }}
      />

      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{fv.createTitle}</DialogTitle>
            <DialogDescription>
              {fv.creatingIn} {isRoot ? fv.root : currentPath}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Input
              placeholder={fv.folderNamePlaceholder}
              value={newFolderName}
              onChange={(event) => setNewFolderName(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && void handleCreate()}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateModal(false)}>
              {fv.cancel}
            </Button>
            <Button
              onClick={() => void handleCreate()}
              disabled={!newFolderName.trim() || creating}
            >
              {creating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {fv.creating}
                </>
              ) : (
                fv.createFolder
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={!!renameTarget}
        onOpenChange={(open) => !open && !renaming && setRenameTarget(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{fv.renameTitle}</DialogTitle>
            <DialogDescription>
              {fv.renameBody.replace("{name}", renameTarget?.name ?? "")}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Input
              placeholder={fv.folderNamePlaceholder}
              value={renameValue}
              onChange={(event) => setRenameValue(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && void handleRename()}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRenameTarget(null)}>
              {fv.cancel}
            </Button>
            <Button onClick={() => void handleRename()} disabled={!renameValue.trim() || renaming}>
              {renaming ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {fv.renaming}
                </>
              ) : (
                fv.rename
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && !deleting && setDeleteTarget(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50">
                <Trash2 className="h-4 w-4 text-red-600" />
              </span>
              {fv.deleteTitle}
            </DialogTitle>
            <DialogDescription>
              {fv.deleteBody.replace("{name}", deleteTarget?.name ?? "")}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              disabled={deleting}
            >
              {fv.cancel}
            </Button>
            <Button variant="destructive" onClick={() => void confirmDelete()} disabled={deleting}>
              {deleting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {fv.deleting}
                </>
              ) : (
                fv.delete
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={!!renameImageTarget}
        onOpenChange={(open) => !open && !renamingImage && setRenameImageId("")}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{data.list.renameImageTitle ?? "Rename image"}</DialogTitle>
            <DialogDescription>
              {(data.list.renameImageBody ?? 'Enter a new name for "{name}".').replace(
                "{name}",
                renameImageTarget?.title ?? ""
              )}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Input
              placeholder={data.list.renameImagePlaceholder ?? "Image name"}
              value={renameImageValue}
              onChange={(event) => setRenameImageValue(event.target.value)}
              onKeyDown={(event) => event.key === "Enter" && void handleRenameImage()}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRenameImageId("")}>
              {data.list.cancel}
            </Button>
            <Button
              onClick={() => void handleRenameImage()}
              disabled={!renameImageValue.trim() || renamingImage}
            >
              {renamingImage ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {data.list.renaming ?? "Renaming..."}
                </>
              ) : (
                data.list.rename ?? "Rename"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
