"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FolderIcon, Loader2, Home } from "lucide-react";
import { useLibrary } from "@/contexts/library-context";
import { fetchFolders, type FolderEntry } from "@/lib/folder";
import { ROOT_FOLDER } from "@/lib/types";

interface MoveImageDialogProps {
  imageId: string | null;
  onClose: () => void;
  onMove: (id: string, folder: string) => Promise<void>;
  text?: any;
}

async function collectTree(path: string, depth: number): Promise<FolderEntry[]> {
  if (depth > 5) return [];
  const result = await fetchFolders(path);
  if (!result.success || !result.folders) return [];
  const children: FolderEntry[] = [];
  for (const folder of result.folders) {
    children.push(folder);
    children.push(...(await collectTree(folder.path, depth + 1)));
  }
  return children;
}

export default function MoveImageDialog({ imageId, onClose, onMove, text }: MoveImageDialogProps) {
  const { images, isSignedIn } = useLibrary();
  const md = text?.moveDialog ?? {
    title: "Move to...",
    chooseFor: "Choose a destination for \"{name}\".",
    choose: "Choose a destination folder.",
    rootNoFolder: "Root (no folder)",
    storeTopLevel: "Store at the top level",
    loadingFolders: "Loading folders...",
    noFoldersSignedIn: "No folders yet. Create one from the Folders page.",
    noFoldersGuest: "No folders yet — folders appear once images are moved into them.",
    current: "current",
  };
  const [candidates, setCandidates] = useState<FolderEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [moving, setMoving] = useState(false);

  const image = useMemo(() => images.find((i) => i.id === imageId), [images, imageId]);

  useEffect(() => {
    if (!imageId) return;
    let cancelled = false;
    setLoading(true);
    const run = async () => {
      let list: FolderEntry[] = [];
      if (isSignedIn) {
        list = await collectTree(ROOT_FOLDER, 0);
      } else {
        const paths = new Set<string>();
        for (const img of images) {
          if (img.folder && img.folder !== ROOT_FOLDER) paths.add(img.folder);
        }
        list = [...paths].sort().map((p) => ({
          path: p,
          name: p.slice(p.lastIndexOf("/") + 1),
          createdAt: "",
          explicit: false,
        }));
      }
      if (!cancelled) {
        setCandidates(list);
        setLoading(false);
      }
    };
    run();
    return () => {
      cancelled = true;
    };
  }, [imageId, isSignedIn, images]);

  const move = async (folder: string) => {
    if (!imageId) return;
    setMoving(true);
    await onMove(imageId, folder);
    setMoving(false);
  };

  const eligible = candidates.filter((c) => c.path !== image?.folder);

  return (
    <Dialog open={!!imageId} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{md.title}</DialogTitle>
          <DialogDescription>
            {image ? md.chooseFor.replace("{name}", image.title) : md.choose}
          </DialogDescription>
        </DialogHeader>
        <div className="max-h-80 overflow-y-auto py-2">
          <button
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 text-left"
            onClick={() => move(ROOT_FOLDER)}
            disabled={moving || image?.folder === ROOT_FOLDER}
          >
            <Home className="h-5 w-5 text-gray-500" />
            <div>
              <p className="text-sm font-medium text-gray-900">{md.rootNoFolder}</p>
              <p className="text-xs text-gray-500">{md.storeTopLevel}</p>
            </div>
          </button>
          {loading ? (
            <div className="flex items-center justify-center py-6 text-gray-500">
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
              {md.loadingFolders}
            </div>
          ) : eligible.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-6">
              {isSignedIn ? md.noFoldersSignedIn : md.noFoldersGuest}
            </p>
          ) : (
            eligible.map((folder) => (
              <button
                key={folder.path}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 text-left"
                onClick={() => move(folder.path)}
                disabled={moving || folder.path === image?.folder}
              >
                <FolderIcon className="h-5 w-5 text-blue-500" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{folder.name}</p>
                  <p className="text-xs text-gray-500 truncate">{folder.path}</p>
                </div>
                {folder.path === image?.folder && <span className="ml-auto text-xs text-gray-400">{md.current}</span>}
              </button>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
