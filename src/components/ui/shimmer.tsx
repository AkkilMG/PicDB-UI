import { cn } from "@/lib/utils";

/**
 * Shimmer
 *
 * Base skeleton primitive: a placeholder block with a light gradient that
 * sweeps across it (see the `.app-shimmer` utility in globals.css). Size and
 * shape it with Tailwind classes, e.g. `<Shimmer className="h-4 w-24" />`.
 * Theme-aware — no per-element colour overrides needed.
 */
export function Shimmer({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("app-shimmer rounded-md", className)} {...props} />;
}

/* ------------------------------------------------------------------ */
/* Layout-matching skeleton screens                                   */
/* Each mirrors the real component's structure so the swap from       */
/* loading → loaded is visually stable (no layout shift).             */
/* ------------------------------------------------------------------ */

/**
 * Folder tiles row — mirrors the folder grid in the dashboard.
 */
export function FolderGridSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="rounded-2xl border border-line bg-surface p-3 shadow-sm"
        >
          <Shimmer className="mb-3 h-16 rounded-xl" />
          <Shimmer className="h-4 w-3/4" />
          <Shimmer className="mt-1.5 h-3 w-1/3" />
        </div>
      ))}
    </div>
  );
}

/**
 * Image library grid — mirrors the card layout in the dashboard list
 * (aspect-square thumbnail + title + meta row), wrapped in the same
 * `app-card` section with a header so it matches the loaded view.
 */
export function LibraryGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <section className="app-card overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-line px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <Shimmer className="h-4 w-28" />
          <Shimmer className="h-3 w-16" />
        </div>
        <Shimmer className="h-9 w-44 rounded-xl" />
      </div>
      <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-line bg-surface"
          >
            <Shimmer className="aspect-square rounded-none" />
            <div className="space-y-2 p-3.5">
              <Shimmer className="h-4 w-3/4" />
              <div className="flex items-center justify-between">
                <Shimmer className="h-3 w-10" />
                <Shimmer className="h-3 w-12" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * Group cards — mirrors the saved-groups grid in the group room.
 */
export function GroupCardsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="w-full space-y-5">
      <div className="space-y-2">
        <Shimmer className="h-5 w-40" />
        <Shimmer className="h-3 w-56" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-line bg-surface p-5 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <Shimmer className="h-11 w-11 rounded-xl" />
              <div className="flex-1 space-y-2">
                <Shimmer className="h-4 w-2/3" />
                <Shimmer className="h-3 w-1/3" />
              </div>
            </div>
            <Shimmer className="mt-4 h-3 w-full" />
            <Shimmer className="mt-2 h-3 w-4/5" />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Group chat — mirrors the chat room (message bubbles + composer).
 */
export function GroupChatSkeleton() {
  const rows: Array<"in" | "out"> = ["in", "out", "in", "in", "out", "in"];
  return (
    <div className="flex min-h-[60vh] flex-col gap-4">
      <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4">
        <Shimmer className="h-10 w-10 rounded-xl" />
        <div className="flex-1 space-y-2">
          <Shimmer className="h-4 w-40" />
          <Shimmer className="h-3 w-24" />
        </div>
      </div>
      <div className="flex-1 space-y-4 rounded-2xl border border-line bg-surface p-4">
        {rows.map((side, index) => (
          <div
            key={index}
            className={cn("flex", side === "out" ? "justify-end" : "justify-start")}
          >
            <Shimmer
              className={cn(
                "h-12 rounded-2xl",
                index % 3 === 0 ? "w-2/5" : index % 3 === 1 ? "w-1/2" : "w-1/3"
              )}
            />
          </div>
        ))}
      </div>
      <Shimmer className="h-12 w-full rounded-2xl" />
    </div>
  );
}

/**
 * Stat cards + chart — mirrors the analytics / insights dashboards
 * (a row of KPI tiles above a large chart panel).
 */
export function AnalyticsSkeleton({ cards = 4 }: { cards?: number }) {
  return (
    <div className="space-y-8">
      <Shimmer className="h-8 w-48" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: cards }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-line bg-surface p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <Shimmer className="h-3 w-20" />
              <Shimmer className="h-9 w-9 rounded-xl" />
            </div>
            <Shimmer className="mt-4 h-7 w-24" />
            <Shimmer className="mt-2 h-3 w-16" />
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-line bg-surface p-5 shadow-sm">
        <Shimmer className="h-4 w-36" />
        <Shimmer className="mt-5 h-72 w-full rounded-xl" />
      </div>
    </div>
  );
}

/**
 * Generic rows — mirrors list/table bodies (developers, testimonials, …).
 */
export function TableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-4 rounded-xl border border-line bg-surface p-4"
        >
          <Shimmer className="h-10 w-10 shrink-0 rounded-full" />
          <div className="flex-1 space-y-2">
            <Shimmer className="h-4 w-1/3" />
            <Shimmer className="h-3 w-1/2" />
          </div>
          <Shimmer className="h-8 w-20 shrink-0 rounded-lg" />
        </div>
      ))}
    </div>
  );
}
