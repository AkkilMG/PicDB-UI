"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FaLightbulb } from "react-icons/fa6";
import { GraduationCap } from "lucide-react";
import { TUTORIAL_AUTOSTART_KEY, TUTORIAL_EVENT } from "@/lib/tutorial";

/** Whether this page's tour has already been seen/completed (localStorage flag). */
function hasSeen(pageKey: string): boolean {
  try {
    const obj = JSON.parse(localStorage.getItem("tutorial") || "{}");
    return !!obj?.[pageKey];
  } catch {
    return false;
  }
}

/**
 * A persistent, quick-access "Tutorial" button (bottom-left) that launches the
 * current page's guided tour. If the user has already been through the tour, it
 * first asks for confirmation before replaying it.
 *
 * It also responds to the global `pikdb:start-tutorial` event (dispatched by the
 * chatbot's "Start tutorial" button) and consumes a cross-page autostart request
 * left in sessionStorage, both routed through the same confirm-if-seen logic.
 */
export function TutorialLauncher({
  pageKey,
  onStart,
  label = "Tutorial",
  replayTitle = "Replay the tutorial?",
  replayBody = "You've already been through this tour. Would you like to go through it again?",
  replayConfirm = "Replay",
  cancelLabel = "Cancel",
}: {
  pageKey: string;
  /** Actually run the tour (reset the step index + set run=true in the parent). */
  onStart: () => void;
  label?: string;
  replayTitle?: string;
  replayBody?: string;
  replayConfirm?: string;
  cancelLabel?: string;
}) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const onStartRef = useRef(onStart);
  onStartRef.current = onStart;

  const request = useCallback(() => {
    if (hasSeen(pageKey)) setConfirmOpen(true);
    else onStartRef.current();
  }, [pageKey]);

  useEffect(() => {
    const handler = () => request();
    window.addEventListener(TUTORIAL_EVENT, handler);
    // Consume a cross-page autostart request (e.g. chatbot/sidebar → dashboard).
    try {
      if (sessionStorage.getItem(TUTORIAL_AUTOSTART_KEY)) {
        sessionStorage.removeItem(TUTORIAL_AUTOSTART_KEY);
        request();
      }
    } catch {
      /* ignore */
    }
    return () => window.removeEventListener(TUTORIAL_EVENT, handler);
  }, [request]);

  const confirmReplay = () => {
    setConfirmOpen(false);
    onStartRef.current();
  };

  return (
    <>
      <button
        type="button"
        onClick={request}
        aria-label={label}
        className="tutorial-launcher group fixed bottom-6 left-4 z-40 flex items-center gap-2 rounded-full bg-amberAccent px-4 py-3.5 text-[#141414] shadow-xl shadow-amberAccent/30 transition-colors hover:bg-amberAccent/90 sm:left-6"
      >
        <FaLightbulb className="h-5 w-5 group-hover:animate-pulse" />
        <span className="hidden whitespace-nowrap text-sm font-semibold sm:block">{label}</span>
      </button>

      {confirmOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setConfirmOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-line bg-cream p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-amberAccent/15 text-amber-600">
              <GraduationCap className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-semibold text-ink">{replayTitle}</h2>
            <p className="mt-1 text-sm text-ink-soft">{replayBody}</p>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setConfirmOpen(false)} className="app-btn-ghost">
                {cancelLabel}
              </button>
              <button type="button" onClick={confirmReplay} className="app-btn-primary">
                {replayConfirm}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
