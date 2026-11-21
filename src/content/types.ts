/**
 * Unified content model shared by the Blog and Docs sections.
 *
 * Content is authored as structured data (not raw HTML/MDX) so it can be:
 *   - Rendered to accessible, SEO-friendly semantic HTML
 *   - Parsed into FAQ / HowTo structured data for AEO, GEO and VSO
 *   - Reused across pages (RSS, llms.txt, search) without re-parsing markup
 */

export type Block =
  | { type: "lead"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string; id?: string; level?: 2 | 3 }
  | { type: "list"; items: string[]; ordered?: boolean }
  | {
      type: "callout";
      variant: "why" | "how" | "tip" | "note" | "warning" | "key";
      title?: string;
      text: string;
    }
  | { type: "steps"; steps: Step[] }
  | { type: "screenshot"; screenshot: Screenshot }
  | { type: "code"; code: string; language?: string; caption?: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "table"; headers: string[]; rows: string[][]; caption?: string }
  | { type: "faq"; items: { q: string; a: string }[] }
  | {
      type: "cta";
      title: string;
      text?: string;
      buttons: { label: string; href: string; variant?: "primary" | "ghost" | "accent" }[];
    }
  | { type: "references"; items: { label: string; href: string; note?: string }[] }
  | { type: "divider" };

/** A numbered annotation ("marking") drawn over a screenshot + listed below it. */
export interface Annotation {
  n: number;
  /** Where the numbered pin sits on the image, in % from top-left. */
  x: number;
  y: number;
  label: string;
}

export interface Screenshot {
  /** Path under /public, e.g. "/assets/images/docs/upload/upload-zone.png". */
  src: string;
  alt: string;
  caption?: string;
  /** Numbered markings that explain parts of the UI for new users. */
  annotations?: Annotation[];
  /** Optional aspect ratio hint for layout stability (width/height). */
  ratio?: string;
}

export interface Step {
  title: string;
  text: string;
  screenshot?: Screenshot;
  tips?: string[];
}

export interface FaqItem {
  q: string;
  a: string;
}
