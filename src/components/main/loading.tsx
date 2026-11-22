import { Shimmer } from "@/components/ui/shimmer";

/**
 * Full-screen loading placeholder.
 *
 * Renders a lightweight shimmer layout (header bar + content grid) that mirrors
 * the general app shell, instead of a blocking spinner, so route transitions
 * read as content filling in rather than a hard wait.
 */
const Loading = () => {
  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-cream">
      <div className="mx-auto max-w-5xl space-y-8 p-6">
        <div className="flex items-center justify-between">
          <Shimmer className="h-8 w-48" />
          <Shimmer className="h-9 w-28 rounded-xl" />
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Shimmer key={index} className="h-24 rounded-2xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Shimmer key={index} className="h-40 rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Loading;
