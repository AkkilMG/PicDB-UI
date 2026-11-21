import type { BlogPost } from "./index";

export const e2eEncryption: BlogPost = {
  slug: "end-to-end-encryption-images",
  title: "How End-to-End Encryption Protects Your Shared Images",
  description:
    "What end-to-end encryption actually means for photos — in plain terms and then in technical detail. Learn how encrypted group rooms keep shared images private, even from the server.",
  excerpt:
    "\"End-to-end encrypted\" gets used a lot. Here is what it genuinely means for your images, how it differs from HTTPS, and how PikDB's group rooms apply it.",
  category: "Security & Privacy",
  audience: "Technical",
  tags: ["encryption", "end-to-end encryption", "security", "privacy", "group rooms"],
  datePublished: "2026-11-18",
  readingMinutes: 10,
  heroEmoji: "🔐",
  heroImage: "/assets/images/blog/groups.webp",
  ogImage: "https://www.pikdb.com/assets/images/blog/groups.webp",
  faq: [
    {
      q: "What does end-to-end encryption mean for images?",
      a: "End-to-end encryption (E2EE) means an image is encrypted on the sender's device and can only be decrypted by the intended recipients. The server that stores or relays it holds only unreadable ciphertext and never has the keys to view the content.",
    },
    {
      q: "Is HTTPS the same as end-to-end encryption?",
      a: "No. HTTPS (TLS) encrypts data in transit between your device and the server, but the server can still read the content once it arrives. End-to-end encryption keeps the content unreadable to the server itself — only the endpoints hold the keys.",
    },
    {
      q: "Can PikDB read images in an encrypted group room?",
      a: "In an end-to-end encrypted group room, content is encrypted with keys held by members, so the service stores only ciphertext and cannot read the shared images.",
    },
  ],
  blocks: [
    {
      type: "lead",
      text: "\"End-to-end encrypted\" is one of the most used — and most misunderstood — phrases in tech. This article explains what it really means for images, first in plain language and then at a level a developer can act on.",
    },

    { type: "heading", text: "The plain-language version" },
    {
      type: "paragraph",
      text: "Imagine putting a photo inside a locked box before you send it. Only the people you chose have a key. The courier who carries the box, and the warehouse that stores it overnight, can see the box but can never open it. **That courier and warehouse are the server. The key-holders are you and your recipients.** End-to-end encryption means only the ends — the people — can open the box.",
    },
    {
      type: "callout",
      variant: "key",
      text: "The defining property of end-to-end encryption: the service that stores or transmits your data cannot read it. It holds ciphertext and nothing more.",
    },

    { type: "heading", text: "Why HTTPS alone is not enough" },
    {
      type: "paragraph",
      text: "Almost every site today uses **HTTPS** (TLS). That encrypts data *in transit* — while it travels between your browser and the server — which stops eavesdroppers on public Wi-Fi or along the network path. This is essential, and PikDB uses it for every request.",
    },
    {
      type: "paragraph",
      text: "But TLS has a boundary: once your data reaches the server, it is **decrypted there** so the server can process it. For a public image you *want* this — the server needs to serve the picture to anyone with the link. For private, members-only content, though, you may want the server itself to be unable to read it. That's where end-to-end encryption goes further.",
    },
    {
      type: "table",
      headers: ["Property", "HTTPS / TLS", "End-to-end encryption"],
      rows: [
        ["Protects against network eavesdroppers", "Yes", "Yes"],
        ["Server can read the content", "Yes", "No"],
        ["Keys held by", "Server + client (session)", "Only the endpoints"],
        ["Best for", "Serving public images", "Private, members-only sharing"],
      ],
    },

    { type: "heading", text: "How it works under the hood" },
    {
      type: "paragraph",
      text: "Modern end-to-end encryption combines two kinds of cryptography. Here's the shape of it, without the heavy math:",
    },
    {
      type: "list",
      ordered: true,
      items: [
        "**Asymmetric keys for identity and key exchange.** Each member has a public key (shareable) and a private key (secret, never leaves their device). Public keys let members securely agree on a shared secret.",
        "**A symmetric content key for the actual data.** Images are encrypted with a fast symmetric cipher (such as AES-GCM). The symmetric key is what gets shared — securely — among members.",
        "**Encrypt on the device, upload ciphertext.** The image is encrypted *before* it leaves the sender's device. The server receives only the encrypted blob.",
        "**Decrypt on each recipient's device.** Members use their keys to recover the content key and decrypt the image locally. The server never sees the plaintext.",
      ],
    },
    {
      type: "callout",
      variant: "how",
      title: "How PikDB group rooms apply this",
      text: "In an end-to-end encrypted group room, content is encrypted for the room's members. PikDB stores ciphertext and relays it, but the keys live with the members — so the shared images are readable only inside the room, not by the service.",
    },

    { type: "heading", text: "A simplified mental model in code" },
    {
      type: "paragraph",
      text: "This pseudocode is illustrative — real systems add key rotation, authentication, and forward secrecy — but it captures the core idea:",
    },
    {
      type: "code",
      language: "javascript",
      caption: "Illustrative only — not production cryptography.",
      code: `// 1. Each member has an asymmetric key pair
const { publicKey, privateKey } = generateKeyPair();

// 2. A random symmetric key encrypts the actual image
const contentKey = randomKey();               // e.g. AES-256
const ciphertext = aesGcmEncrypt(image, contentKey);

// 3. The content key is wrapped for each member's public key
const wrappedKeys = members.map(m =>
  wrapKey(contentKey, m.publicKey)
);

// 4. Upload only ciphertext + wrapped keys. The server
//    never receives 'contentKey' or the plaintext image.
upload({ ciphertext, wrappedKeys });

// 5. A recipient unwraps the key with their private key
const key = unwrapKey(myWrappedKey, privateKey);
const image = aesGcmDecrypt(ciphertext, key);  // happens on-device`,
    },

    { type: "heading", text: "What end-to-end encryption does — and does not — protect" },
    {
      type: "paragraph",
      text: "Encryption is powerful but not magic. Being precise about its boundaries helps you use it wisely.",
    },
    {
      type: "list",
      items: [
        "✅ **Protects content from the server and the network** — stored and relayed data is unreadable without keys.",
        "✅ **Protects against most mass-surveillance and data-breach scenarios** — a stolen database yields only ciphertext.",
        "⚠️ **Does not protect a device that is already compromised** — if malware is on an endpoint, it can read decrypted content there.",
        "⚠️ **Does not hide the fact that communication happened** — metadata like timing may still exist unless separately minimised.",
        "⚠️ **Depends on trusting the endpoints** — anyone you add to a room can, by design, read what's shared there.",
      ],
    },
    {
      type: "callout",
      variant: "warning",
      text: "The weakest link in any encrypted system is usually the human one. Only invite people you trust into a group room, and keep the devices you use up to date.",
    },

    { type: "heading", text: "When should you use an encrypted room instead of a public link?" },
    {
      type: "paragraph",
      text: "Use a **public direct link** when the image is meant to be seen widely and isn't sensitive — a meme, a product photo, a diagram for a blog. Use an **end-to-end encrypted group room** when the audience should be limited to specific people: personal photos, internal team assets, documents, or anything you'd be uncomfortable seeing indexed by a search engine.",
    },

    {
      type: "cta",
      title: "Create a private, encrypted room",
      text: "Share images with a specific group where only members hold the keys.",
      buttons: [
        { label: "Group rooms guide", href: "/docs/group-rooms", variant: "primary" },
        { label: "Read the data security policy", href: "/policy/data-security", variant: "ghost" },
      ],
    },

    { type: "heading", text: "Frequently asked questions" },
    {
      type: "faq",
      items: [
        {
          q: "Is end-to-end encryption the same as a password-protected link?",
          a: "No. A password can gate access, but the server may still hold the readable content. End-to-end encryption means the content itself is unreadable to the server.",
        },
        {
          q: "Does encryption slow things down?",
          a: "Symmetric encryption like AES is extremely fast and hardware-accelerated on modern devices, so the overhead is negligible for typical images.",
        },
        {
          q: "Can I still download an encrypted image?",
          a: "Yes — it's decrypted on your device as a room member, then you can view or save it normally.",
        },
      ],
    },

    {
      type: "references",
      items: [
        { label: "PikDB data security policy", href: "/policy/data-security" },
        { label: "Group rooms step-by-step guide", href: "/docs/group-rooms" },
        {
          label: "AES-GCM (authenticated encryption)",
          href: "https://en.wikipedia.org/wiki/Galois/Counter_Mode",
          note: "Background reading",
        },
        {
          label: "Transport Layer Security (TLS)",
          href: "https://en.wikipedia.org/wiki/Transport_Layer_Security",
          note: "How HTTPS protects data in transit",
        },
      ],
    },
  ],
};
