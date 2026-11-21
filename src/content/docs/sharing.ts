import type { DocGuide } from "./index";

export const sharingGuides: DocGuide[] = [
  {
    slug: "sharing-links",
    title: "Sharing Images: Links, Quality & Privacy",
    description:
      "How to share PikDB images the right way — copying direct links, embedding them, and choosing between public links and private, encrypted sharing.",
    category: "Sharing & Collaboration",
    audience: "All users",
    order: 9,
    readingMinutes: 5,
    updated: "2026-11-21",
    totalTime: "PT2M",
    isHowTo: true,
    icon: "Share2",
    faq: [
      {
        q: "How do I share an image from PikDB?",
        a: "Copy the direct link PikDB generates after upload (or from the dashboard) and paste it into any chat, email, document, or website. Anyone with the link can view the full-quality image.",
      },
      {
        q: "How do I share an image privately?",
        a: "Use an end-to-end encrypted group room and invite only the people who should see it. Public links, by contrast, can be opened by anyone who has them.",
      },
    ],
    blocks: [
      {
        type: "lead",
        text: "Sharing is why most people use PikDB. This guide covers the two ways to do it — quick **public links** and private **encrypted rooms** — and how to pick the right one.",
      },
      { type: "heading", text: "Copy and share a direct link" },
      {
        type: "steps",
        steps: [
          {
            title: "Grab the link",
            text: "After upload, click **Copy** next to the link. Already uploaded? Open the image in your [dashboard](/dashboard) and copy it again from there.",
            screenshot: {
              src: "/assets/images/docs/sharing/copy-link.webp",
              alt: "Copy link button on an image in the dashboard",
            },
          },
          {
            title: "Paste it anywhere",
            text: "Drop the link into a message, email, forum post, or document. Recipients click and see the full image — no account needed on their side.",
          },
          {
            title: "Embed it (optional)",
            text: "Because it's a **direct link**, you can embed it in HTML (`<img>`) or Markdown (`![]()`). See [direct image links explained](/blog/direct-image-links-explained).",
          },
        ],
      },
      {
        type: "callout",
        variant: "warning",
        title: "A public link is like a key",
        text: "Anyone who has a public link can open the image. That's what makes sharing easy — but it also means you should only hand the link to people you intend to reach, and avoid it for anything sensitive.",
      },
      { type: "heading", text: "When to share privately instead" },
      {
        type: "paragraph",
        text: "If the audience should be limited — personal photos, team assets, documents — don't use a public link. Use an **end-to-end encrypted group room**, where only invited members hold the keys and can view what's shared.",
      },
      {
        type: "table",
        headers: ["Use a public link when…", "Use a group room when…"],
        rows: [
          ["The image is meant to be seen widely", "The audience is specific people"],
          ["It isn't sensitive (memes, product shots)", "It's personal or confidential"],
          ["You want to embed it on a site", "You want content unreadable to the server"],
        ],
      },
      {
        type: "cta",
        title: "Share the right way",
        buttons: [
          { label: "Create a group room", href: "/docs/group-rooms", variant: "primary" },
          { label: "Direct links explained", href: "/blog/direct-image-links-explained", variant: "ghost" },
        ],
      },
      {
        type: "references",
        items: [
          { label: "Group rooms guide", href: "/docs/group-rooms" },
          { label: "How end-to-end encryption works", href: "/blog/end-to-end-encryption-images" },
          { label: "Acceptable use policy", href: "/policy/acceptable-use" },
        ],
      },
    ],
  },

  {
    slug: "group-rooms",
    title: "Group Rooms: Encrypted Collaboration",
    description:
      "Create end-to-end encrypted group rooms in PikDB to share images with a specific team. Learn how to create a room, invite members, and manage permissions.",
    category: "Sharing & Collaboration",
    audience: "Teams & groups",
    order: 10,
    readingMinutes: 7,
    updated: "2026-11-21",
    totalTime: "PT5M",
    isHowTo: true,
    icon: "Users",
    faq: [
      {
        q: "What is a group room in PikDB?",
        a: "A group room is a shared, end-to-end encrypted space where invited members can share and view images together. Only members hold the keys, so the content is private to the group.",
      },
      {
        q: "How do I create a group room?",
        a: "Go to the Groups section in your dashboard, click Create new group, name it, set privacy, and invite members by email.",
      },
      {
        q: "Are group rooms really private?",
        a: "Yes. Group rooms use end-to-end encryption, meaning content is encrypted for members and the service stores only ciphertext it cannot read.",
      },
    ],
    blocks: [
      {
        type: "lead",
        text: "**Group rooms** are PikDB's answer to private, team-based sharing. They're **end-to-end encrypted**, so only the people you invite can see what's inside — perfect for creative teams, events, and collaborative projects.",
      },
      {
        type: "callout",
        variant: "key",
        text: "In a group room, images are encrypted for members. PikDB stores unreadable ciphertext and never holds the keys — so your shared content stays private to the group.",
      },
      { type: "heading", text: "Create a room and invite your team" },
      {
        type: "steps",
        steps: [
          {
            title: "Open the Groups section",
            text: "In your [dashboard](/dashboard), find **Groups** in the navigation (look for a people/group icon).",
            screenshot: {
              src: "/assets/images/docs/groups/groups-nav.webp",
              alt: "Groups item highlighted in the dashboard navigation",
            },
          },
          {
            title: "Create a new group",
            text: "Click **Create new group** to open the setup form.",
          },
          {
            title: "Name it and set privacy",
            text: "Give the room a clear **name** and **description**, and choose privacy settings so the right people — and only them — can join.",
            tips: ["A descriptive name ('Q4 Campaign Assets') helps everyone orient quickly."],
          },
          {
            title: "Invite members",
            text: "Add people by **email**. They receive an invitation and, once they join, become part of the encrypted room.",
          },
        ],
      },
      { type: "heading", text: "Understand member permissions" },
      {
        type: "paragraph",
        text: "Permissions keep a shared space orderly. Assign the lowest level that lets each person do their job:",
      },
      {
        type: "table",
        headers: ["Role", "Can do"],
        rows: [
          ["Admin", "Full control — manage settings, members, and content"],
          ["Editor", "Upload, edit, and delete images in the room"],
          ["Viewer", "View and download images only"],
          ["Guest", "Limited viewing access"],
        ],
      },
      {
        type: "callout",
        variant: "warning",
        text: "Everyone you add to a room can, by design, read what's shared there. Invite only people you trust, and remove members who no longer need access.",
      },
      {
        type: "callout",
        variant: "why",
        text: "Why encryption matters here: a group room often holds the content you'd least want exposed — client work, personal photos, internal plans. End-to-end encryption ensures that even in the unlikely event of a server breach, attackers get only unreadable data.",
      },
      {
        type: "cta",
        title: "Start collaborating privately",
        buttons: [
          { label: "Open dashboard", href: "/dashboard", variant: "primary" },
          { label: "How encryption works", href: "/blog/end-to-end-encryption-images", variant: "ghost" },
        ],
      },
      {
        type: "references",
        items: [
          { label: "How end-to-end encryption protects your images", href: "/blog/end-to-end-encryption-images" },
          { label: "Sharing images: links & privacy", href: "/docs/sharing-links" },
          { label: "Data security policy", href: "/policy/data-security" },
        ],
      },
    ],
  },
];
