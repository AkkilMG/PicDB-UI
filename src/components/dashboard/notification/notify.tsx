"use client";

import { Bell } from "lucide-react";

interface MainNotifyListProps {
  text: any;
  data: any;
  handleNotificationClick: (id: string) => void;
}

export default function MainNotifyList({
  text,
  data,
  handleNotificationClick,
}: MainNotifyListProps) {
  return (
    <section>
      <h2 className="mb-4 text-base font-semibold text-ink">{text.list.title}</h2>
      <div className="app-card divide-y divide-line overflow-hidden">
        {data && data.length > 0 ? (
          data.map((notify: any) => (
            <button
              key={notify["_id"]}
              type="button"
              onClick={() => handleNotificationClick(notify["_id"])}
              className="flex w-full items-start gap-3 px-4 py-4 text-left transition-colors hover:bg-cream/70"
            >
              <span className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl bg-amberAccent/20 text-amber-600">
                <Bell className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-ink">
                  {notify.title}
                </span>
                <span className="mt-0.5 line-clamp-2 block text-xs text-ink-soft">
                  {notify.body}
                </span>
              </span>
            </button>
          ))
        ) : (
          <div className="px-4 py-10 text-center text-sm text-mutedInk">
            {text.list.noNotification}
          </div>
        )}
      </div>
    </section>
  );
}
