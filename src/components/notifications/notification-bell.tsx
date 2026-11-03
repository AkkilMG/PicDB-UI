"use client";

import Link from "next/link";
import { Bell, CheckCheck, ExternalLink, Loader2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNotifications } from "@/components/notifications/notification-provider";
import { cn } from "@/lib/utils";

function formatNotificationTime(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function NotificationBell({ variant = "user" }: { variant?: "user" | "admin" }) {
  const {
    notifications,
    unreadCount,
    loading,
    permission,
    refresh,
    requestPermission,
    markAllRead,
    markOneRead,
    readIds,
  } = useNotifications();

  return (
    <DropdownMenu onOpenChange={(open) => open && void refresh()}>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink-soft transition-colors hover:bg-cream hover:text-ink"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-amberAccent px-1 text-[10px] font-bold text-[#141414]">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[340px] rounded-2xl border-line p-0">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div>
            <p className="text-sm font-semibold text-ink">Notifications</p>
            <p className="text-[11px] text-mutedInk">
              {unreadCount > 0 ? `${unreadCount} unread` : "You're all caught up"}
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={() => void markAllRead()}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-leaf hover:bg-leaf-soft"
            >
              <CheckCheck className="h-3.5 w-3.5" />
              Mark read
            </button>
          )}
        </div>

        <div className="max-h-80 overflow-y-auto">
          {loading && notifications.length === 0 ? (
            <div className="flex items-center justify-center px-4 py-8 text-mutedInk">
              <Loader2 className="h-4 w-4 animate-spin" />
            </div>
          ) : notifications.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-mutedInk">
              No notifications yet.
            </p>
          ) : (
            notifications.slice(0, 5).map((item) => {
              const isRead = readIds.has(item._id);
              return (
                <div
                  key={item._id}
                  className={cn(
                    "group flex items-start gap-2 border-b border-line/70 px-4 py-3 last:border-0",
                    isRead ? "bg-surface" : "bg-cream/50"
                  )}
                >
                  {!isRead && (
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-leaf" aria-label="Unread" />
                  )}
                  <div className={cn("flex-1", isRead && "opacity-70")}>
                    <p className={cn("text-sm font-semibold text-ink", isRead && "font-medium")}>
                      {item.title}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-xs text-ink-soft">{item.body}</p>
                    <p className="mt-1 text-[10px] text-mutedInk">
                      {formatNotificationTime(item.createdAt)}
                    </p>
                  </div>
                  {!isRead && (
                    <button
                      type="button"
                      onClick={() => void markOneRead(item._id)}
                      className="shrink-0 rounded-lg p-1 text-mutedInk opacity-0 transition-opacity hover:bg-surface hover:text-ink group-hover:opacity-100"
                      aria-label="Mark as read"
                      title="Mark as read"
                    >
                      <CheckCheck className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              );
            })
          )}
        </div>

        <div className="space-y-2 border-t border-line p-3">
          {permission !== "granted" && (
            <button
              type="button"
              onClick={() => void requestPermission()}
              className="w-full rounded-xl bg-limeAccent/50 px-3 py-2 text-left text-[11px] font-semibold text-ink transition-colors hover:bg-limeAccent/70"
            >
              Enable browser alerts for new notifications
            </button>
          )}
          <Link
            href={variant === "admin" ? "/admin/notification" : "/dashboard/notification"}
            className="flex items-center justify-center gap-2 rounded-xl border border-line px-3 py-2 text-xs font-semibold text-ink transition-colors hover:bg-cream"
          >
            View all notifications
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
