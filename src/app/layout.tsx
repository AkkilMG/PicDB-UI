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
    default: "PikDB — Free Picture Storage",
    template: "%s | PikDB by Arkynox",
  },
  description:
    "PikDB is a free, anonymous, encrypted picture storage web application built by Arkynox. Store, organize, and access your images easily from any device.",
  keywords: keywords,
  authors: [{ name: "Arkynox", url: "https://www.pikdb.com" }],
  creator: "Arkynox",
  publisher: "Arkynox",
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
    alternateLocale: [
      "es_ES", "ru_RU", "hi_IN", "ja_JP", "pt_BR", "zh_CN", "ar_SA",
      "de_DE", "fil_PH", "vi_VN", "bn_BD", "kn_IN", "tr_TR", "id_ID",
      "ta_IN", "mr_IN", "te_IN", "ml_IN", "gu_IN", "pa_IN", "ha_NG",
      "yo_NG", "ig_NG", "mk_MK", "sq_AL", "ur_PK", "fa_IR", "he_IL",
      "nl_NL", "fi_FI", "it_IT", "fr_FR", "ms_MY", "th_TH", "si_LK",
    ],
    url: "https://www.pikdb.com",
    title: "PikDB — Free Picture Storage",
    description:
      "Free, anonymous, encrypted picture storage. Drop a photo, get a direct link — no sign-up.",
    siteName: "PikDB",
    images: [
      {
        url: "https://www.pikdb.com/assets/seo/website.png",
        width: 1200,
        height: 630,
        alt: "PikDB — Free Anonymous Picture Storage",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@ArkynoxTech",
    creator: "@ArkynoxTech",
    title: "PikDB — Free Picture Storage",
    description:
      "Free, anonymous, encrypted picture storage. Drop a photo, get a direct link — no sign-up.",
    images: ["https://www.pikdb.com/assets/seo/website.png"],
  },
  alternates: {
    canonical: "https://www.pikdb.com",
    languages: {
      "en-US": "https://www.pikdb.com",
      "es-ES": "https://www.pikdb.com",
      "ru-RU": "https://www.pikdb.com",
      "hi-IN": "https://www.pikdb.com",
      "ja-JP": "https://www.pikdb.com",
      "pt-BR": "https://www.pikdb.com",
      "zh-CN": "https://www.pikdb.com",
      "ar-SA": "https://www.pikdb.com",
      "de-DE": "https://www.pikdb.com",
      "fil-PH": "https://www.pikdb.com",
      "vi-VN": "https://www.pikdb.com",
      "bn-BD": "https://www.pikdb.com",
      "kn-IN": "https://www.pikdb.com",
      "tr-TR": "https://www.pikdb.com",
      "id-ID": "https://www.pikdb.com",
      "ta-IN": "https://www.pikdb.com",
      "mr-IN": "https://www.pikdb.com",
      "te-IN": "https://www.pikdb.com",
      "ml-IN": "https://www.pikdb.com",
      "gu-IN": "https://www.pikdb.com",
      "pa-IN": "https://www.pikdb.com",
      "ha-NG": "https://www.pikdb.com",
      "yo-NG": "https://www.pikdb.com",
      "ig-NG": "https://www.pikdb.com",
      "mk-MK": "https://www.pikdb.com",
      "sq-AL": "https://www.pikdb.com",
      "ur-PK": "https://www.pikdb.com",
      "fa-IR": "https://www.pikdb.com",
      "he-IL": "https://www.pikdb.com",
      "nl-NL": "https://www.pikdb.com",
      "fi-FI": "https://www.pikdb.com",
      "it-IT": "https://www.pikdb.com",
      "fr-FR": "https://www.pikdb.com",
      "ms-MY": "https://www.pikdb.com",
      "th-TH": "https://www.pikdb.com",
      "si-LK": "https://www.pikdb.com",
    },
  },
  icons: {
    icon: [
      { url: "/assets/logo/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/assets/logo/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/assets/logo/apple-touch-icon.png" }],
    other: [
      { rel: "manifest", url: "/assets/logo/site.webmanifest" },
    ],
  },
  appleWebApp: {
    capable: true,
    title: "PikDB",
    statusBarStyle: "black-translucent",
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
        <meta name="theme-color" content="#000000" />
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
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                name: "Arkynox",
                url: "https://www.pikdb.com",
                logo: "https://www.pikdb.com/assets/logo/pikdb-logo-512.png",
                sameAs: ["https://github.com/Arkynox"],
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "PikDB",
                url: "https://www.pikdb.com",
                description:
                  "Free, anonymous, encrypted picture storage. Drop a photo, get a direct link — no sign-up.",
                inLanguage: [
                  "en", "es", "ru", "hi", "ja", "pt", "zh", "ar", "de", "fil", "vi",
                  "bn", "kn", "tr", "id", "ta", "mr", "te", "ml", "gu", "pa",
                  "ha", "yo", "ig", "mk", "sq", "ur", "fa", "he", "nl", "fi",
                  "it", "fr", "ms", "th", "si",
                ],
                potentialAction: {
                  "@type": "SearchAction",
                  target: "https://www.pikdb.com/docs",
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "WebApplication",
                name: "PikDB",
                url: "https://www.pikdb.com",
                applicationCategory: "MultimediaApplication",
                operatingSystem: "Web, Android",
                description:
                  "Free, anonymous, encrypted picture storage. Upload images without signing up and get direct links instantly.",
                offers: {
                  "@type": "Offer",
                  price: "0",
                  priceCurrency: "USD",
                },
                browserRequirements: "Requires JavaScript",
                softwareVersion: "1.0.0",
              },
            ]),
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

