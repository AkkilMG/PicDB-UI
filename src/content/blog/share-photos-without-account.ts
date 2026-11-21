import type { BlogPost } from "./index";

export const shareWithoutAccount: BlogPost = {
  slug: "share-photos-without-account",
  title: "How to Share Photos Online Without Creating an Account",
  description:
    "Tired of sign-ups just to send a picture? Learn how to share full-quality photos online in seconds with a direct link — anonymously and for free — using PikDB.",
  excerpt:
    "You should not need to register an account just to send one photo. Here is the fastest way to share pictures online — full quality, anonymous, and free.",
  category: "How-To",
  audience: "For everyone",
  tags: ["share photos", "anonymous", "no signup", "direct image link", "beginners"],
  datePublished: "2026-11-20",
  readingMinutes: 6,
  heroEmoji: "🔗",
  heroImage: "/assets/images/blog/upload.webp",
  ogImage: "https://www.pikdb.com/assets/images/blog/upload.webp",
  faq: [
    {
      q: "How can I share a photo without making an account?",
      a: "Open PikDB's upload page, drag in your photo, and copy the direct link it generates. You can do this as a guest without registering — then paste the link into any chat, email, or post.",
    },
    {
      q: "Will the photo lose quality when I share the link?",
      a: "No. A direct link points at the original file, so it opens at full resolution instead of the compressed version that chat apps and social networks usually create.",
    },
    {
      q: "Is it safe to share photos anonymously?",
      a: "Sharing anonymously means you don't attach your identity to the upload. Anyone with the link can view a public image, so share the link only with people you trust, and use an end-to-end encrypted group room when access should be limited.",
    },
  ],
  blocks: [
    {
      type: "lead",
      text: "You took a photo, and now you just want to **send it to someone** — in full quality, without it getting squashed, and without signing up for yet another service. This guide shows you the fastest way to do exactly that.",
    },
    {
      type: "paragraph",
      text: "The trick is something called a **direct image link**: a web address that points straight at your picture. Instead of attaching a file (which can be too big) or posting to a platform (which compresses and wraps it), you share one tidy link that opens the original image anywhere.",
    },

    { type: "heading", text: "The 30-second method" },
    {
      type: "steps",
      steps: [
        {
          title: "Open the upload page",
          text: "Go to the PikDB [upload page](/upload). There is nothing to install and nothing to sign up for.",
          screenshot: {
            src: "/assets/images/docs/upload/upload-zone.png",
            alt: "PikDB upload page with a dashed drop zone in the centre",
            caption: "The upload zone is the large dashed area in the middle of the page.",
            annotations: [
              { n: 1, x: 50, y: 45, label: "Click anywhere in the dashed zone to pick a file, or drag a photo onto it." },
            ],
          },
        },
        {
          title: "Add your photo",
          text: "Drag a picture from your computer, or click to choose one from your device. On a phone, pick from your gallery or snap a new photo.",
        },
        {
          title: "Copy the link",
          text: "When the upload finishes, PikDB gives you a shareable view/download link. Tap or click **Copy**.",
        },
        {
          title: "Paste it anywhere",
          text: "Drop the link into WhatsApp, email, Discord, a forum post, a document — wherever you need it. The recipient clicks and sees the full image.",
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      text: "That's the entire process. No email verification, no password, no app download. If you only need to share one picture, you can stop reading here — you're done.",
    },

    { type: "heading", text: "Why not just use chat or social media?" },
    {
      type: "paragraph",
      text: "You can, but there are real downsides, and it helps to know what they are:",
    },
    {
      type: "table",
      headers: ["Method", "The catch"],
      rows: [
        ["Email attachment", "Often bounces when the file is larger than ~25 MB."],
        ["WhatsApp / Messenger", "Re-compresses photos, so quality drops noticeably."],
        ["Instagram / Facebook", "Wraps your image in their UI, ads, and tracking; hard to link directly."],
        ["Google Drive / Dropbox", "Usually needs sign-in, and \"share\" links can expose more than one file."],
        ["A direct link (PikDB)", "Full quality, loads anywhere, nothing to sign up for."],
      ],
    },

    { type: "heading", text: "What \"anonymous\" really means here" },
    {
      type: "paragraph",
      text: "Uploading anonymously means you are **not attaching your name, email, or identity** to the picture. PikDB doesn't make you register to upload. That's great for privacy and speed.",
    },
    {
      type: "callout",
      variant: "warning",
      title: "Treat a public link like a key",
      text: "A public direct link can be opened by anyone who has it. That's the whole point — it makes sharing easy — but it also means you should share the link only with the people you intend to reach. For anything sensitive, use a **group room** so only invited members can see it.",
    },

    { type: "heading", text: "When you should make a free account anyway" },
    {
      type: "paragraph",
      text: "Anonymous sharing is perfect for one-off pictures. But if you share images regularly, a **free account** saves you headaches:",
    },
    {
      type: "list",
      items: [
        "Your uploads are saved to **your library**, so you can find and re-copy links later.",
        "Your collection **follows you across devices** — upload on your laptop, grab the link on your phone.",
        "You can **recover your images** if you lose or reset a device.",
        "You can organise with **folders and favourites** instead of hunting through history.",
      ],
    },
    {
      type: "paragraph",
      text: "The nice part: you can start anonymous and **claim your uploads into an account later**, so nothing you shared as a guest is lost.",
    },

    {
      type: "cta",
      title: "Share your first photo now",
      text: "Open the upload page and get a shareable link in under a minute — no account required.",
      buttons: [
        { label: "Upload a photo", href: "/upload", variant: "primary" },
        { label: "See the upload guide", href: "/docs/how-to-upload", variant: "ghost" },
      ],
    },

    { type: "heading", text: "Frequently asked questions" },
    {
      type: "faq",
      items: [
        {
          q: "Can I really share a photo without any account?",
          a: "Yes. Upload as a guest on the [upload page](/upload), copy the direct link, and paste it anywhere. No registration needed.",
        },
        {
          q: "Does the recipient need an account to view it?",
          a: "No. Anyone with the link can open the image in a browser — no login required.",
        },
        {
          q: "How do I share privately with just a few people?",
          a: "Create a group room and invite members. Group rooms are end-to-end encrypted, so only the people you add can see what's shared.",
        },
      ],
    },

    {
      type: "references",
      items: [
        { label: "How to upload images (step by step)", href: "/docs/how-to-upload" },
        { label: "Direct image links explained", href: "/blog/direct-image-links-explained" },
        { label: "Group rooms guide", href: "/docs/group-rooms" },
      ],
    },
  ],
};
