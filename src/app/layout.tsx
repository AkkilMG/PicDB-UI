import type { Metadata } from "next";
import { Bricolage_Grotesque, Caveat, Geist_Mono, Lexend } from "next/font/google";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";
import RootClient from "@/components/root-client";
import { LanguageProvider } from "@/contexts/language-context";
import { keywords } from "@/config/seo.config";

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "800"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const THEME_BOOTSTRAP = `(function(){try{
var raw=localStorage.getItem('pikdb_preferences');
var p=raw?JSON.parse(raw):null;
var theme=(p&&p.theme)||localStorage.getItem('pk-theme')||'light';
var size=(p&&p.textSize)||localStorage.getItem('pk-fs')||'normal';
var dark=theme==='dark'||(theme==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);
var root=document.documentElement;
root.classList.toggle('dark',dark);
root.dataset.theme=dark?'dark':'light';
root.style.fontSize=size==='xlarge'?'20px':size==='large'?'18px':'16px';
root.lang=localStorage.getItem('lang')||'en';
}catch(e){}})();`;

export const metadata: Metadata = {
  title: {
    default: "PikDB - Free Picture Storage",
    template: "%s | PikDB by Arkynox",
  },
  description:
    "PikDB is a free, anonymously and fast picture storage web application built by Arkynox. Store, organize, and access your images easily from any device.",
  keywords: keywords,
  authors: [{ name: "Arkynox" }],
  creator: "Arkynox",
  metadataBase: new URL("https://www.pikdb.com"),
  robots: {
    index: true,
    follow: true,
    googleBot:
      "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.pikdb.com",
    title: "PikDB - Free Picture Storage",
    description: "Store your images anonymously with PikDB",
    siteName: "PikDB",
    images: [
      {
        url: "https://www.pikdb.com/assets/seo/website.png",
        width: 1895,
        height: 907,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@ArkynoxTech",
    title: "PikDB - Free Picture Storage",
    description: "Store your images anonymously with PikDB",
    images: ["https://www.pikdb.com/assets/seo/website.png"],
  },
  alternates: {
    canonical: "https://www.pikdb.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP }} />
        <link rel="icon" type="image/png" sizes="32x32" href="/assets/logo/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/assets/logo/favicon-16x16.png" />
        <link rel="apple-touch-icon" href="/assets/logo/apple-touch-icon.png" />
        <link rel="manifest" href="/assets/logo/site.webmanifest" />
        <meta name="theme-color" content="#000000" />
        <meta name="apple-mobile-web-app-title" content="PikDB" />
        <meta
          name="google-adsense-account"
          content="ca-pub-3201703650411352"
        />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" />
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Arkynox",
              url: "https://www.pikdb.com",
              logo: "https://www.pikdb.com/assets/logo/pikdb-logo-512.png",
            }),
          }}
        />
      </head>

      <body
        className={`${lexend.variable} ${display.variable} ${caveat.variable} ${geistMono.variable} antialiased scrollbar`}
      >
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-3V7FC6JL7R"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-3V7FC6JL7R');`}
        </Script>
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3201703650411352"
          strategy="lazyOnload"
          crossOrigin="anonymous"
        />
        <LanguageProvider>
          <RootClient>{children}</RootClient>
        </LanguageProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}

