import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download, HelpCircle, Navigation, Sparkles, Upload, Users, Zap } from "lucide-react";
import Header from "@/components/main/header";
import Footer from "@/components/main/footer";

export const metadata: Metadata = {
  title: "Documentation — PikDB",
  description:
    "Learn how to use PikDB with step-by-step guides covering uploads, downloads, navigation, group rooms, and more.",
  robots: { index: true, follow: true },
  alternates: { canonical: "https://www.pikdb.com/docs" },
  openGraph: {
    title: "Documentation — PikDB",
    description:
      "Step-by-step guides for using PikDB. Uploads, downloads, navigation, and more.",
    url: "https://www.pikdb.com/docs",
    siteName: "PikDB",
    type: "website",
    images: [
      {
        url: "https://www.pikdb.com/assets/seo/website.png",
        width: 1200,
        height: 630,
        alt: "PikDB Documentation",
      },
    ],
  },
};

const docsSections = [
  {
    id: "how-to-upload",
    title: "How to Upload",
    description: "Step-by-step guide to uploading images",
    icon: Upload,
    href: "/docs/how-to-upload",
  },
  {
    id: "how-to-download",
    title: "How to Download",
    description: "Learn how to download images from PikDB",
    icon: Download,
    href: "/docs/how-to-download",
  },
  {
    id: "navigation-guide",
    title: "Navigation Guide",
    description: "Navigate through PikDB like a pro",
    icon: Navigation,
    href: "/docs/navigation-guide",
  },
  {
    id: "group-rooms",
    title: "Group Room Features",
    description: "Collaborate with others using group rooms",
    icon: Users,
    href: "/docs/group-rooms",
  },
];

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="mb-12 text-center">
          <span className="app-badge-accent">
            <Sparkles className="h-3 w-3" />
            Documentation
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-ink sm:text-5xl">PikDB Documentation</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
            Everything you need to know about using PikDB effectively. Find guides, tutorials, and answers to common
            questions.
          </p>
        </div>

        <div className="app-card mb-12 flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-leaf-soft text-leaf">
              <Zap className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-xl font-semibold text-ink">Quick start</h2>
              <p className="mt-1 text-sm text-ink-soft">New to PikDB? Start here to get up and running quickly.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/docs/how-to-upload" className="app-btn-primary">
              Get started
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/docs/what-is-PikDB" className="app-btn-ghost">
              What is PikDB?
            </Link>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {docsSections.map((section) => {
            const Icon = section.icon;
            return (
              <Link
                key={section.id}
                href={section.href}
                className="app-card group flex flex-col p-6 transition-colors hover:border-leaf/40 hover:bg-surface"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-leaf-soft text-leaf">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-lg font-semibold text-ink">{section.title}</h2>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-ink-soft">{section.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-leaf">
                  Read more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="app-card mx-auto mt-16 max-w-2xl p-8 text-center">
          <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-leaf-soft text-leaf">
            <HelpCircle className="h-5 w-5" />
          </span>
          <h2 className="mt-4 text-2xl font-semibold text-ink">Still need help?</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Can&apos;t find what you&apos;re looking for? Our support team is here to help.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/contact" className="app-btn-ghost">
              Contact support
            </Link>
            <Link href="/testimonials" className="app-btn-accent">
              Share feedback
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
