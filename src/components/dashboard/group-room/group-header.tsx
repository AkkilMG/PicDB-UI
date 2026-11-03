"use client";

import { useState } from "react";
import { ShareCode } from "./share-code";
import {
  ArrowLeft,
  Check,
  Hash,
  LogOut,
  Pencil,
  Search,
  Upload,
  Users,
  X,
} from "lucide-react";

interface GroupHeaderProps {
  groupDetails: any | null;
  groupCode: string;
  onBack: () => void;
  onSearch: (term: string) => void;
  onUploadClick: () => void;
  messageCount: number;
  onUpdateGroupName?: (newName: string) => void;
  onLeaveGroup: () => void;
  data: any;
}

export function GroupHeader({
  groupDetails,
  groupCode,
  onBack,
  onSearch,
  onUploadClick,
  messageCount,
  onUpdateGroupName,
  onLeaveGroup,
  data,
}: GroupHeaderProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [groupName, setGroupName] = useState(groupDetails?.name || "");

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    onSearch(value);
  };

  const handleSaveName = () => {
    if (onUpdateGroupName && groupName.trim()) {
      onUpdateGroupName(groupName);
    }
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setGroupName(groupDetails?.name || data.header.groupDashboard);
    setIsEditing(false);
  };

  return (
    <header className="app-card p-3 sm:p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-cream hover:text-ink"
            aria-label="Back"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#172033] text-limeAccent sm:h-9 sm:w-9">
            <Hash className="h-4 w-4" />
          </span>

          <div className="min-w-0 flex-1">
            {isEditing ? (
              <div className="flex w-full items-center gap-1">
                <input
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  placeholder={data.extra.groupHeader.namePlaceholder}
                  className="h-8 min-w-0 flex-1 rounded-lg border border-line bg-surface px-2 text-sm text-ink outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/20"
                />
                <button
                  type="button"
                  onClick={handleSaveName}
                  className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg text-leaf hover:bg-cream"
                  aria-label="Save name"
                >
                  <Check className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg text-mutedInk hover:bg-cream"
                  aria-label="Cancel"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1">
                <h1 className="min-w-0 flex-1 truncate text-sm font-semibold text-ink sm:text-base">
                  {groupDetails?.name || data.header.groupDashboard}
                </h1>
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg text-mutedInk hover:bg-cream hover:text-ink"
                  aria-label="Edit group name"
                >
                  <Pencil className="h-3 w-3" />
                </button>
              </div>
            )}
            <p className="truncate text-[11px] text-mutedInk">
              {groupDetails?.memberCount || 1} {data.header.members} · {messageCount}{" "}
              {data.header.images}
            </p>
          </div>
        </div>

        <div className="flex flex-shrink-0 items-center gap-1.5">
          <button type="button" onClick={onUploadClick} className="app-btn-accent h-8 !px-2.5 !py-0 sm:h-9">
            <Upload className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{data.header.upload}</span>
          </button>
          <ShareCode groupCode={groupCode} />
          <button
            type="button"
            onClick={onLeaveGroup}
            className="flex h-8 items-center gap-1 rounded-xl border border-red-200 bg-surface px-2 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 sm:h-9 sm:px-3"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{data.extra.groupHeader.leave}</span>
          </button>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-mutedInk" />
          <input
            placeholder={data.header.search}
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="h-9 w-full rounded-xl border border-line bg-cream/60 pl-9 pr-3 text-sm text-ink outline-none transition placeholder:text-mutedInk focus:border-leaf focus:bg-surface focus:ring-2 focus:ring-leaf/20"
          />
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-2.5 py-1 text-[11px] font-medium text-ink-soft">
          <Users className="h-3 w-3" />
          {groupDetails?.memberCount || 1}
        </span>
        <span className="hidden font-mono text-[11px] text-mutedInk sm:inline">
          #{groupCode?.slice(-4)}
        </span>
      </div>
    </header>
  );
}
