import type { BlogPost } from "./index";

export const directLinks: BlogPost = {
  slug: "direct-image-links-explained",
  title: "Direct Image Links: What They Are and How to Use Them",
  description:
    "A direct image link loads your picture full-quality anywhere. Learn what direct links are, how they differ from viewer pages, and how to embed them in HTML, Markdown, and forums.",
  excerpt:
    "Direct links are the quiet superpower of image hosting. Here's what they are, why they work everywhere, and how to embed them in HTML, Markdown, and forum posts.",
  category: "How-To",
  audience: "For creators & developers",
  tags: ["direct image link", "embed images", "html", "markdown", "developers"],
  datePublished: "2026-11-17",
  readingMinutes: 7,
  heroEmoji: "🖇️",
  heroImage: "/assets/images/blog/upload.webp",
  ogImage: "https://www.pikdb.com/assets/images/blog/upload.webp",
  faq: [
    {
      q: "What is a direct image link?",
      a: "A direct image link is a URL that points straight at the image file itself (it typically ends in an image path), so the picture loads on its own at full quality and can be embedded anywhere.",
    },
    {
      q: "How do I embed a direct image link in HTML?",
      a: "Use an img tag: <img src=\"YOUR_LINK\" alt=\"description\">. In Markdown, use ![description](YOUR_LINK). Both reference the direct link PikDB gives you after upload.",
    },
    {
      q: "Why won't my image show up when I paste the link?",
      a: "You probably pasted a viewer-page link rather than a direct link, or the platform blocks hotlinking. Use the direct link from PikDB and make sure the destination allows external images.",
    },
  ],
  blocks: [
    {
      type: "lead",
      text: "A **direct image link** is one of those small ideas that quietly makes everything easier. Once you understand it, embedding pictures in posts, docs, and websites stops being frustrating and becomes a copy-and-paste habit.",
    },

    { type: "heading", text: "Direct link vs. viewer page" },
    {
      type: "paragraph",
      text: "There are two very different things people call an \"image link\":",
    },
    {
      type: "list",
      items: [
        "**A viewer page** is a web page *about* your image — it has a header, ads, buttons, and the picture somewhere in the middle. Pasting this into an `<img>` tag won't work.",
        "**A direct link** points at the image file itself. Open it and you see only the picture on a blank background. This is what you embed.",
      ],
    },
    {
      type: "callout",
      variant: "how",
      text: "When you upload to PikDB, you get a direct view/download link — it points at the file, so it loads full-quality and embeds cleanly. No extracting the \"real\" URL from a cluttered page.",
    },

    { type: "heading", text: "How to embed a direct link" },
    {
      type: "paragraph",
      text: "Once you have the direct link, embedding is the same everywhere — you just use the syntax of wherever you're posting.",
    },
    {
      type: "heading", level: 3, text: "In HTML (websites)" },
    {
      type: "code",
      language: "html",
      code: `<img src="https://www.pikdb.com/your-image-link"
     alt="A short, descriptive caption"
     width="800" loading="lazy" />`,
    },
    {
      type: "callout",
      variant: "tip",
      text: "Always write a meaningful `alt` attribute. It helps screen-reader users, improves image SEO, and shows if the image ever fails to load.",
    },
    {
      type: "heading", level: 3, text: "In Markdown (READMEs, docs, Reddit, Discord)" },
    {
      type: "code",
      language: "markdown",
      code: `![A short, descriptive caption](https://www.pikdb.com/your-image-link)`,
    },
    {
      type: "heading", level: 3, text: "In forums (BBCode)" },
    {
      type: "code",
      language: "bbcode",
      code: `[img]https://www.pikdb.com/your-image-link[/img]`,
    },

    { type: "heading", text: "Why direct links work everywhere" },
    {
      type: "paragraph",
      text: "A direct link is just a normal web address that happens to return an image. Browsers, forums, editors, and apps all know how to display an image from a URL. Because the link carries no platform UI, there's nothing to get in the way — the picture simply renders.",
    },
    {
      type: "callout",
      variant: "why",
      text: "This is also why direct links are great for longevity. Your content isn't trapped inside one platform's viewer; it's a plain URL you can move between a forum, a wiki, and your own site without re-uploading.",
    },

    { type: "heading", text: "Common problems and fixes" },
    {
      type: "table",
      headers: ["Symptom", "Likely cause", "Fix"],
      rows: [
        ["Image shows as a broken icon", "Used a viewer-page URL", "Use the direct link from PikDB"],
        ["Image works for you but not others", "Private/restricted content", "Use a public link, or add them to a group room"],
        ["Link shows text, not an image", "Platform blocks external images", "Check the site's embed/hotlink rules"],
        ["Slow to load", "Very large original file", "Consider a web-optimised export for web use"],
      ],
    },

    { type: "heading", text: "A note on hotlinking etiquette" },
    {
      type: "paragraph",
      text: "**Hotlinking** means displaying an image hosted elsewhere directly on your page. With your own images on a host that supports it — like PikDB — this is exactly the intended use. Just don't hotlink *someone else's* images without permission; that uses their bandwidth and may breach their terms.",
    },

    {
      type: "cta",
      title: "Get a direct link in seconds",
      text: "Upload an image and copy a direct link you can embed anywhere.",
      buttons: [
        { label: "Upload an image", href: "/upload", variant: "primary" },
        { label: "How to download & export", href: "/docs/how-to-download", variant: "ghost" },
      ],
    },

    { type: "heading", text: "Frequently asked questions" },
    {
      type: "faq",
      items: [
        {
          q: "How do I get a direct image link from PikDB?",
          a: "Upload your image, then copy the view/download link PikDB shows. It already points at the file, so it's ready to embed.",
        },
        {
          q: "Can I embed a PikDB image on my own website?",
          a: "Yes. Use the direct link inside an <img> tag (HTML) or ![](...) (Markdown). It will load at full quality.",
        },
        {
          q: "Do direct links expire?",
          a: "PikDB keeps links valid as long as the service runs, with advance notice before any significant change.",
        },
      ],
    },

    {
      type: "references",
      items: [
        { label: "How to upload images", href: "/docs/how-to-upload" },
        { label: "How to download and export", href: "/docs/how-to-download" },
        { label: "Image formats explained", href: "/blog/image-formats-jpeg-png-webp-avif" },
        {
          label: "MDN: the <img> element",
          href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img",
          note: "Reference for HTML image embedding",
        },
      ],
    },
  ],
};
