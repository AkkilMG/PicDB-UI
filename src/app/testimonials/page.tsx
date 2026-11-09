import Link from "next/link";
import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import TestimonialForm from "@/components/testimonials/form";

export const metadata: Metadata = {
  title: "Testimonials — PikDB",
  description:
    "Share your experience with PikDB and help us improve. Read what our community has to say.",
  alternates: { canonical: "https://www.pikdb.com/testimonials" },
};

export default function Testimonials() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft"
          >
            <Sparkles className="h-3.5 w-3.5 text-leaf" />
            PikDB
          </Link>

          <span className="app-badge-accent">Share your experience</span>

          <h1 className="mt-6 text-4xl font-bold leading-tight text-ink sm:text-5xl">
            Your voice matters to us
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
            Help us improve by sharing your honest feedback. Every testimonial helps us build something better.
          </p>
        </div>

        <TestimonialForm />

        <p className="mt-10 text-center text-xs text-mutedInk">
          <Link href="/" className="font-semibold text-ink hover:underline">
            Back to PikDB
          </Link>
        </p>
      </div>
    </main>
  );
}
