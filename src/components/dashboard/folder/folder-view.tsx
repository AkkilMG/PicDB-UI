"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { toast } from "@/hooks/use-toast";
import {
  FolderIcon,
  Plus,
  MoreHorizontal,
  Edit,
  Trash2,
  Loader2,
  ChevronRight,
  HouseIcon,
} from "lucide-react";
import { useLibrary } from "@/contexts/library-context";
import { fetchFolders, createFolder, renameFolder, deleteFolder, type FolderEntry } from "@/lib/folder";
import { ROOT_FOLDER, pathSegments, folderName } from "@/lib/types";
import MainDashboardList from "@/components/dashboard/main/list";
import MoveImageDialog from "./move-dialog";

interface FolderViewProps {
  currentPath: string;
  text: any;
}

export default function FolderView({ currentPath, text }: FolderViewProps) {
  const router = useRouter();
  const { images, loading, isSignedIn, softDelete, toggleFavorite, moveImage } = useLibrary();
  const [folders, setFolders] = useState<FolderEntry[]>([]);
  const [foldersLoading, setFoldersLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [creating, setCreating] = useState(false);
  const [renameTarget, setRenameTarget] = useState<FolderEntry | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [renaming, setRenaming] = useState(false);
  const [moveTarget, setMoveTarget] = useState<string | null>(null);
  const [detailId, setDetailId] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<FolderEntry | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadFolders = useCallback(async () => {
    setFoldersLoading(true);
    const result = await fetchFolders(currentPath);
    if (result.success && result.folders) setFolders(result.folders);
    else if (!result.success && !isSignedIn) setFolders([]);
    setFoldersLoading(false);
  }, [currentPath, isSignedIn]);

  useEffect(() => {
    loadFolders();
  }, [loadFolders]);

  const currentImages = useMemo(
    () => images.filter((img) => !img.deleted && img.folder === currentPath),
    [images, currentPath]
  );

  const segments = useMemo(() => pathSegments(currentPath), [currentPath]);
  const fv = text.folderView;
  const displayName = currentPath === ROOT_FOLDER ? fv.allFiles : folderName(currentPath);

  const handleCreate = async () => {
    const name = newFolderName.trim();
    if (!name) return;
    setCreating(true);
    const result = await createFolder(currentPath, name);
    if (result.success) {
      toast({ title: fv.createdTitle, description: fv.createdBody.replace("{name}", name) });
      setNewFolderName("");
      setShowCreateModal(false);
      loadFolders();
    } else {
      toast({ title: fv.errorTitle, description: result.error || fv.createFailed, variant: "destructive" });
    }
    setCreating(false);
  };

  const handleRename = async () => {
    if (!renameTarget || !renameValue.trim()) return;
    setRenaming(true);
    const result = await renameFolder(renameTarget.path, renameValue.trim());
    if (result.success) {
      toast({ title: fv.renamedTitle });
      setRenameTarget(null);
      setRenameValue("");
      if (renameTarget.path === currentPath && result.newPath) {
        router.push(`/dashboard/folder${result.newPath.slice(2)}`);
      } else {
        loadFolders();
      }
    } else {
      toast({ title: fv.errorTitle, description: result.error || fv.renameFailed, variant: "destructive" });
    }
    setRenaming(false);
  };

  const handleDelete = async (folder: FolderEntry) => {
    setDeleteTarget(folder);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const result = await deleteFolder(deleteTarget.path);
    if (result.success) {
      toast({ title: fv.deletedTitle });
      setDeleteTarget(null);
      if (deleteTarget.path === currentPath) {
        router.push("/dashboard/folder");
      } else {
        loadFolders();
      }
    } else {
      toast({ title: fv.errorTitle, description: result.error || fv.deleteFailed, variant: "destructive" });
    }
    setDeleting(false);
  };

  const requireSignInForFolders = () => {
    toast({
      title: fv.signInRequired,
      description: fv.signInRequiredBody,
    });
  };

  return (
    <div>
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1 text-sm text-gray-500 mb-4 flex-wrap">
        <Link href="/dashboard/folder" className="flex items-center gap-1 hover:text-gray-900">
          <HouseIcon className="h-4 w-4" />
          {fv.folders}
        </Link>
        {segments.map((seg, idx) => (
          <React.Fragment key={seg.path}>
            <ChevronRight className="h-3 w-3" />
            {idx === segments.length - 1 ? (
              <span className="text-gray-900 font-medium">{seg.name}</span>
            ) : (
              <Link href={`/dashboard/folder${seg.path.slice(2)}`} className="hover:text-gray-900">
                {seg.name}
              </Link>
            )}
          </React.Fragment>
        ))}
      </nav>

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#6dbb64] to-emerald-500 shadow-sm">
            <FolderIcon className="h-4 w-4 text-white" />
          </span>
          {displayName}
        </h2>
        <div className="flex items-center gap-2">
          {currentPath !== ROOT_FOLDER && (
            <Button variant="outline" size="sm" onClick={() => setRenameTarget({ path: currentPath, name: folderName(currentPath), createdAt: "", explicit: true })}>
              <Edit className="h-4 w-4 mr-1" />
              {fv.rename}
            </Button>
          )}
          {currentPath !== ROOT_FOLDER && (
            <Button
              variant="outline"
              size="sm"
              className="text-red-600 hover:text-red-700"
              onClick={() => handleDelete({ path: currentPath, name: folderName(currentPath), createdAt: "", explicit: true })}
            >
              <Trash2 className="h-4 w-4 mr-1" />
              {fv.delete}
            </Button>
          )}
          <Button
            size="sm"
            className="flex items-center gap-2"
            onClick={() => (isSignedIn ? setShowCreateModal(true) : requireSignInForFolders())}
          >
            <Plus className="h-4 w-4" />
            {fv.newFolder}
          </Button>
        </div>
      </div>

      {/* Subfolders */}
      {foldersLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="relative h-24 overflow-hidden rounded-2xl border border-gray-100 bg-white">
              <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-gray-100/80 to-transparent" />
            </div>
          ))}
        </div>
      ) : folders.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-6">
          {folders.map((folder, index) => (
            <div
              key={folder.path}
              style={{ animationDelay: `${index * 40}ms` }}
              className="group cursor-pointer animate-[fadeInUp_0.4s_ease-out_both] rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#6dbb64]/50 hover:shadow-lg"
              onClick={() => router.push(`/dashboard/folder${folder.path.slice(2)}`)}
            >
              <div className="flex items-start justify-between mb-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6dbb64]/10 transition-colors duration-300 group-hover:bg-[#6dbb64]/20">
                  <FolderIcon className="h-5 w-5 text-[#6dbb64]" />
                </span>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
                    <DropdownMenuItem
                      onClick={() => {
                        if (!isSignedIn) return requireSignInForFolders();
                        setRenameTarget(folder);
                        setRenameValue(folder.name);
                      }}
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      {fv.rename}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-red-600"
                      onClick={() => {
                        if (!isSignedIn) return requireSignInForFolders();
                        handleDelete(folder);
                      }}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      {fv.delete}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <h3 className="font-medium text-gray-800 truncate text-sm" title={folder.name}>
                {folder.name}
              </h3>
            </div>
          ))}
        </div>
      ) : (
        <div className="mb-6 flex items-center gap-3 rounded-2xl border border-dashed border-gray-300 bg-gray-50/60 p-4 text-sm text-gray-500">
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
            <FolderIcon className="h-5 w-5 text-gray-400" />
          </span>
          {fv.noFolders}
        </div>
      )}

      {/* Images in this folder */}
      {loading ? (
        <div className="flex items-center justify-center py-16 text-gray-500">
          <Loader2 className="h-6 w-6 animate-spin mr-2" />
          {fv.loadingImages}
        </div>
      ) : (
        <MainDashboardList
          text={text}
          data={currentImages}
          emptyText={text.list.noFolders}
          setId={setDetailId}
          deleteList={softDelete}
          favoriteList={toggleFavorite}
          moveList={moveTarget !== null ? undefined : (id: string) => setMoveTarget(id)}
        />
      )}

      {/* Image detail modal */}
      <Dialog open={!!detailId} onOpenChange={(open) => !open && setDetailId("")}>
        <DialogContent className="max-w-3xl">
          {(() => {
            const img = images.find((i) => i.id === detailId);
            if (!img) return null;
            return (
              <div>
                <div className="flex items-center justify-between gap-4 mb-3 pr-8">
                  <DialogTitle className="truncate">{img.title}</DialogTitle>
                  <Button variant="outline" size="sm" onClick={() => setMoveTarget(img.id)}>
                    {fv.moveTo}
                  </Button>
                </div>
                <img
                  src={img.link}
                  alt={img.title}
                  className="max-h-[65vh] w-full object-contain bg-gray-50 rounded-lg"
                />
              </div>
            );
          })()}
        </DialogContent>
      </Dialog>

      <MoveImageDialog
        text={text}
        imageId={moveTarget}
        onClose={() => setMoveTarget(null)}
        onMove={async (id, folder) => {
          await moveImage(id, folder);
          toast({ title: fv.imageMoved });
          setMoveTarget(null);
        }}
      />

      {/* Create Folder Modal */}
      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{fv.createTitle}</DialogTitle>
            <DialogDescription>
              {fv.creatingIn} {currentPath === ROOT_FOLDER ? fv.root : currentPath}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Input
              placeholder={fv.folderNamePlaceholder}
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCreate()}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateModal(false)}>
              {fv.cancel}
            </Button>
            <Button onClick={handleCreate} disabled={!newFolderName.trim() || creating}>
              {creating ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  {fv.creating}
                </>
              ) : (
                fv.createFolder
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Rename Folder Modal */}
      <Dialog open={!!renameTarget} onOpenChange={(open) => !open && setRenameTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{fv.renameTitle}</DialogTitle>
            <DialogDescription>{fv.renameBody.replace("{name}", renameTarget?.name ?? "")}</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Input
              placeholder={fv.folderNamePlaceholder}
              value={renameValue}
              onChange={(e) => setRenameValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleRename()}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRenameTarget(null)}>
              {fv.cancel}
            </Button>
            <Button onClick={handleRename} disabled={!renameValue.trim() || renaming}>
              {renaming ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  {fv.renaming}
                </>
              ) : (
                fv.rename
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Folder Confirmation */}
      <Dialog open={!!deleteTarget} onOpenChange={(open) => !open && !deleting && setDeleteTarget(null)}>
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
            <Button variant="outline" onClick={() => setDeleteTarget(null)} disabled={deleting}>
              {fv.cancel}
            </Button>
            <Button variant="destructive" onClick={confirmDelete} disabled={deleting}>
              {deleting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  {fv.deleting}
                </>
              ) : (
                fv.delete
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
