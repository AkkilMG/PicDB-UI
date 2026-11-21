import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, RefreshCw } from "lucide-react";
import Header from "@/components/main/header";
import Footer from "@/components/main/footer";
import JsonLd from "@/components/seo/JsonLd";
import ContentBlocks, { slugifyHeading } from "@/components/content/ContentBlocks";
import { guides, getGuide, getHowToSteps } from "@/content/docs";
import {
  SITE_URL,
  howToLd,
  faqLd,
  breadcrumbLd,
} from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) return { title: "Guide not found — PikDB Docs" };

  const url = `${SITE_URL}/docs/${guide.slug}`;
  return {
    title: `${guide.title} — PikDB Docs`,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${guide.title} — PikDB Docs`,
      description: guide.description,
      url,
      siteName: "PikDB",
      type: "article",
      images: [
        { url: `${SITE_URL}/assets/seo/website.png`, width: 1200, height: 630, alt: guide.title },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${guide.title} — PikDB Docs`,
      description: guide.description,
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

export default async function DocGuidePage({ params }: PageProps) {
  const slug = (await params).slug;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const currentIndex = guides.findIndex((g) => g.slug === slug);
  const prev = currentIndex > 0 ? guides[currentIndex - 1] : null;
  const next = currentIndex < guides.length - 1 ? guides[currentIndex + 1] : null;

  const toc = guide.blocks
    .filter((b): b is Extract<typeof b, { type: "heading" }> => b.type === "heading" && (b.level ?? 2) === 2)
    .map((b) => ({ id: b.id || slugifyHeading(b.text), text: b.text }));

  const jsonLd: Record<string, unknown>[] = [
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Docs", path: "/docs" },
      { name: guide.title, path: `/docs/${guide.slug}` },
    ]),
  ];
  if (guide.isHowTo) {
    const steps = getHowToSteps(guide);
    if (steps.length) {
      jsonLd.push(
        howToLd({
          name: guide.title,
          description: guide.description,
          slug: guide.slug,
          totalTime: guide.totalTime,
          steps,
        })
      );
    }
  }
  if (guide.faq.length) jsonLd.push(faqLd(guide.faq));

  return (
    <div className="min-h-screen bg-cream text-ink">
      <JsonLd data={jsonLd} />
      <Header />

      <main className="container mx-auto px-4 py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-mutedInk">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/docs" className="hover:text-ink">
                Docs
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="text-ink-soft" aria-current="page">
              {guide.title}
            </li>
          </ol>
        </nav>

        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,46rem)_16rem]">
          <article className="min-w-0">
            <header className="mb-8">
              <Link
                href="/docs"
                className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-ink lg:hidden"
              >
                <ArrowLeft className="h-4 w-4" /> All guides
              </Link>
              <div className="flex flex-wrap items-center gap-2">
                <span className="app-badge-accent">{guide.category}</span>
                <span className="app-badge">{guide.audience}</span>
              </div>
              <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                {guide.title}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">{guide.description}</p>
              <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-mutedInk">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" /> {guide.readingMinutes} min read
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <RefreshCw className="h-4 w-4" /> Updated {formatDate(guide.updated)}
                </span>
              </div>
            </header>

            {/* Mobile TOC */}
            {toc.length > 1 && (
              <details className="app-card mb-8 p-4 lg:hidden">
                <summary className="cursor-pointer text-sm font-semibold text-ink">On this page</summary>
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
              <ContentBlocks blocks={guide.blocks} />
            </div>

            {/* Prev / next */}
            <nav className="mt-12 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
              {prev ? (
                <Link
                  href={`/docs/${prev.slug}`}
                  className="app-card group flex flex-col p-5 transition-colors hover:border-leaf/40"
                >
                  <span className="text-xs text-mutedInk">Previous</span>
                  <span className="mt-1 inline-flex items-center gap-1.5 font-semibold text-ink">
                    <ArrowLeft className="h-4 w-4 text-leaf" /> {prev.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link
                  href={`/docs/${next.slug}`}
                  className="app-card group flex flex-col p-5 text-right transition-colors hover:border-leaf/40 sm:items-end"
                >
                  <span className="text-xs text-mutedInk">Next</span>
                  <span className="mt-1 inline-flex items-center gap-1.5 font-semibold text-ink">
                    {next.title} <ArrowRight className="h-4 w-4 text-leaf" />
                  </span>
                </Link>
              )}
            </nav>
          </article>

          {/* Sticky TOC */}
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
                <Link
                  href="/docs"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-ink"
                >
                  <ArrowLeft className="h-4 w-4" /> All guides
                </Link>
              </nav>
            )}
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
