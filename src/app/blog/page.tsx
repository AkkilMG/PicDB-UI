import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Sparkles, Rss } from "lucide-react";
import Header from "@/components/main/header";
import Footer from "@/components/main/footer";
import JsonLd from "@/components/seo/JsonLd";
import { getAllPosts, blogCategories } from "@/content/blog";
import {
  SITE_URL,
  breadcrumbLd,
  itemListLd,
  graphLd,
  ORGANIZATION_LD,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "Blog — Image Hosting, Privacy & Sharing Guides",
  description:
    "The PikDB blog: plain-English and technical guides on free image hosting, direct links, encryption, privacy, and sharing photos online — for everyone from beginners to developers.",
  keywords: [
    "image hosting blog",
    "how to share photos",
    "free image hosting",
    "direct image links",
    "image encryption",
    "image formats",
    "PikDB",
  ],
  alternates: {
    canonical: `${SITE_URL}/blog`,
    types: { "application/rss+xml": `${SITE_URL}/blog/rss.xml` },
  },
  openGraph: {
    title: "PikDB Blog — Image Hosting, Privacy & Sharing Guides",
    description:
      "Plain-English and technical guides on free image hosting, direct links, encryption, and sharing photos online.",
    url: `${SITE_URL}/blog`,
    siteName: "PikDB",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/assets/seo/website.png`,
        width: 1200,
        height: 630,
        alt: "PikDB Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PikDB Blog — Image Hosting, Privacy & Sharing Guides",
    description:
      "Plain-English and technical guides on free image hosting, direct links, encryption, and sharing photos online.",
    images: [`${SITE_URL}/assets/seo/website.png`],
  },
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogIndexPage() {
  const allPosts = getAllPosts();
  const [featured, ...rest] = allPosts;

  const jsonLd = [
    graphLd([
      ORGANIZATION_LD,
      {
        "@type": "Blog",
        "@id": `${SITE_URL}/blog#blog`,
        name: "PikDB Blog",
        url: `${SITE_URL}/blog`,
        description:
          "Guides on free image hosting, direct links, encryption, privacy, and sharing photos online.",
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ]),
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
    ]),
    itemListLd(
      "PikDB Blog Articles",
      allPosts.map((p) => ({
        name: p.title,
        path: `/blog/${p.slug}`,
        description: p.description,
      }))
    ),
  ];

  return (
    <div className="min-h-screen bg-cream text-ink">
      <JsonLd data={jsonLd} />
      <Header />
      <main className="container mx-auto px-4 py-12">
        {/* Hero */}
        <div className="mb-12 text-center">
          <span className="app-badge-accent">
            <Sparkles className="h-3 w-3" />
            PikDB Blog
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Guides on image hosting, privacy, and sharing
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
            Clear, honest articles — from 30-second how-tos for everyone to deep technical
            explainers for developers. Learn how to host, share, and protect your images.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {blogCategories.map((cat) => (
              <span key={cat} className="app-badge">
                {cat}
              </span>
            ))}
            <a
              href="/blog/rss.xml"
              className="app-badge hover:bg-cream"
              aria-label="Subscribe via RSS"
            >
              <Rss className="h-3 w-3" /> RSS
            </a>
          </div>
        </div>

        {/* Featured post */}
        {featured && (
          <Link
            href={`/blog/${featured.slug}`}
            className="app-card group mb-12 flex flex-col overflow-hidden transition-colors hover:border-leaf/40 md:flex-row"
          >
            {featured.heroImage ? (
              <div className="relative md:w-2/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.heroImage}
                  alt={featured.title}
                  loading="lazy"
                  className="h-48 w-full object-cover object-top md:h-full"
                />
              </div>
            ) : (
              <div className="flex items-center justify-center bg-leaf-soft/50 p-10 text-7xl md:w-2/5" aria-hidden>
                {featured.heroEmoji || "📷"}
              </div>
            )}
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="app-badge-accent">Featured</span>
                <span className="app-badge">{featured.category}</span>
                <span className="app-badge">{featured.audience}</span>
              </div>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-soft">
                {featured.excerpt}
              </p>
              <div className="mt-5 flex items-center justify-between">
                <span className="flex items-center gap-3 text-sm text-mutedInk">
                  <time dateTime={featured.datePublished}>{formatDate(featured.datePublished)}</time>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {featured.readingMinutes} min read
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-leaf">
                  Read article
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </Link>
        )}

        {/* Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="app-card group flex flex-col overflow-hidden transition-colors hover:border-leaf/40"
            >
              {post.heroImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={post.heroImage}
                  alt={post.title}
                  loading="lazy"
                  className="h-40 w-full object-cover object-top"
                />
              ) : (
                <div className="flex items-center justify-center bg-leaf-soft/40 py-10 text-5xl" aria-hidden>
                  {post.heroEmoji || "📷"}
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="app-badge">{post.category}</span>
                </div>
                <h2 className="mt-3 text-lg font-semibold leading-snug text-ink">{post.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{post.excerpt}</p>
                <div className="mt-5 flex items-center justify-between text-xs text-mutedInk">
                  <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {post.readingMinutes} min
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Closing CTA */}
        <div className="app-card mx-auto mt-16 max-w-2xl p-8 text-center">
          <h2 className="text-2xl font-semibold text-ink">Ready to try it yourself?</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Upload an image and get a free, shareable direct link — no account required.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/upload" className="app-btn-primary">
              Upload an image
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/docs" className="app-btn-ghost">
              Browse the docs
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
