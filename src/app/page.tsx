import type { Metadata } from "next";
import HomeClient from "@/components/home/home-client";

export const metadata: Metadata = {
  title: "PikDB - Free Picture Storage",
  description:
    "PikDB is a free, anonymous and fast picture storage web application. Store, organize, and access your images easily from any device.",
  openGraph: {
    title: "PikDB - Free Picture Storage",
    description: "Store your images anonymously with PikDB",
    url: "https://www.pikdb.com",
    siteName: "PikDB",
    images: [
      {
        url: "https://www.pikdb.com/assets/seo/website.png",
        width: 1895,
        height: 907,
        alt: "PikDB Website",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PikDB - Free Picture Storage",
    description: "Store your images anonymously with PikDB",
    images: ["https://www.pikdb.com/assets/seo/website.png"],
  },
};

export default function Home() {
  return <HomeClient />;
}
