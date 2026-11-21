import type { DocGuide } from "./index";

export const coreFeatureGuides: DocGuide[] = [
  {
    slug: "how-to-upload",
    title: "How to Upload Images",
    description:
      "A step-by-step guide to uploading images to PikDB — from the upload zone and drag-and-drop to getting your shareable link. Includes annotated screenshots.",
    category: "Core Features",
    audience: "All users",
    order: 5,
    readingMinutes: 5,
    updated: "2026-11-21",
    totalTime: "PT2M",
    isHowTo: true,
    icon: "Upload",
    faq: [
      {
        q: "How do I upload an image to PikDB?",
        a: "Open the upload page, then click the upload zone to choose a file or drag an image onto it. When the upload completes, copy the shareable link it generates.",
      },
      {
        q: "What image formats and sizes does PikDB support?",
        a: "PikDB supports common formats like JPEG, PNG, GIF, and WebP, with a limit of 60 MB per image.",
      },
      {
        q: "Can I upload multiple images at once?",
        a: "Yes — drag and drop several files into the upload zone to upload them together.",
      },
    ],
    blocks: [
      {
        type: "lead",
        text: "Uploading is the heart of PikDB, and it's designed to take seconds. This guide walks through every step with screenshots and markings so you know exactly what to click.",
      },
      {
        type: "callout",
        variant: "note",
        text: "No account is required to upload. If you're signed in, your uploads are saved to your synced library automatically.",
      },
      { type: "heading", text: "Step-by-step upload" },
      {
        type: "steps",
        steps: [
          {
            title: "Navigate to the upload page",
            text: "From the home page, click the **Upload** button. From inside the dashboard, use the **Upload** item in the sidebar.",
            tips: [
              "The Upload button is prominently placed so it's easy to find.",
              "Look for the cloud/upload icon if labels are hidden on small screens.",
            ],
          },
          {
            title: "Open the upload zone",
            text: "On the upload page you'll see a large dashed **upload zone**. Click anywhere inside it to open your device's file browser.",
            screenshot: {
              src: "/assets/images/docs/upload/upload-zone.webp",
              alt: "The dashed upload zone with a 'choose files' prompt",
            },
          },
          {
            title: "Or drag and drop",
            text: "Prefer dragging? Drop one or more images straight onto the zone. This is the fastest way to upload several files at once.",
          },
          {
            title: "Copy your link and you're done",
            text: "When the upload finishes, PikDB shows a shareable **view/download link**. Click **Copy** and paste it anywhere. Your image is also now in your [dashboard](/dashboard).",
            tips: ["You can re-copy this link anytime from the dashboard."],
          },
        ],
      },
      {
        type: "callout",
        variant: "warning",
        text: "A public link can be opened by anyone who has it. For images you want limited to specific people, share them through an [end-to-end encrypted group room](/docs/group-rooms) instead.",
      },
      {
        type: "cta",
        title: "Upload your first image",
        buttons: [
          { label: "Go to upload", href: "/upload", variant: "primary" },
          { label: "How to download", href: "/docs/how-to-download", variant: "ghost" },
        ],
      },
      {
        type: "references",
        items: [
          { label: "How to share photos without an account", href: "/blog/share-photos-without-account" },
          { label: "Direct image links explained", href: "/blog/direct-image-links-explained" },
          { label: "Organise with folders", href: "/docs/organize-folders" },
        ],
      },
    ],
  },

  {
    slug: "how-to-download",
    title: "How to Download & Export Images",
    description:
      "Learn how to download images from PikDB, choose quality and format, and download several at once as a ZIP — with annotated step-by-step screenshots.",
    category: "Core Features",
    audience: "All users",
    order: 6,
    readingMinutes: 5,
    updated: "2026-11-21",
    totalTime: "PT2M",
    isHowTo: true,
    icon: "Download",
    faq: [
      {
        q: "How do I download an image from PikDB?",
        a: "Open the image from your dashboard or its direct link, then click the download button. You can choose the original quality or a web-optimised version.",
      },
      {
        q: "Can I download multiple images at once?",
        a: "Yes. Select several images in the dashboard and use 'Download selected' to get them together as a ZIP file.",
      },
    ],
    blocks: [
      {
        type: "lead",
        text: "Getting images back out of PikDB is just as quick as putting them in. You can download a single image at full quality, pick a web-optimised version, or grab many at once.",
      },
      { type: "heading", text: "Download a single image" },
      {
        type: "steps",
        steps: [
          {
            title: "Find and open the image",
            text: "In your [dashboard](/dashboard), use **search** or browse to the image, then click it to open the detail view. (A direct link works too.)",
            screenshot: {
              src: "/assets/images/docs/download/find-image.webp",
              alt: "Dashboard grid with an image selected and search bar visible",
            },
          },
          {
            title: "Click the download button",
            text: "Open the **Download** action to see available options.",
            screenshot: {
              src: "/assets/images/docs/download/download-button.webp",
              alt: "Image detail view with a highlighted download button",
            },
          },
          {
            title: "Choose quality and format",
            text: "Pick **Original** to keep every detail, or a **web-optimised** version for a smaller file. Choose a format that fits your use (see the format tips below).",
            tips: [
              "**Original** — best for printing or editing.",
              "**Web-optimised** — best for fast-loading pages.",
            ],
          },
        ],
      },
      {
        type: "callout",
        variant: "how",
        text: "Not sure which format to pick? JPEG is the safe default for photos; PNG keeps transparency and sharp edges; WebP/AVIF give the smallest files for the web. Our [image formats guide](/blog/image-formats-jpeg-png-webp-avif) explains when to use each.",
      },
      { type: "heading", text: "Download many at once (ZIP)" },
      {
        type: "steps",
        steps: [
          {
            title: "Select multiple images",
            text: "Use the checkboxes in the dashboard to select the images you want. Use the header checkbox to select all on the page.",
          },
          {
            title: "Download selected",
            text: "Click **Download selected** to receive the images together as a single ZIP file.",
            tips: ["Large batches may take a moment to prepare — that's normal."],
          },
        ],
      },
      {
        type: "cta",
        title: "Manage your library",
        buttons: [
          { label: "Open dashboard", href: "/dashboard", variant: "primary" },
          { label: "Image formats explained", href: "/blog/image-formats-jpeg-png-webp-avif", variant: "ghost" },
        ],
      },
      {
        type: "references",
        items: [
          { label: "Image formats explained", href: "/blog/image-formats-jpeg-png-webp-avif" },
          { label: "Organise with folders", href: "/docs/organize-folders" },
        ],
      },
    ],
  },

  {
    slug: "organize-folders",
    title: "Organise Images with Folders",
    description:
      "Keep a growing image library tidy. Learn how to create folders, move images into them, and use search and filters to find anything fast in PikDB.",
    category: "Core Features",
    audience: "Signed-in users",
    order: 7,
    readingMinutes: 5,
    updated: "2026-11-21",
    totalTime: "PT3M",
    isHowTo: true,
    icon: "FolderTree",
    faq: [
      {
        q: "How do I create a folder in PikDB?",
        a: "In the dashboard, use the New folder action in the sidebar or folder area, give it a name, and confirm. You can then move images into it.",
      },
      {
        q: "Can I move images between folders?",
        a: "Yes. Select one or more images and use the Move action to place them in any folder.",
      },
    ],
    blocks: [
      {
        type: "lead",
        text: "A handful of images is easy to manage; hundreds are not. **Folders** turn a cluttered library into something you can actually navigate. This guide shows how to create them and keep things tidy.",
      },
      {
        type: "callout",
        variant: "note",
        text: "Folders live in your library, so they work best when you're signed in — that way your organisation syncs across devices.",
      },
      { type: "heading", text: "Create and use folders" },
      {
        type: "steps",
        steps: [
          {
            title: "Create a new folder",
            text: "In the dashboard, open the **New folder** action, type a clear name (e.g. \"Travel 2026\"), and confirm.",
            screenshot: {
              src: "/assets/images/docs/folders/new-folder.webp",
              alt: "New folder dialog in the PikDB dashboard",
            },
            tips: ["Descriptive names ('Receipts', 'Logos') beat generic ones ('New folder 2')."],
          },
          {
            title: "Move images into a folder",
            text: "Select one or more images, then use **Move** and choose the destination folder.",
          },
          {
            title: "Open a folder to browse it",
            text: "Click a folder in the sidebar to view only its images. The search bar still works inside a folder.",
          },
        ],
      },
      {
        type: "callout",
        variant: "why",
        text: "Folders plus search is the fastest way to find anything. Folders give you broad buckets ('Work', 'Personal'); search narrows within them. Together they scale from ten images to ten thousand.",
      },
      { type: "heading", text: "Find images fast" },
      {
        type: "list",
        items: [
          "Type in the **search bar** to match by file name.",
          "Apply **filters** (date, type) to shrink the results.",
          "Open a **folder** first to search within a smaller set.",
          "Mark your most-used images as **favourites** for one-click access.",
        ],
      },
      {
        type: "cta",
        title: "Tidy up your library",
        buttons: [
          { label: "Open dashboard", href: "/dashboard", variant: "primary" },
          { label: "Favourites & trash", href: "/docs/favorites-trash", variant: "ghost" },
        ],
      },
      {
        type: "references",
        items: [
          { label: "Favourites & trash", href: "/docs/favorites-trash" },
          { label: "Navigation guide", href: "/docs/navigation-guide" },
        ],
      },
    ],
  },

  {
    slug: "favorites-trash",
    title: "Favourites & Trash: Quick Access and Safe Deletes",
    description:
      "Mark images as favourites for instant access, and understand how trash works in PikDB — including how to restore something you deleted by mistake.",
    category: "Core Features",
    audience: "Signed-in users",
    order: 8,
    readingMinutes: 4,
    updated: "2026-11-21",
    totalTime: "PT2M",
    isHowTo: true,
    icon: "Star",
    faq: [
      {
        q: "How do I favourite an image in PikDB?",
        a: "Hover or tap an image and select the star/favourite icon. Favourited images appear under Favourites in the sidebar for quick access.",
      },
      {
        q: "Can I recover a deleted image?",
        a: "Deleted images go to Trash first, where you can restore them. Images are only permanently removed when you empty the trash or after the retention period.",
      },
    ],
    blocks: [
      {
        type: "lead",
        text: "Two small features make day-to-day use much smoother: **favourites** for the images you reach for constantly, and **trash** so a delete is never a disaster.",
      },
      { type: "heading", text: "Favourites: one-click access" },
      {
        type: "steps",
        steps: [
          {
            title: "Mark a favourite",
            text: "Hover (or tap) an image and click the **star** icon. It's instantly added to Favourites.",
            screenshot: {
              src: "/assets/images/docs/favorites/mark-favorite.webp",
              alt: "Star icon on an image used to mark it as a favourite",
            },
          },
          {
            title: "Open your Favourites",
            text: "Click **Favourites** in the sidebar to see everything you've starred in one place.",
          },
        ],
      },
      { type: "heading", text: "Trash: deletes you can undo" },
      {
        type: "callout",
        variant: "how",
        text: "When you delete an image it moves to **Trash** rather than vanishing. From Trash you can **Restore** it, or empty the trash to remove it permanently. This safety net means a mis-click is easy to fix.",
      },
      {
        type: "steps",
        steps: [
          {
            title: "Restore from trash",
            text: "Open **Trash** in the sidebar, find the image, and click **Restore** to send it back to your library.",
            screenshot: {
              src: "/assets/images/docs/favorites/restore-trash.webp",
              alt: "Trash view with a restore option on a deleted image",
            },
          },
          {
            title: "Empty the trash (permanent)",
            text: "To free space for good, use **Empty trash**. This cannot be undone.",
            tips: ["Double-check before emptying — permanent deletes can't be recovered."],
          },
        ],
      },
      {
        type: "callout",
        variant: "warning",
        text: "Emptying the trash is permanent. If you're unsure, restore the image instead and decide later.",
      },
      {
        type: "cta",
        title: "Keep what matters close",
        buttons: [
          { label: "Open dashboard", href: "/dashboard", variant: "primary" },
          { label: "Organise with folders", href: "/docs/organize-folders", variant: "ghost" },
        ],
      },
      {
        type: "references",
        items: [
          { label: "Organise with folders", href: "/docs/organize-folders" },
          { label: "Navigation guide", href: "/docs/navigation-guide" },
        ],
      },
    ],
  },
];
