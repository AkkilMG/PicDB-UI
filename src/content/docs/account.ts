import type { DocGuide } from "./index";

export const accountGuides: DocGuide[] = [
  {
    slug: "settings-permissions",
    title: "Settings & Browser Permissions",
    description:
      "Configure PikDB to suit you: theme and text size, notifications, and browser permissions like camera and location — all from the settings page.",
    category: "Account & Settings",
    audience: "All users",
    order: 11,
    readingMinutes: 5,
    updated: "2026-11-21",
    totalTime: "PT3M",
    isHowTo: true,
    icon: "Settings",
    faq: [
      {
        q: "Where are PikDB's settings?",
        a: "Open the dashboard and go to Settings in the sidebar (or the account menu). There you can change appearance, notifications, and site permissions.",
      },
      {
        q: "Why does PikDB ask for camera or location permission?",
        a: "These are optional. Camera access lets you capture and upload a photo directly; other permissions enable specific conveniences. You can grant or revoke each one in settings or your browser.",
      },
    ],
    blocks: [
      {
        type: "lead",
        text: "PikDB adapts to you. From the **settings page** you can tune the look and feel, control notifications, and manage the browser permissions that unlock features like capturing a photo with your camera.",
      },
      { type: "heading", text: "Open settings" },
      {
        type: "steps",
        steps: [
          {
            title: "Go to Settings",
            text: "In the [dashboard](/dashboard), click **Settings** in the sidebar, or open it from the account menu.",
            screenshot: {
              src: "/assets/images/docs/settings/open-settings.webp",
              alt: "Settings item in the dashboard sidebar",
            },
          },
          {
            title: "Adjust appearance",
            text: "Choose a **theme** (light, dark, or system) and a **text size** that's comfortable to read.",
            screenshot: {
              src: "/assets/images/docs/settings/appearance.webp",
              alt: "Appearance settings with theme and text-size options",
            },
            tips: ["'System' theme follows your device's light/dark setting automatically."],
          },
          {
            title: "Manage permissions",
            text: "Grant or revoke **camera**, **location**, and other browser permissions. Each is optional and enables a specific convenience.",
            screenshot: {
              src: "/assets/images/docs/settings/permissions.webp",
              alt: "Permission toggles for camera and location",
            },
          },
        ],
      },
      {
        type: "callout",
        variant: "why",
        text: "Permissions are opt-in on purpose. PikDB asks only when a feature needs it, and you stay in control — you can revoke anything later from settings or directly in your browser's site settings.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "If a permission prompt was dismissed and the feature isn't working, re-enable it from your browser's address-bar site settings, then refresh the page.",
      },
      {
        type: "cta",
        title: "Make PikDB yours",
        buttons: [
          { label: "Open settings", href: "/dashboard/settings", variant: "primary" },
          { label: "Account security", href: "/docs/account-security", variant: "ghost" },
        ],
      },
      {
        type: "references",
        items: [
          { label: "Account security", href: "/docs/account-security" },
          { label: "Cookies policy", href: "/policy/cookies" },
          { label: "Privacy policy", href: "/policy/privacy" },
        ],
      },
    ],
  },

  {
    slug: "account-security",
    title: "Keeping Your Account Secure",
    description:
      "Practical steps to protect your PikDB account and images — strong sign-in, reviewing active sessions, revoking devices, and sharing safely.",
    category: "Account & Settings",
    audience: "Signed-in users",
    order: 12,
    readingMinutes: 5,
    updated: "2026-11-21",
    icon: "ShieldCheck",
    faq: [
      {
        q: "How do I keep my PikDB account secure?",
        a: "Use a strong, unique password or Google sign-in, review your active sessions, sign out devices you no longer use, and share sensitive images through encrypted group rooms rather than public links.",
      },
      {
        q: "Can I see which devices are signed in?",
        a: "Yes. PikDB shows your active sessions so you can review them and revoke access for any device you don't recognise.",
      },
    ],
    blocks: [
      {
        type: "lead",
        text: "Your PikDB account is the key to your synced library, so a few good habits keep it — and your images — safe. None of this takes long, and most of it you only do once.",
      },
      { type: "heading", text: "Strong, simple sign-in" },
      {
        type: "list",
        items: [
          "Use a **unique password** you don't reuse elsewhere, or **sign in with Google** to lean on its protections.",
          "Never share your password; PikDB will never ask for it by email or message.",
          "If you suspect it's been exposed, change it promptly.",
        ],
      },
      { type: "heading", text: "Review active sessions and devices" },
      {
        type: "callout",
        variant: "how",
        text: "PikDB keeps a list of the devices currently signed in to your account. Reviewing it periodically — and signing out anything unfamiliar — is the single most effective way to stay secure.",
      },
      {
        type: "steps",
        steps: [
          {
            title: "Open your sessions",
            text: "In **Settings**, find the **active sessions** or **devices** area to see where your account is signed in.",
            screenshot: {
              src: "/assets/images/docs/security/active-sessions.webp",
              alt: "List of active sessions showing devices and locations",
            },
          },
          {
            title: "Revoke anything you don't recognise",
            text: "Sign out a specific device, or revoke all other sessions in one action if something looks wrong.",
            tips: ["Revoking is instant — the device must sign in again to regain access."],
          },
        ],
      },
      { type: "heading", text: "Share safely" },
      {
        type: "callout",
        variant: "warning",
        text: "Remember that a public image link can be opened by anyone who has it. For anything sensitive, share through an [end-to-end encrypted group room](/docs/group-rooms) so only members can view it.",
      },
      {
        type: "cta",
        title: "Review your security now",
        buttons: [
          { label: "Open settings", href: "/dashboard/settings", variant: "primary" },
          { label: "Data security policy", href: "/policy/data-security", variant: "ghost" },
        ],
      },
      {
        type: "references",
        items: [
          { label: "Settings & permissions", href: "/docs/settings-permissions" },
          { label: "Data security policy", href: "/policy/data-security" },
          { label: "How end-to-end encryption works", href: "/blog/end-to-end-encryption-images" },
        ],
      },
    ],
  },

  {
    slug: "mobile-app",
    title: "Using PikDB on Mobile & the Android App",
    description:
      "Use PikDB on your phone — in any mobile browser or with the dedicated Android app. Learn how to upload from your gallery or camera and share on the go.",
    category: "Account & Settings",
    audience: "Mobile users",
    order: 13,
    readingMinutes: 4,
    updated: "2026-11-21",
    totalTime: "PT2M",
    isHowTo: true,
    icon: "Smartphone",
    faq: [
      {
        q: "Is there a PikDB mobile app?",
        a: "Yes — there's a PikDB Android app on Google Play. You can also use PikDB in any mobile browser without installing anything.",
      },
      {
        q: "How do I upload a photo from my phone?",
        a: "Open PikDB, tap the upload zone, and choose a photo from your gallery or take a new one with your camera. Then copy the shareable link.",
      },
    ],
    blocks: [
      {
        type: "lead",
        text: "Most photos start on a phone, so PikDB works great there. Use it in **any mobile browser**, or install the **Android app** for a smoother, native experience.",
      },
      { type: "heading", text: "Upload from your phone" },
      {
        type: "steps",
        steps: [
          {
            title: "Open PikDB",
            text: "Launch the Android app, or visit PikDB in your mobile browser and tap **Upload**.",
            screenshot: {
              src: "/assets/images/docs/mobile/mobile-upload.webp",
              alt: "PikDB upload screen on a phone",
              ratio: "9/16",
            },
          },
          {
            title: "Pick from gallery or camera",
            text: "Choose an existing photo from your **gallery**, or take a **new one** with your camera (grant camera access if asked).",
            tips: ["Camera capture is handy for quickly sharing something in front of you."],
          },
          {
            title: "Copy and share",
            text: "After upload, tap **Copy** and share the link in any app — messages, email, or social.",
          },
        ],
      },
      {
        type: "callout",
        variant: "tip",
        text: "Signed in on both your phone and computer? Your library syncs, so you can upload on mobile and grab the link later on your desktop.",
      },
      {
        type: "cta",
        title: "Get PikDB on your phone",
        buttons: [
          {
            label: "Download the Android app",
            href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=en_US",
            variant: "primary",
          },
          { label: "Open PikDB in a browser", href: "/upload", variant: "ghost" },
        ],
      },
      {
        type: "references",
        items: [
          { label: "How to upload images", href: "/docs/how-to-upload" },
          { label: "Settings & permissions", href: "/docs/settings-permissions" },
          {
            label: "PikDB on Google Play",
            href: "https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=en_US",
          },
        ],
      },
    ],
  },
];
