import type { DocGuide } from "./index";

export const gettingStartedGuides: DocGuide[] = [
  {
    slug: "what-is-PikDB",
    title: "What Is PikDB?",
    description:
      "A short introduction to PikDB — the free, anonymous, encrypted image hosting app — and what each part of it does before you start.",
    category: "Getting Started",
    audience: "New users",
    order: 1,
    readingMinutes: 4,
    updated: "2026-11-21",
    icon: "Sparkles",
    faq: [
      {
        q: "Is PikDB free?",
        a: "Yes, PikDB is free to use with no cap on the number of uploads, and no account is required to get started.",
      },
      {
        q: "Do I need an account to use PikDB?",
        a: "No. You can upload anonymously as a guest. A free account is optional and keeps your library synced across devices.",
      },
    ],
    blocks: [
      {
        type: "lead",
        text: "**PikDB is a free, anonymous, encrypted image hosting app** built by Arkynox. You upload a picture and get a shareable link — no sign-up required. This page explains the pieces you'll use so the rest of the docs make sense.",
      },
      { type: "heading", text: "What you can do with PikDB" },
      {
        type: "list",
        items: [
          "**Upload images** up to 60 MB each and get a direct, shareable link.",
          "**Store unlimited images** and manage them from a dashboard.",
          "**Organise** with folders, favourites, and a trash/recovery flow.",
          "**Collaborate** in end-to-end encrypted group rooms.",
          "**Use it anywhere** — any browser, plus a dedicated Android app.",
        ],
      },
      { type: "heading", text: "The parts of the app" },
      {
        type: "screenshot",
        screenshot: {
          src: "/assets/images/docs/overview/app-overview.webp",
          alt: "PikDB interface overview highlighting the sidebar, search, image grid, and account menu",
          caption: "The main areas of PikDB you'll use most often.",
        },
      },
      {
        type: "callout",
        variant: "why",
        text: "Knowing these three areas is enough to use PikDB confidently: you add images in the **upload zone**, find them later in the **dashboard**, and optionally sign in from the **account menu** to keep everything in sync.",
      },
      { type: "heading", text: "Where to go next" },
      {
        type: "cta",
        title: "Pick your starting point",
        buttons: [
          { label: "Quick start guide", href: "/docs/getting-started", variant: "primary" },
          { label: "How to upload", href: "/docs/how-to-upload", variant: "ghost" },
        ],
      },
      {
        type: "references",
        items: [
          { label: "Quick start", href: "/docs/getting-started" },
          { label: "What is PikDB? (blog)", href: "/blog/what-is-pikdb-free-image-hosting" },
        ],
      },
    ],
  },

  {
    slug: "getting-started",
    title: "Getting Started with PikDB",
    description:
      "A quick-start walkthrough: upload your first image, get a shareable link, and find your way around the PikDB dashboard in a few minutes.",
    category: "Getting Started",
    audience: "New users",
    order: 2,
    readingMinutes: 5,
    updated: "2026-11-21",
    totalTime: "PT3M",
    isHowTo: true,
    icon: "Zap",
    faq: [
      {
        q: "How do I get started with PikDB?",
        a: "Open the upload page, add an image, and copy the shareable link PikDB generates. That's the entire flow — no account needed. Optionally sign in to keep your library across devices.",
      },
      {
        q: "Do I have to install anything?",
        a: "No. PikDB runs in any web browser. There's also an optional Android app if you prefer a native experience.",
      },
    ],
    blocks: [
      {
        type: "lead",
        text: "This quick start takes about three minutes. By the end you'll have uploaded an image, copied a shareable link, and know where everything lives.",
      },
      {
        type: "callout",
        variant: "note",
        text: "You don't need an account to complete these steps. We'll mention where signing in helps, but it's always optional.",
      },
      { type: "heading", text: "Your first upload, step by step" },
      {
        type: "steps",
        steps: [
          {
            title: "Open the upload page",
            text: "Go to the [upload page](/upload). You'll see a large drop zone in the centre.",
            screenshot: {
              src: "/assets/images/docs/getting-started/open-upload.webp",
              alt: "The PikDB upload page with the central drop zone",
            },
            tips: ["No sign-in prompt appears — you can upload straight away."],
          },
          {
            title: "Add an image",
            text: "Drag a picture onto the zone, or click it to browse your device and pick a file (up to 60 MB).",
          },
          {
            title: "Wait for the upload to finish",
            text: "A progress indicator shows the upload. When it completes, your image appears with a link.",
          },
          {
            title: "Copy your shareable link",
            text: "Click **Copy** next to the generated link, then paste it anywhere you like.",
            tips: [
              "The link is a **direct link** — it opens the full-quality image.",
              "You can copy the same link again later from your dashboard.",
            ],
          },
        ],
      },
      { type: "heading", text: "Find your way around" },
      {
        type: "paragraph",
        text: "Everything you upload is waiting in your [dashboard](/dashboard). From there you can re-copy links, organise into folders, favourite images, and delete what you don't need. The [navigation guide](/docs/navigation-guide) covers the layout in detail.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Keep your library",
        text: "If you upload regularly, sign in once so your images sync across devices and can be recovered later. You can even claim images you uploaded anonymously into your new account.",
      },
      {
        type: "cta",
        title: "You're ready — upload something",
        buttons: [
          { label: "Go to upload", href: "/upload", variant: "primary" },
          { label: "Tour the dashboard", href: "/docs/navigation-guide", variant: "ghost" },
        ],
      },
      {
        type: "references",
        items: [
          { label: "How to upload (detailed)", href: "/docs/how-to-upload" },
          { label: "Create an account or stay anonymous", href: "/docs/create-account" },
          { label: "Navigation guide", href: "/docs/navigation-guide" },
        ],
      },
    ],
  },

  {
    slug: "create-account",
    title: "Create an Account or Stay Anonymous",
    description:
      "Learn the difference between anonymous guest uploads and a free PikDB account, how to sign in, and how to claim guest uploads into your account.",
    category: "Getting Started",
    audience: "New users",
    order: 3,
    readingMinutes: 5,
    updated: "2026-11-21",
    totalTime: "PT2M",
    isHowTo: true,
    icon: "UserPlus",
    faq: [
      {
        q: "Can I use PikDB without an account?",
        a: "Yes. Anonymous guest uploads are fully supported — you get a shareable link without signing in. An account just adds cross-device sync and recovery.",
      },
      {
        q: "What happens to images I uploaded as a guest if I sign up?",
        a: "You can claim your guest uploads into your new account, so your earlier images move into your synced library instead of being lost.",
      },
      {
        q: "How do I sign in to PikDB?",
        a: "Use the Sign in link in the header or account menu. PikDB supports email/password and Google sign-in through Arkynox Auth.",
      },
    ],
    blocks: [
      {
        type: "lead",
        text: "PikDB works two ways: **anonymous** (fast, no sign-in) and **signed in** (synced, recoverable). This guide explains the difference and shows how to move from one to the other without losing anything.",
      },
      { type: "heading", text: "Which should you choose?" },
      {
        type: "table",
        headers: ["", "Anonymous (guest)", "Signed in (free account)"],
        rows: [
          ["Upload & get a link", "✅ Yes", "✅ Yes"],
          ["Setup needed", "None", "A quick sign-in"],
          ["Library syncs across devices", "❌ No", "✅ Yes"],
          ["Recover images after a device reset", "❌ No", "✅ Yes"],
          ["Best for", "One-off shares", "An ongoing collection"],
        ],
      },
      {
        type: "callout",
        variant: "why",
        text: "Anonymous mode is perfect when you just need one link right now. But a browser clear or a new phone can make an anonymous library hard to find. Signing in ties your uploads to you, so they follow you everywhere and can be restored.",
      },
      { type: "heading", text: "How to sign in" },
      {
        type: "steps",
        steps: [
          {
            title: "Open the account menu",
            text: "Click the account/profile icon in the header, or go straight to the [sign in page](/signin).",
            screenshot: {
              src: "/assets/images/docs/account/sign-in-menu.webp",
              alt: "Account menu in the PikDB header with a Sign in option",
            },
          },
          {
            title: "Choose a sign-in method",
            text: "Sign in with **email and password**, or continue with **Google**. Both are handled securely by Arkynox Auth.",
            tips: ["New here? Use [Sign up](/signup) to create a free account in seconds."],
          },
          {
            title: "Claim your guest uploads (optional)",
            text: "If you uploaded images anonymously first, PikDB can **claim** them into your account so your library is complete.",
            screenshot: {
              src: "/assets/images/docs/account/claim-uploads.webp",
              alt: "Prompt to claim previously uploaded guest images into the account",
            },
          },
        ],
      },
      {
        type: "callout",
        variant: "warning",
        text: "Why PikDB offers accounts at all: keeping optional identity on record helps meet legal and abuse-handling obligations, and protects honest users. Uploading still works anonymously — accounts simply add continuity and recovery.",
      },
      {
        type: "cta",
        title: "Keep your library in sync",
        buttons: [
          { label: "Sign in", href: "/signin", variant: "primary" },
          { label: "Create a free account", href: "/signup", variant: "ghost" },
        ],
      },
      {
        type: "references",
        items: [
          { label: "Account security tips", href: "/docs/account-security" },
          { label: "Privacy policy", href: "/policy/privacy" },
          { label: "Terms of service", href: "/policy/terms-of-service" },
        ],
      },
    ],
  },

  {
    slug: "navigation-guide",
    title: "Navigation Guide",
    description:
      "Find your way around PikDB: the header, the dashboard sidebar, search and filters, and the quickest paths between uploading, organising, and sharing.",
    category: "Getting Started",
    audience: "New users",
    order: 4,
    readingMinutes: 6,
    updated: "2026-11-21",
    totalTime: "PT4M",
    isHowTo: true,
    icon: "Navigation",
    faq: [
      {
        q: "Where is the upload button in PikDB?",
        a: "On the home page it's a prominent Upload button in the header. Inside the dashboard, use the Upload item in the sidebar navigation.",
      },
      {
        q: "How do I search my images?",
        a: "Use the search bar at the top of the dashboard, and combine it with filters for date, type, or folder to narrow results.",
      },
    ],
    blocks: [
      {
        type: "lead",
        text: "PikDB has two main surfaces: the **public header** (upload, docs, sign in) and the **dashboard** (your library, with a sidebar and search). Learn these and you'll never feel lost.",
      },
      { type: "heading", text: "The dashboard at a glance" },
      {
        type: "screenshot",
        screenshot: {
          src: "/assets/images/docs/navigation/dashboard-layout.webp",
          alt: "PikDB dashboard showing sidebar, top bar with search, and the image grid",
          caption: "The dashboard is where your uploaded images live.",
        },
      },
      {
        type: "callout",
        variant: "how",
        text: "Hover (or tap) an image in the grid to reveal its actions: copy link, favourite, move to a folder, or delete. Everything you do to a single image starts here.",
      },
      { type: "heading", text: "Getting between tasks quickly" },
      {
        type: "steps",
        steps: [
          {
            title: "To upload from anywhere",
            text: "Use the **Upload** button in the header, or the **Upload** item in the dashboard sidebar.",
          },
          {
            title: "To find an image",
            text: "Open the dashboard, type in the **search bar**, and apply **filters** to narrow by date, type, or folder.",
            tips: ["Filters stack — combine search text with a folder for precise results."],
          },
          {
            title: "To manage many images",
            text: "Select multiple images to move or delete them together, keeping a large library tidy.",
          },
        ],
      },
      {
        type: "callout",
        variant: "tip",
        text: "Keyboard shortcuts speed things up: use your browser's find-on-page for quick scanning, and the sidebar to jump between folders, favourites, and trash without scrolling.",
      },
      {
        type: "cta",
        title: "Explore your dashboard",
        buttons: [
          { label: "Open dashboard", href: "/dashboard", variant: "primary" },
          { label: "Organise with folders", href: "/docs/organize-folders", variant: "ghost" },
        ],
      },
      {
        type: "references",
        items: [
          { label: "Organise with folders", href: "/docs/organize-folders" },
          { label: "Favourites & trash", href: "/docs/favorites-trash" },
        ],
      },
    ],
  },
];
