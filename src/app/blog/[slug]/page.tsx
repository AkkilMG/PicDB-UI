import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, Calendar, Tag } from "lucide-react";
import Header from "@/components/main/header";
import Footer from "@/components/main/footer";
import JsonLd from "@/components/seo/JsonLd";
import ContentBlocks, { slugifyHeading } from "@/components/content/ContentBlocks";
import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/content/blog";
import {
  SITE_URL,
  absoluteUrl,
  articleLd,
  faqLd,
  breadcrumbLd,
} from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = getPostBySlug((await params).slug);
  if (!post) return { title: "Article not found — PikDB Blog" };

  const url = `${SITE_URL}/blog/${post.slug}`;
  const image = post.ogImage || `${SITE_URL}/assets/seo/website.png`;

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      siteName: "PikDB",
      type: "article",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified || post.datePublished,
      authors: ["Arkynox"],
      tags: post.tags,
      images: [{ url: image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [image],
    },
  };
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/** Estimate word count from authored blocks (for structured data). */
function countWords(post: ReturnType<typeof getPostBySlug>): number {
  if (!post) return 0;
  let text = "";
  for (const b of post.blocks) {
    if ("text" in b && typeof b.text === "string") text += " " + b.text;
    if (b.type === "list") text += " " + b.items.join(" ");
    if (b.type === "paragraph" || b.type === "lead") text += " " + b.text;
  }
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export default async function BlogPostPage({ params }: PageProps) {
  const slug = (await params).slug;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(slug);
  const toc = post.blocks
    .filter((b): b is Extract<typeof b, { type: "heading" }> => b.type === "heading" && (b.level ?? 2) === 2)
    .map((b) => ({ id: b.id || slugifyHeading(b.text), text: b.text }));

  const jsonLd = [
    articleLd({
      title: post.title,
      description: post.description,
      slug: post.slug,
      image: post.ogImage,
      datePublished: post.datePublished,
      dateModified: post.dateModified,
      section: post.category,
      keywords: post.tags,
      wordCount: countWords(post),
    }),
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
    ...(post.faq.length ? [faqLd(post.faq)] : []),
  ];

  return (
    <div className="min-h-screen bg-cream text-ink">
      <JsonLd data={jsonLd} />
      <Header />

      <main className="container mx-auto px-4 py-10">
        {/* Breadcrumb (visible) */}
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-mutedInk">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/blog" className="hover:text-ink">
                Blog
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="text-ink-soft" aria-current="page">
              {post.category}
            </li>
          </ol>
        </nav>

        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_minmax(0,46rem)_1fr]">
          {/* Left rail — back link */}
          <div className="hidden lg:block">
            <Link
              href="/blog"
              className="sticky top-24 inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" /> All articles
            </Link>
          </div>

          {/* Article */}
          <article className="min-w-0">
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="app-badge-accent">{post.category}</span>
                <span className="app-badge">{post.audience}</span>
              </div>
              <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                {post.title}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">{post.description}</p>
              <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-mutedInk">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" /> {post.readingMinutes} min read
                </span>
                <span className="inline-flex items-center gap-1.5">By Arkynox</span>
              </div>
            </header>

            {/* Hero image — a real screenshot of the PikDB app */}
            {post.heroImage && (
              <figure className="mb-8 overflow-hidden rounded-2xl border border-line bg-cream shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.heroImage}
                  alt={`${post.title} — PikDB`}
                  className="block h-auto w-full"
                  loading="eager"
                />
              </figure>
            )}

            {/* Mobile TOC */}
            {toc.length > 1 && (
              <details className="app-card mb-8 p-4 lg:hidden">
                <summary className="cursor-pointer text-sm font-semibold text-ink">
                  On this page
                </summary>
                <ul className="mt-3 space-y-2">
                  {toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="text-sm text-ink-soft hover:text-leaf">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            )}

            <div className="max-w-none">
              <ContentBlocks blocks={post.blocks} />
            </div>

            {/* Tags */}
            <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-line pt-6">
              <Tag className="h-4 w-4 text-mutedInk" />
              {post.tags.map((t) => (
                <span key={t} className="app-badge">
                  {t}
                </span>
              ))}
            </div>
          </article>

          {/* Right rail — sticky TOC */}
          <aside className="hidden lg:block">
            {toc.length > 1 && (
              <nav className="sticky top-24" aria-label="Table of contents">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-mutedInk">
                  On this page
                </p>
                <ul className="space-y-2 border-l border-line">
                  {toc.map((h) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className="-ml-px block border-l-2 border-transparent pl-3 text-sm text-ink-soft hover:border-leaf hover:text-leaf"
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </aside>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mx-auto mt-16 max-w-6xl">
            <h2 className="mb-6 text-2xl font-bold tracking-tight text-ink">Keep reading</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="app-card group flex flex-col p-6 transition-colors hover:border-leaf/40"
                >
                  <span className="text-3xl" aria-hidden>
                    {r.heroEmoji || "📷"}
                  </span>
                  <h3 className="mt-3 text-base font-semibold leading-snug text-ink">{r.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{r.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-leaf">
                    Read
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
