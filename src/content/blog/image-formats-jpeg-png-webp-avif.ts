import type { BlogPost } from "./index";

export const imageFormats: BlogPost = {
  slug: "image-formats-jpeg-png-webp-avif",
  title: "Image Formats Explained: JPEG vs PNG vs WebP vs AVIF",
  description:
    "Confused by JPEG, PNG, WebP, and AVIF? This friendly guide explains when to use each image format, how they affect quality and file size, and which to pick for the web.",
  excerpt:
    "JPEG, PNG, WebP, AVIF — which one should you actually use? A clear, practical guide to picking the right image format for photos, graphics, and the web.",
  category: "Guides",
  audience: "For creators & developers",
  tags: ["image formats", "jpeg", "png", "webp", "avif", "optimization"],
  datePublished: "2026-11-16",
  readingMinutes: 9,
  heroEmoji: "🧩",
  heroImage: "/assets/images/blog/dashboard.webp",
  ogImage: "https://www.pikdb.com/assets/images/blog/dashboard.webp",
  faq: [
    {
      q: "What is the best image format for the web?",
      a: "For most photos on the web, WebP or AVIF give the best quality-to-size ratio. JPEG remains a safe, universal fallback. Use PNG for graphics that need sharp edges or transparency, and SVG for logos and icons.",
    },
    {
      q: "What's the difference between JPEG and PNG?",
      a: "JPEG uses lossy compression that's excellent for photographs and keeps files small. PNG uses lossless compression and supports transparency, making it ideal for logos, screenshots, and graphics with text or sharp lines.",
    },
    {
      q: "Should I use WebP or AVIF?",
      a: "AVIF usually produces smaller files at similar quality and is great for photos, but WebP has slightly broader support and faster encoding. Many sites serve AVIF with a WebP or JPEG fallback.",
    },
  ],
  blocks: [
    {
      type: "lead",
      text: "Every image you save is stored in a **format** — JPEG, PNG, WebP, AVIF, and a few others. Picking the right one controls how sharp your image looks and how big the file is. This guide makes the choice simple.",
    },
    {
      type: "paragraph",
      text: "You don't need to be a designer to get this right. There are really just a handful of rules, and once they click, you'll pick the correct format automatically.",
    },

    { type: "heading", text: "The two big ideas: lossy vs. lossless" },
    {
      type: "list",
      items: [
        "**Lossy** compression throws away detail your eye is unlikely to notice, making files much smaller. Great for photographs. (JPEG, usually WebP/AVIF.)",
        "**Lossless** compression keeps every pixel exactly, so there's no quality loss — but files are larger. Great for graphics, logos, and screenshots. (PNG, and lossless modes of WebP/AVIF.)",
      ],
    },
    {
      type: "callout",
      variant: "key",
      text: "Rule of thumb: **photos → lossy; graphics with sharp edges, text, or transparency → lossless.**",
    },

    { type: "heading", text: "The formats, one by one" },
    {
      type: "heading", level: 3, text: "JPEG (.jpg) — the universal photo format" },
    {
      type: "paragraph",
      text: "JPEG has been the default for photographs for decades. It's lossy, widely supported by literally everything, and produces small files. The trade-off: it doesn't support transparency, and saving the same JPEG repeatedly degrades it (\"generation loss\").",
    },
    {
      type: "heading", level: 3, text: "PNG (.png) — crisp graphics and transparency" },
    {
      type: "paragraph",
      text: "PNG is lossless and supports transparency. It's the right pick for logos, icons, screenshots, diagrams, and anything with sharp lines or text. The downside is larger files, especially for photographs — don't save photos as PNG unless you need lossless quality.",
    },
    {
      type: "heading", level: 3, text: "WebP (.webp) — the modern all-rounder" },
    {
      type: "paragraph",
      text: "WebP, from Google, does both lossy and lossless, supports transparency *and* animation, and typically beats JPEG and PNG on file size at similar quality. Support is broad across modern browsers, making it an excellent default for the web.",
    },
    {
      type: "heading", level: 3, text: "AVIF (.avif) — smallest files, newest kid" },
    {
      type: "paragraph",
      text: "AVIF is based on the AV1 video codec and often produces the **smallest files of all** at a given quality, with excellent handling of gradients and high dynamic range. Support is now strong in modern browsers; encoding can be slower, so many sites serve AVIF with a fallback.",
    },
    {
      type: "heading", level: 3, text: "SVG (.svg) — infinitely scalable vectors" },
    {
      type: "paragraph",
      text: "SVG isn't a pixel format at all — it's math describing shapes, so it scales to any size without blurring. Perfect for logos, icons, and simple illustrations. Not suitable for photographs.",
    },

    { type: "heading", text: "Quick comparison" },
    {
      type: "table",
      headers: ["Format", "Compression", "Transparency", "Best for", "File size"],
      rows: [
        ["JPEG", "Lossy", "No", "Photographs, universal sharing", "Small"],
        ["PNG", "Lossless", "Yes", "Logos, screenshots, sharp graphics", "Large (for photos)"],
        ["WebP", "Both", "Yes", "Modern web — photos & graphics", "Smaller than JPEG/PNG"],
        ["AVIF", "Both", "Yes", "Photos where size matters most", "Smallest"],
        ["SVG", "N/A (vector)", "Yes", "Logos & icons at any size", "Tiny (for simple art)"],
      ],
    },

    { type: "heading", text: "A simple decision flow" },
    {
      type: "list",
      ordered: true,
      items: [
        "Is it a **logo or icon**? → **SVG** (or PNG if you need a raster version).",
        "Does it have **transparency or sharp text/edges**? → **PNG** (or lossless WebP).",
        "Is it a **photograph for the web**? → **AVIF** or **WebP**, with **JPEG** as a fallback.",
        "Do you need **maximum compatibility** with old systems? → **JPEG** (photos) or **PNG** (graphics).",
      ],
    },

    { type: "heading", text: "Does PikDB care which format I use?" },
    {
      type: "paragraph",
      text: "PikDB accepts common image formats and hosts them as-is, up to 60 MB per file — so you keep full control over quality. Choose your format based on the destination: upload a **PNG** when you need crisp transparency, or a **WebP/AVIF** export when you want the smallest file for a fast-loading page.",
    },
    {
      type: "callout",
      variant: "tip",
      text: "For embedding on a website you control, export a web-optimised **WebP or AVIF** version — it can be a fraction of the size of the original with no visible quality loss, which makes your pages load faster and rank better.",
    },

    {
      type: "cta",
      title: "Host any format, keep full quality",
      text: "Upload your JPEG, PNG, WebP, or AVIF and get a direct link that serves the original.",
      buttons: [
        { label: "Upload an image", href: "/upload", variant: "primary" },
        { label: "Direct links explained", href: "/blog/direct-image-links-explained", variant: "ghost" },
      ],
    },

    { type: "heading", text: "Frequently asked questions" },
    {
      type: "faq",
      items: [
        {
          q: "Which format should I use for a logo?",
          a: "SVG if you can — it scales to any size without blurring. If you need a raster image, use PNG for its transparency and sharp edges.",
        },
        {
          q: "Why does my PNG photo look the same as a JPEG but is much bigger?",
          a: "PNG is lossless, so it stores every pixel of a complex photo, which bloats the file. For photographs, a lossy format like JPEG, WebP, or AVIF is far more efficient.",
        },
        {
          q: "Is AVIF safe to use now?",
          a: "Support is strong in modern browsers. For maximum reach, serve AVIF with a WebP or JPEG fallback.",
        },
      ],
    },

    {
      type: "references",
      items: [
        { label: "Direct image links explained", href: "/blog/direct-image-links-explained" },
        { label: "How to download and export images", href: "/docs/how-to-download" },
        {
          label: "MDN: image file type and format guide",
          href: "https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Image_types",
          note: "Comprehensive format reference",
        },
      ],
    },
  ],
};
