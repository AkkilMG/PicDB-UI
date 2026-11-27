import type { Step } from "react-joyride";

/**
 * Shared helpers for launching the on-page guided tour from anywhere
 * (chatbot, sidebar, …). The actual tours live on specific pages and are run by
 * `TutorialLauncher`, which listens for the `pikdb:start-tutorial` event and
 * consumes a cross-page autostart flag in sessionStorage.
 */

export const TUTORIAL_EVENT = "pikdb:start-tutorial";
export const TUTORIAL_AUTOSTART_KEY = "pikdb:autostart-tutorial";

/** Pages that actually have a guided tour. */
export function isTutorialPage(pathname: string): boolean {
  return (
    pathname === "/dashboard" ||
    pathname === "/upload" ||
    pathname.startsWith("/dashboard/group-room")
  );
}

/**
 * Request the tour from anywhere. If the current page has one, fire the event so
 * its `TutorialLauncher` handles it (with the "already seen? confirm" flow).
 * Otherwise leave an autostart flag and route to the dashboard, whose launcher
 * picks it up on mount.
 */
export function requestTutorial(pathname: string, push: (href: string) => void): void {
  if (typeof window === "undefined") return;
  if (isTutorialPage(pathname)) {
    window.dispatchEvent(new CustomEvent(TUTORIAL_EVENT));
  } else {
    try {
      sessionStorage.setItem(TUTORIAL_AUTOSTART_KEY, "1");
    } catch {
      /* ignore */
    }
    push("/dashboard");
  }
}

/**
 * Keep only the steps whose target is present and visible in the DOM right now.
 * react-joyride otherwise hangs on a grey overlay when a step's target selector
 * can't be found (e.g. a list-view-only or image-dependent element), so we drop
 * those steps before running the tour. Steps targeting "body" always stay.
 */
export function filterExistingSteps(steps: Step[]): Step[] {
  if (typeof document === "undefined") return steps;
  return steps.filter((step) => {
    const target = step.target;
    if (typeof target !== "string" || target === "body") return true;
    try {
      const el = document.querySelector(target) as HTMLElement | null;
      return !!el && el.getClientRects().length > 0;
    } catch {
      return true;
    }
  });
}
