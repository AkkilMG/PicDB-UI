import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  HelpCircle,
  Navigation,
  Sparkles,
  Upload,
  Users,
  Zap,
  UserPlus,
  FolderTree,
  Star,
  Share2,
  Settings,
  ShieldCheck,
  Smartphone,
  BookOpen,
  type LucideIcon,
} from "lucide-react";
import Header from "@/components/main/header";
import Footer from "@/components/main/footer";
import JsonLd from "@/components/seo/JsonLd";
import { guides, docCategories, getGuidesByCategory } from "@/content/docs";
import { SITE_URL, breadcrumbLd, itemListLd, graphLd, ORGANIZATION_LD } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Documentation — Step-by-Step Guides",
  description:
    "PikDB documentation: step-by-step tutorials with annotated screenshots covering uploads, downloads, folders, sharing, group rooms, settings, security, and the mobile app.",
  robots: { index: true, follow: true },
  alternates: { canonical: `${SITE_URL}/docs` },
  openGraph: {
    title: "Documentation — PikDB",
    description:
      "Step-by-step guides with annotated screenshots for every PikDB feature — uploads, downloads, sharing, group rooms, and more.",
    url: `${SITE_URL}/docs`,
    siteName: "PikDB",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/assets/seo/website.png`,
        width: 1200,
        height: 630,
        alt: "PikDB Documentation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Documentation — PikDB",
    description:
      "Step-by-step guides with annotated screenshots for every PikDB feature.",
    images: [`${SITE_URL}/assets/seo/website.png`],
  },
};

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  Zap,
  UserPlus,
  Navigation,
  Upload,
  Download,
  FolderTree,
  Star,
  Share2,
  Users,
  Settings,
  ShieldCheck,
  Smartphone,
  BookOpen,
};

export default function DocsPage() {
  const jsonLd = [
    graphLd([
      ORGANIZATION_LD,
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/docs#collection`,
        name: "PikDB Documentation",
        url: `${SITE_URL}/docs`,
        description:
          "Step-by-step guides with annotated screenshots for every PikDB feature.",
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
    ]),
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Docs", path: "/docs" },
    ]),
    itemListLd(
      "PikDB Documentation Guides",
      guides.map((g) => ({
        name: g.title,
        path: `/docs/${g.slug}`,
        description: g.description,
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
            Documentation
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            PikDB Documentation
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
            Step-by-step guides — with annotated screenshots — for everything PikDB can do. New
            here? Start with the quick start, then explore the features you need.
          </p>
        </div>

        {/* Quick start banner */}
        <div className="app-card mb-12 flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-leaf-soft text-leaf">
              <Zap className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-xl font-semibold text-ink">Quick start</h2>
              <p className="mt-1 text-sm text-ink-soft">
                New to PikDB? Upload your first image and get a link in about three minutes.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/docs/getting-started" className="app-btn-primary">
              Get started
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/docs/what-is-PikDB" className="app-btn-ghost">
              What is PikDB?
            </Link>
          </div>
        </div>

        {/* Guides grouped by category */}
        <div className="space-y-14">
          {docCategories.map((category) => {
            const items = getGuidesByCategory(category);
            if (!items.length) return null;
            return (
              <section key={category}>
                <h2 className="mb-6 text-xl font-bold tracking-tight text-ink">{category}</h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((guide) => {
                    const Icon = iconMap[guide.icon] || BookOpen;
                    return (
                      <Link
                        key={guide.slug}
                        href={`/docs/${guide.slug}`}
                        className="app-card group flex flex-col p-6 transition-colors hover:border-leaf/40 hover:bg-surface"
                      >
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-leaf-soft text-leaf">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h3 className="mt-4 text-lg font-semibold text-ink">{guide.title}</h3>
                        <p className="mt-1 flex-1 text-sm leading-relaxed text-ink-soft">
                          {guide.description}
                        </p>
                        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-leaf">
                          Read guide
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        {/* Help */}
        <div className="app-card mx-auto mt-16 max-w-2xl p-8 text-center">
          <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-leaf-soft text-leaf">
            <HelpCircle className="h-5 w-5" />
          </span>
          <h2 className="mt-4 text-2xl font-semibold text-ink">Still need help?</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Can&apos;t find what you&apos;re looking for? Read the blog for deeper explainers, or reach
            out to support.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/blog" className="app-btn-ghost">
              Read the blog
            </Link>
            <Link href="/contact" className="app-btn-accent">
              Contact support
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
