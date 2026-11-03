"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import Statistics from "./statistics";

interface StorageDrawerProps {
  open: boolean;
  onClose: () => void;
  text: any;
}

export default function StorageDrawer({ open, onClose, text }: StorageDrawerProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      <div
        className={cn(
          "absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity duration-300",
          open ? "pointer-events-auto opacity-100" : "opacity-0"
        )}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={text.statistics.details ?? "Storage details"}
        aria-hidden={!open}
        className={cn(
          "absolute inset-y-0 right-0 flex w-full max-w-sm transform flex-col border-l border-line bg-cream shadow-2xl transition-transform duration-300 ease-out",
          open ? "pointer-events-auto translate-x-0" : "translate-x-full"
        )}
      >
        <header className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
          <div>
            <p className="app-label">{text.statistics.title}</p>
            <h2 className="mt-0.5 text-base font-semibold text-ink">
              {text.statistics.details ?? "Storage details"}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="rounded-xl border border-line bg-surface p-2 text-ink-soft transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf/30"
            aria-label={text.statistics.close ?? "Close storage details"}
          >
            <X className="h-4 w-4" />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto p-4">
          <Statistics text={text} />
        </div>
      </aside>
    </div>
  );
}
