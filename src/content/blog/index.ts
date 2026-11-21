import type { Block, FaqItem } from "@/content/types";

export interface BlogPost {
  slug: string;
  title: string;
  /** Meta description (on-page SEO, ~150-160 chars). */
  description: string;
  /** Short card/teaser excerpt. */
  excerpt: string;
  category: string;
  audience: string;
  tags: string[];
  datePublished: string;
  dateModified?: string;
  readingMinutes: number;
  featured?: boolean;
  heroEmoji?: string;
  /** Real app screenshot shown at the top of the post and used for social cards. */
  heroImage?: string;
  ogImage?: string;
  faq: FaqItem[];
  blocks: Block[];
}

import { whatIsPikdb } from "./what-is-pikdb-free-image-hosting";
import { shareWithoutAccount } from "./share-photos-without-account";
import { bestFreeHosting } from "./best-free-image-hosting-2026";
import { e2eEncryption } from "./end-to-end-encryption-images";
import { directLinks } from "./direct-image-links-explained";
import { imageFormats } from "./image-formats-jpeg-png-webp-avif";

/** Ordering here controls default display order on the blog index. */
export const posts: BlogPost[] = [
  whatIsPikdb,
  shareWithoutAccount,
  bestFreeHosting,
  e2eEncryption,
  directLinks,
  imageFormats,
];

export function getAllPosts(): BlogPost[] {
  return [...posts].sort(
    (a, b) => new Date(b.datePublished).getTime() - new Date(a.datePublished).getTime()
  );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const current = getPostBySlug(slug);
  if (!current) return getAllPosts().slice(0, limit);
  const scored = posts
    .filter((p) => p.slug !== slug)
    .map((p) => {
      const shared = p.tags.filter((t) => current.tags.includes(t)).length;
      const sameCat = p.category === current.category ? 2 : 0;
      return { post: p, score: shared + sameCat };
    })
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.post);
}

export const blogCategories: string[] = Array.from(new Set(posts.map((p) => p.category)));
