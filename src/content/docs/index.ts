import type { Block, FaqItem } from "@/content/types";

export type DocCategory =
  | "Getting Started"
  | "Core Features"
  | "Sharing & Collaboration"
  | "Account & Settings";

export interface DocGuide {
  slug: string;
  title: string;
  description: string;
  category: DocCategory;
  audience: string;
  /** Sort order within the whole docs set. */
  order: number;
  readingMinutes: number;
  /** ISO date of last update. */
  updated: string;
  /** ISO-8601 duration for HowTo structured data, e.g. "PT2M". */
  totalTime?: string;
  /** When true, a HowTo schema is emitted from the guide's first `steps` block. */
  isHowTo?: boolean;
  /** lucide-react icon name used on the docs index. */
  icon: string;
  faq: FaqItem[];
  blocks: Block[];
}

import { gettingStartedGuides } from "./getting-started";
import { coreFeatureGuides } from "./core-features";
import { sharingGuides } from "./sharing";
import { accountGuides } from "./account";

export const guides: DocGuide[] = [
  ...gettingStartedGuides,
  ...coreFeatureGuides,
  ...sharingGuides,
  ...accountGuides,
].sort((a, b) => a.order - b.order);

export function getGuide(slug: string): DocGuide | undefined {
  return guides.find((g) => g.slug === slug);
}

export const docCategories: DocCategory[] = [
  "Getting Started",
  "Core Features",
  "Sharing & Collaboration",
  "Account & Settings",
];

export function getGuidesByCategory(category: DocCategory): DocGuide[] {
  return guides.filter((g) => g.category === category);
}

/** Extracts the first `steps` block as HowTo steps, if present. */
export function getHowToSteps(guide: DocGuide) {
  const stepsBlock = guide.blocks.find((b) => b.type === "steps");
  if (!stepsBlock || stepsBlock.type !== "steps") return [];
  return stepsBlock.steps.map((s) => ({
    name: s.title,
    text: s.text.replace(/\*\*|\[|\]\([^)]*\)|`/g, ""),
    image: s.screenshot?.src,
  }));
}
