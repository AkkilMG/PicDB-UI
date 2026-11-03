"use client";

import type React from "react";
import { Check, Copy, MessageCircle, Trash2, Users } from "lucide-react";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface SavedGroup {
  id: string;
  name: string;
  code: string;
  password: string;
  joinedAt: string;
  lastActivity?: string;
}

interface GroupsListProps {
  groups: SavedGroup[] | any[];
  onRemoveGroup: (groupCode: string) => void;
  data: any;
}

export function GroupsList({ data, groups, onRemoveGroup }: GroupsListProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [groupToDelete, setGroupToDelete] = useState<string | null>(null);
  const router = useRouter();

  const handleCopyCode = async (code: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
      toast({
        title: data.extra.groupsList.codeCopied,
        description: data.extra.groupsList.codeCopiedDesc,
      });
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  const handleRemove = (groupCode: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setGroupToDelete(groupCode);
    setShowDeleteConfirm(true);
  };

  const confirmRemove = () => {
    if (groupToDelete) {
      onRemoveGroup(groupToDelete);
      toast({
        title: data.groups.removed.title,
        description: data.groups.removed.description,
      });
      setGroupToDelete(null);
    }
    setShowDeleteConfirm(false);
  };

  const sortedGroups = [...groups].sort((a, b) => {
    const aTime = new Date(a.lastActivity || a.joinedAt).getTime();
    const bTime = new Date(b.lastActivity || b.joinedAt).getTime();
    return bTime - aTime;
  });

  async function openGroup(group: any) {
    router.push(`/dashboard/group-room/${group.id}?code=${group.code}`);
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {sortedGroups.map((group) => (
          <div
            key={group.code}
            className="app-card cursor-pointer p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            onClick={() => openGroup(group)}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-leaf/10 text-leaf">
                  <MessageCircle className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-semibold text-ink">{group.name}</h3>
                  <div className="mt-0.5 flex items-center gap-1 text-xs text-mutedInk">
                    <Users className="h-3 w-3 flex-shrink-0" />
                    <span className="truncate">{data.groups.groupRoom}</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg text-mutedInk transition-colors hover:bg-red-50 hover:text-red-600"
                onClick={(e) => handleRemove(group.code, e)}
                aria-label="Remove group"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-line bg-cream/60 px-3 py-2">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-mutedInk">
                  {data.extra.groupsList.groupCode}
                </p>
                <p className="truncate font-mono text-xs text-ink">{group.code}</p>
              </div>
              <button
                type="button"
                className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg text-mutedInk transition-colors hover:bg-surface hover:text-ink"
                onClick={(e) => handleCopyCode(group.code, e)}
                aria-label="Copy group code"
              >
                {copiedCode === group.code ? (
                  <Check className="h-3.5 w-3.5 text-leaf" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            <button
              type="button"
              className="app-btn-primary mt-3 w-full"
              onClick={(e) => {
                e.stopPropagation();
                openGroup(group);
              }}
            >
              <MessageCircle className="h-4 w-4 flex-shrink-0" />
              <span className="truncate">{data.groups.openChat}</span>
            </button>
          </div>
        ))}
      </div>

      <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{data.groups.removeConfirm.title}</AlertDialogTitle>
            <AlertDialogDescription>
              {data.groups.removeConfirm.description}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{data.groups.removeConfirm.cancel}</AlertDialogCancel>
            <AlertDialogAction onClick={confirmRemove} className="bg-red-600 hover:bg-red-700">
              {data.groups.removeConfirm.confirm}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
