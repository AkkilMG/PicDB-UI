/**
 * Centralised SEO / structured-data helpers for PikDB.
 *
 * This module is the single source of truth for site-wide SEO constants and
 * JSON-LD (schema.org) builders used across the Blog and Docs sections. It
 * powers:
 *   - On-page SEO (canonical URLs, OpenGraph, Twitter cards, metadata)
 *   - Technical SEO (sitemap entries, breadcrumbs)
 *   - AEO / GEO / AI SEO (Article, FAQPage, HowTo, Speakable structured data)
 *   - VSO (Voice Search Optimisation via `speakable` + Q&A framing)
 *
 * Keep the shapes JSON-serialisable — they are injected verbatim into
 * <script type="application/ld+json"> tags.
 */

export const SITE_URL = "https://www.pikdb.com";
export const SITE_NAME = "PikDB";
export const ORG_NAME = "Arkynox";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/seo/website.png`;
export const TWITTER_HANDLE = "@ArkynoxTech";
export const LOGO_URL = `${SITE_URL}/assets/logo/pikdb-logo-512.png`;

/** Absolute URL helper — accepts a path ("/blog/x") or an already-absolute URL. */
export function absoluteUrl(path: string): string {
  if (!path) return SITE_URL;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export const ORGANIZATION_LD = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: ORG_NAME,
  url: SITE_URL,
  logo: LOGO_URL,
  sameAs: [
    "https://github.com/Arkynox",
    "https://x.com/ArkynoxTech",
    "https://www.linkedin.com/company/Arkynox/",
    "https://www.instagram.com/heimancreation/",
  ],
} as const;

export const WEBSITE_LD = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
} as const;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

/** BreadcrumbList schema — technical SEO + rich-result eligibility. */
export function breadcrumbLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export interface FaqEntry {
  q: string;
  a: string;
}

/** FAQPage schema — powers AEO (answer engines) + voice search + rich results. */
export function faqLd(items: FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export interface ArticleLdInput {
  title: string;
  description: string;
  slug: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  authorName?: string;
  section?: string;
  keywords?: string[];
  wordCount?: number;
}

/** BlogPosting / Article schema with Speakable (VSO) + author/publisher graph. */
export function articleLd(input: ArticleLdInput) {
  const url = absoluteUrl(`/blog/${input.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    headline: input.title,
    description: input.description,
    image: [input.image || DEFAULT_OG_IMAGE],
    datePublished: input.datePublished,
    dateModified: input.dateModified || input.datePublished,
    author: {
      "@type": "Organization",
      name: input.authorName || ORG_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: ORG_NAME,
      logo: { "@type": "ImageObject", url: LOGO_URL },
    },
    articleSection: input.section,
    keywords: input.keywords?.join(", "),
    wordCount: input.wordCount,
    inLanguage: "en",
    isAccessibleForFree: true,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".speakable-answer", ".article-lead"],
    },
  };
}

export interface HowToStepInput {
  name: string;
  text: string;
  image?: string;
  url?: string;
}

export interface HowToLdInput {
  name: string;
  description: string;
  slug: string;
  image?: string;
  totalTime?: string; // ISO-8601 duration, e.g. "PT3M"
  steps: HowToStepInput[];
}

/** HowTo schema — powers "how to" rich results + AI step extraction (GEO). */
export function howToLd(input: HowToLdInput) {
  const url = absoluteUrl(`/docs/${input.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${url}#howto`,
    name: input.name,
    description: input.description,
    image: input.image || DEFAULT_OG_IMAGE,
    totalTime: input.totalTime,
    inLanguage: "en",
    tool: { "@type": "HowToTool", name: "A web browser or the PikDB Android app" },
    step: input.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
      image: step.image ? absoluteUrl(step.image) : undefined,
      url: step.url || `${url}#step-${index + 1}`,
    })),
  };
}

export interface ItemListEntry {
  name: string;
  path: string;
  description?: string;
}

/** ItemList schema — helps search engines understand index/hub pages. */
export function itemListLd(name: string, items: ItemListEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
      description: item.description,
    })),
  };
}

/** Collection of JSON-LD objects wrapped in a @graph for a single page. */
export function graphLd(nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
