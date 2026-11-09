"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Mail, Twitter } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { footerTextMap, type FooterColumn, type FooterLink } from "@/config/text/footer.text";

function FooterLinkItem({ item }: { item: FooterLink }) {
  const className = "text-mut transition hover:text-ink";
  if (item.external || item.link.startsWith("http") || item.link.startsWith("mailto:")) {
    return (
      <a
        href={item.link}
        target={item.link.startsWith("mailto:") ? undefined : "_blank"}
        rel={item.link.startsWith("mailto:") ? undefined : "noopener noreferrer"}
        className={className}
      >
        {item.title}
      </a>
    );
  }
  return (
    <Link href={item.link} className={className}>
      {item.title}
    </Link>
  );
}

function Column({ column }: { column: FooterColumn }) {
  return (
    <nav aria-label={column.title} className="grid content-start gap-2.5">
      <b className="font-display text-base font-bold text-ink">{column.title}</b>
      {column.links.map((item) => (
        <FooterLinkItem key={`${item.link}-${item.title}`} item={item} />
      ))}
    </nav>
  );
}

export default function Footer() {
  const { lang } = useLanguage();
  const t = footerTextMap[lang] ?? footerTextMap.en;

  return (
    <footer className="border-t border-ink/10 bg-sun2/40 px-5 pb-12 pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2.7fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/assets/logo/pikdb-mark-128.png"
                alt="PikDB"
                width={44}
                height={44}
                className="h-11 w-11 rounded-xl"
              />
              <span className="font-display text-2xl font-extrabold text-ink">PikDB</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mut">{t.tagline}</p>

            <p className="pk-hand mt-6 mb-2 text-2xl text-mut">{t.findUs}</p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href="https://x.com/ArkynoxTech"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.social.x}
                title="@ArkynoxTech"
                className="pk-btn pk-card grid h-11 w-11 place-items-center rounded-full text-ink transition hover:bg-ink hover:text-bg"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/heimancreation/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.social.instagram}
                className="pk-btn pk-card grid h-11 w-11 place-items-center rounded-full transition hover:bg-sun"
              >
                <Image src="/assets/icons/instagram.webp" alt="" width={20} height={20} className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/Arkynox/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.social.linkedin}
                className="pk-btn pk-card grid h-11 w-11 place-items-center rounded-full transition hover:bg-sky2"
              >
                <Image src="/assets/icons/linkedin.webp" alt="" width={20} height={20} className="h-5 w-5" />
              </a>
              <a
                href="https://github.com/Arkynox"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.social.github}
                className="pk-btn pk-card grid h-11 w-11 place-items-center rounded-full transition hover:bg-sun2"
              >
                <Image src="/assets/icons/github.webp" alt="" width={20} height={20} className="h-5 w-5" />
              </a>
              <a
                href="mailto:contact@arkynox.com"
                aria-label={t.social.email}
                className="pk-btn pk-card grid h-11 w-11 place-items-center rounded-full text-ink transition hover:bg-sun"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>

            <a
              href="https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=en_US"
              target="_blank"
              rel="noopener noreferrer"
              className="pk-btn mt-6 inline-flex items-center gap-3 rounded-2xl bg-[#172033] px-5 py-3 text-sm font-semibold text-[#FFF8E1]"
            >
              <svg className="kOqhQd" aria-hidden="true" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" width="24" height="24"><path fill="none" d="M0,0h40v40H0V0z"></path><g><path d="M19.7,19.2L4.3,35.3c0,0,0,0,0,0c0.5,1.7,2.1,3,4,3c0.8,0,1.5-0.2,2.1-0.6l0,0l17.4-9.9L19.7,19.2z" fill="#EA4335"></path><path d="M35.3,16.4L35.3,16.4l-7.5-4.3l-8.4,7.4l8.5,8.3l7.5-4.2c1.3-0.7,2.2-2.1,2.2-3.6C37.5,18.5,36.6,17.1,35.3,16.4z" fill="#FBBC04"></path><path d="M4.3,4.7C4.2,5,4.2,5.4,4.2,5.8v28.5c0,0.4,0,0.7,0.1,1.1l16-15.7L4.3,4.7z" fill="#4285F4"></path><path d="M19.8,20l8-7.9L10.5,2.3C9.9,1.9,9.1,1.7,8.3,1.7c-1.9,0-3.6,1.3-4,3c0,0,0,0,0,0L19.8,20z" fill="#34A853"></path></g></svg>
              <span className="text-left leading-tight">
                <small className="block text-[10px] font-normal opacity-70">{t.appStoreSmall}</small>
                {t.appStore}
              </span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 text-sm sm:grid-cols-4">
            <Column column={t.columns.platforms} />
            <div className="grid content-start gap-10">
              <Column column={t.columns.insights} />
              <Column column={t.columns.resources} />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <Column column={t.columns.legal} />
            </div>
            <Column column={t.columns.app} />
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-6 text-xs text-mut">
          <a
            href="https://arkynox.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 transition hover:text-ink"
          >
            <Image
              src="/assets/logo/company-light-256.png"
              alt="Arkynox"
              width={40}
              height={40}
              className="pk-logo-light h-10 w-auto"
            />
            <Image
              src="/assets/logo/company-dark-256.png"
              alt="Arkynox"
              width={40}
              height={40}
              className="pk-logo-dark h-10 w-auto"
            />
            <span className="pk-hand text-xl">{t.builtBy}</span>
          </a>
          <p>{t.rights}</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="pk-btn pk-card flex items-center gap-2 rounded-full px-4 py-2 font-semibold text-ink"
          >
            {t.backToTop}
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
