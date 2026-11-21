import type { BlogPost } from "./index";

export const whatIsPikdb: BlogPost = {
  slug: "what-is-pikdb-free-image-hosting",
  title: "What Is PikDB? Free, Anonymous Image Hosting Explained",
  description:
    "PikDB is a free, anonymous, encrypted image hosting service. Upload a photo, get a direct link in seconds — no sign-up, no limits, no catch. Here is how it works.",
  excerpt:
    "A plain-English introduction to PikDB — what it does, who it is for, and why you can upload a picture and get a shareable link without ever creating an account.",
  category: "Getting Started",
  audience: "For everyone",
  tags: ["pikdb", "free image hosting", "anonymous", "beginners", "getting started"],
  datePublished: "2026-11-21",
  readingMinutes: 7,
  featured: true,
  heroEmoji: "📸",
  heroImage: "/assets/images/blog/home-hero.webp",
  ogImage: "https://www.pikdb.com/assets/images/blog/home-hero.webp",
  faq: [
    {
      q: "Is PikDB really free?",
      a: "Yes. PikDB is 100% free to use. You can upload and store images without paying, and there is no upload cap on the number of images. The service is built and maintained by Arkynox.",
    },
    {
      q: "Do I need to create an account to use PikDB?",
      a: "No. You can upload images anonymously as a guest and get a shareable link instantly. Creating a free account is optional and simply lets you keep your library across devices and recover it later.",
    },
    {
      q: "What is the maximum image size on PikDB?",
      a: "You can upload images up to 60 MB each, which comfortably covers high-resolution photos, screenshots, and exported graphics.",
    },
    {
      q: "Is PikDB safe and private?",
      a: "PikDB is designed around privacy. It does not require personal details to upload, traffic between your device and the service is encrypted, and group rooms use end-to-end encryption so only members can read shared content.",
    },
  ],
  blocks: [
    {
      type: "lead",
      text: "**PikDB is a free, anonymous, encrypted image hosting service.** You drag in a picture, and a few seconds later you have a direct link you can paste anywhere — a chat, a forum, an email, a website. No account, no paywall, no watermark.",
    },
    {
      type: "paragraph",
      text: "If you have ever tried to send a photo and been told the file is \"too large,\" or watched a messaging app crush your image into a blurry mess, PikDB solves exactly that problem. This guide explains what PikDB is in plain language, how it works behind the scenes, and when you should reach for it.",
    },
    {
      type: "callout",
      variant: "key",
      title: "The one-sentence version",
      text: "PikDB turns any picture on your device into a clean, shareable web link that you fully control — for free, and without handing over your identity.",
    },

    { type: "heading", text: "What problem does PikDB actually solve?" },
    {
      type: "paragraph",
      text: "Images are everywhere, but *sharing* them is surprisingly clumsy. Email attachments bounce when files are too big. Chat apps re-compress photos and strip quality. Social platforms wrap your picture in their own interface, ads, and tracking. And most \"free\" image hosts ask you to sign up, verify an email, and accept a pile of terms before you can do anything.",
    },
    {
      type: "paragraph",
      text: "PikDB removes that friction. The core idea is simple: **you should be able to host a picture and get a link without any ceremony.** Everything else — the dashboard, folders, group rooms, the Android app — is built on top of that one reliable action.",
    },
    {
      type: "list",
      items: [
        "**Direct links** that point straight at your image, so it loads full-quality anywhere.",
        "**No sign-up required** — upload as a guest and share immediately.",
        "**Up to 60 MB per image**, so high-resolution photos and exports work fine.",
        "**Unlimited uploads**, with a dashboard to find and manage everything later.",
        "**Encrypted in transit**, with end-to-end encrypted group rooms for collaboration.",
      ],
    },

    { type: "heading", text: "How PikDB works, step by step" },
    {
      type: "paragraph",
      text: "Under the hood PikDB is a modern web application, but the experience is meant to feel effortless. Here is the whole flow from a user's point of view:",
    },
    {
      type: "steps",
      steps: [
        {
          title: "You choose an image",
          text: "Drag a file into the upload zone, or click to browse your device. On a phone you can pick from your gallery or take a new photo.",
        },
        {
          title: "PikDB stores it securely",
          text: "Your image is uploaded over an encrypted connection and saved to durable cloud storage. The transfer is protected so nobody on the network between you and PikDB can read it.",
        },
        {
          title: "You get a direct link",
          text: "Within seconds you receive a shareable view/download link. Paste it anywhere — it loads the original image, not a compressed copy.",
        },
        {
          title: "You manage it from the dashboard",
          text: "Everything you upload appears in your dashboard, where you can organise images into folders, mark favourites, copy links again, or delete what you no longer need.",
        },
      ],
    },

    { type: "heading", text: "Anonymous by default, yours when you want it" },
    {
      type: "paragraph",
      text: "This is the part people find surprising: **you don't have to tell PikDB who you are.** You can land on the site, upload, and walk away with a link. That's the anonymous, guest experience — perfect for a quick one-off share.",
    },
    {
      type: "paragraph",
      text: "But anonymity has a trade-off: if you clear your browser or switch devices, a purely anonymous library can be hard to find again. That's why PikDB also offers an **optional free account** through Arkynox Auth. Signing in links your uploads to you, so your library follows you from your laptop to your phone, and you can recover it if you lose your device.",
    },
    {
      type: "callout",
      variant: "why",
      text: "Keeping an account optional respects two different needs: the person who wants zero friction for a single image, and the person building a permanent, organised collection. You pick the mode that fits the moment — and you can start anonymous and claim your library into an account later.",
    },

    { type: "heading", text: "Who is PikDB for?" },
    {
      type: "table",
      headers: ["If you are a…", "You can use PikDB to…"],
      rows: [
        ["Forum or Reddit user", "Host images that embed cleanly in posts and comments."],
        ["Developer", "Store screenshots, diagrams, and assets with stable direct links."],
        ["Seller / marketplace lister", "Share full-quality product photos without a middleman's compression."],
        ["Student or teacher", "Drop diagrams and scans into assignments and shared docs."],
        ["Small team", "Collaborate in end-to-end encrypted group rooms."],
        ["Anyone, really", "Send a photo that's \"too big\" for email or chat."],
      ],
    },

    { type: "heading", text: "What PikDB is not" },
    {
      type: "paragraph",
      text: "Being honest about limits builds trust, so here's the other side. PikDB is an image **hosting and sharing** tool, not a social network — there are no public feeds, likes, or follower counts. It is also not a place for illegal or harmful content; fair-use and acceptable-use policies apply, and abuse can be reported and removed.",
    },
    {
      type: "callout",
      variant: "note",
      text: "Direct links are designed to be shared. Anyone who has a link to a public image can open it, so treat a public link like a key — share it with the people you intend to, and use group rooms when you need access limited to specific members.",
    },

    { type: "heading", text: "Getting started takes about 30 seconds" },
    {
      type: "paragraph",
      text: "There's genuinely nothing to install to try it. Open the upload page, add a picture, and copy your link. If you decide PikDB is useful, the step-by-step [documentation](/docs) walks through uploads, downloads, folders, and group rooms in detail, and the Android app brings the same workflow to your phone.",
    },
    {
      type: "cta",
      title: "Try it with one picture",
      text: "Upload an image right now — no account needed — and see how fast you get a shareable link.",
      buttons: [
        { label: "Upload an image", href: "/upload", variant: "primary" },
        { label: "Read the docs", href: "/docs", variant: "ghost" },
      ],
    },

    { type: "heading", text: "Frequently asked questions" },
    {
      type: "faq",
      items: [
        {
          q: "Is PikDB really free?",
          a: "Yes — PikDB is free to use with no upload count limit. It is built and maintained by [Arkynox](https://arkynox.com/).",
        },
        {
          q: "Do I need an account?",
          a: "No. Upload anonymously and get a link instantly. A free account is optional and lets you keep your library across devices.",
        },
        {
          q: "How big can my images be?",
          a: "Up to 60 MB per image, which covers high-resolution photos and exports.",
        },
        {
          q: "Can I use PikDB on my phone?",
          a: "Yes — PikDB works in any mobile browser, and there is a dedicated Android app on Google Play.",
        },
      ],
    },

    {
      type: "references",
      items: [
        { label: "PikDB documentation", href: "/docs", note: "Step-by-step guides for every feature" },
        { label: "How to upload images", href: "/docs/how-to-upload" },
        { label: "Direct image links explained", href: "/blog/direct-image-links-explained" },
        {
          label: "Arkynox",
          href: "https://arkynox.com/",
          note: "The team behind PikDB",
        },
      ],
    },
  ],
};
