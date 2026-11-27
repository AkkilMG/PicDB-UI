"use client";

import { useLanguage } from "@/contexts/language-context";
import { enHome, esHome, ruHome, hiHome, jaHome, ptHome, zhHome, arHome, deHome, filHome, viHome, bnHome, knHome, trHome, idHome, taHome, mrHome, teHome, mlHome, guHome, paHome, haHome, yoHome, igHome, mkHome, sqHome, urHome, faHome, heHome, nlHome, fiHome, itHome, frHome, msHome, thHome, siHome } from '@/config/text/home.text';
import type { Lang } from "@/config/text/languages";
import type { HomeText } from "@/config/text/home.text";
import type { HomeTestimonial } from "@/lib/testimonials";
import Header from "@/components/main/header";
import Footer from "@/components/main/footer";
import Hero from "@/components/home/hero";
import Ribbon from "@/components/home/ribbon";
import TrySection from "@/components/home/try-section";
import PeopleSection from "@/components/home/people";
import HowItWorks from "@/components/home/how-it-works";
import SecureSection from "@/components/home/secure";
import Features from "@/components/home/features";
import { SavingsCalculator } from "@/components/home/saving";
import AndroidSection from "@/components/home/android";
import LoveSection from "@/components/home/love";
import Faq from "@/components/home/faq";
import FinalCta from "@/components/home/final-cta";
import StickyCta from "@/components/home/sticky-cta";
import EthereaChat from "@/components/home/etherea-chat";

const langTextMap: Record<Lang, HomeText> = {
  en: enHome,
  es: esHome,
  ru: ruHome,
  hi: hiHome,
  ja: jaHome,
  pt: ptHome,
  zh: zhHome,
  ar: arHome,
  de: deHome,
  fil: filHome,
  vi: viHome,
  bn: bnHome,
  kn: knHome,
  tr: trHome,
  id: idHome,
  ta: taHome,
  mr: mrHome,
  te: teHome,
  ml: mlHome,
  gu: guHome,
  pa: paHome,
  ha: haHome,
  yo: yoHome,
  ig: igHome,
  mk: mkHome,
  sq: sqHome,
  ur: urHome,
  fa: faHome,
  he: heHome,
  nl: nlHome,
  fi: fiHome,
  it: itHome,
  fr: frHome,
  ms: msHome,
  th: thHome,
  si: siHome,
};

/**
 * Seeded marketing copy from the previous landing page. None of these were
 * submitted through the testimonial form, so they stay labelled as
 * illustrative instead of being presented as verified reviews.
 */
const SEEDED_TESTIMONIALS: HomeTestimonial[] = [
  {
    id: "seed-1",
    rating: 5,
    quote:
      "PikDB is incredibly easy to use and has streamlined our workflow. Uploading and managing images is now effortless for our whole team.",
    name: "Rahul Sharma",
    location: "Delhi, India",
    company: "Delhi Digital Services",
    illustrative: true,
  },
  {
    id: "seed-2",
    rating: 5,
    quote:
      "The free plan is generous and lets us get started without worrying about costs. It's perfect for startups and small businesses.",
    name: "Arjun Rao",
    location: "Bengaluru, India",
    company: "StartupLab",
    illustrative: true,
  },
  {
    id: "seed-3",
    rating: 5,
    quote:
      "Support is always quick to respond and genuinely helpful. Any questions we had were resolved in no time, which is rare these days.",
    name: "Naveen Shetty",
    location: "Mangaluru, India",
    company: "Creative Studios",
    illustrative: true,
  },
  {
    id: "seed-4",
    rating: 5,
    quote:
      "It's great to see a product made in India that matches global standards. We're proud to use PikDB for our projects.",
    name: "Rakesh Pai",
    location: "Mangaluru, India",
    company: "Design Agency",
    illustrative: true,
  },
  {
    id: "seed-5",
    rating: 5,
    quote:
      "PikDB is reliable and simple, but also powerful enough for our growing needs. Our team collaboration has improved a lot.",
    name: "Dilan Perera",
    location: "Colombo, Sri Lanka",
    company: "SL Media Solutions",
    illustrative: true,
  },
];

export default function HomeClient({
  approvedTestimonials = [],
}: {
  approvedTestimonials?: HomeTestimonial[];
}) {
  const { lang } = useLanguage();
  const data = langTextMap[lang] ?? enHome;

  const testimonials = [...approvedTestimonials, ...SEEDED_TESTIMONIALS];

  return (
    <div className="min-h-screen bg-bg text-ink">
      <Header />
      <main>
        <Hero text={data} />
        <Ribbon items={data.ribbon} />
        <TrySection text={data} />
        <PeopleSection text={data} />
        <HowItWorks text={data} />
        <SecureSection text={data} />
        <Features text={data} />
        {/* <SavingsCalculator text={data.saving} /> */}
        <AndroidSection text={data} />
        <LoveSection text={data} testimonials={testimonials} />
        <Faq text={data} />
        <FinalCta text={data} />
      </main>
      <Footer />
      <StickyCta text={data} />
      <EthereaChat text={data.chat} />
    </div>
  );
}
