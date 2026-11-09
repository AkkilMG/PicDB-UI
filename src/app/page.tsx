import type { Metadata } from "next";
import HomeClient from "@/components/home/home-client";
import { getApprovedTestimonials } from "@/lib/testimonials";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "PikDB — Never see \u201CStorage Full\u201D again. Free picture storage.",
  description:
    "Free, anonymous, encrypted picture storage. Drop a photo, get a direct link — no sign-up. Web and Android. By Arkynox.",
  openGraph: {
    title: "PikDB — Free, anonymous picture storage",
    description:
      "Free, anonymous, encrypted picture storage. Drop a photo, get a direct link — no sign-up.",
    url: "https://www.pikdb.com",
    siteName: "PikDB",
    images: [
      {
        url: "https://www.pikdb.com/assets/seo/website.png",
        width: 1200,
        height: 630,
        alt: "PikDB — Free Anonymous Picture Storage",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PikDB — Never see \u201CStorage Full\u201D again",
    description:
      "Free, anonymous, encrypted picture storage. Drop a photo, get a direct link — no sign-up.",
    images: ["https://www.pikdb.com/assets/seo/website.png"],
  },
};

export default async function Home() {
  // Server-only read of reviewed testimonials; fails closed to an empty list.
  const approvedTestimonials = await getApprovedTestimonials();
  return <HomeClient approvedTestimonials={approvedTestimonials} />;
}
