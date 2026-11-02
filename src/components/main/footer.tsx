"use client";
import { enFooter, esFooter, hiFooter, ruFooter } from "@/config/text/footer.text";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/contexts/language-context";
import CompanyLogo from "@/components/icons/company-logo";

const langTextMap = { en: enFooter, es: esFooter, ru: ruFooter, hi: hiFooter } as const;

const Footer = () => {
  const { lang } = useLanguage();
  const data = langTextMap[lang] ?? enFooter;
  return (
    <footer className="bg-ink text-white py-12">
      <div className="container mx-auto px-4">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between mb-10 gap-8 lg:gap-0">
          {/* Footer Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-bold mb-3 text-white">{data.services.title}</h4>
              <ul>
                {data.services.available.map((service: any, index: number) => (
                  <li key={index} className="mb-1 text-white/70 text-sm">
                    <Link href={service.link}>{service.title} </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3 text-white">{data.insights.title}</h4>
              <ul>
                {data.insights.available.map((insight: any, index: number) => (
                  <li key={index} className="mb-1 text-white/70 text-sm">
                    <Link href={insight.link}>{insight.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3 text-white">{data.resources.title}</h4>
              <ul>
                {data.resources.available.map((resource: any, index: number) => (
                  <li key={index} className="mb-1 text-white/70 text-sm">
                    <Link href={resource.link}>{resource.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3 text-white">{data.legals.title}</h4>
              <ul>
                {data.legals.available.map((legal: any, index: number) => (
                  <li key={index} className="mb-1 text-white/70 text-sm">
                    <Link href={legal.link}>{legal.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tweet Box */}
          <div className="bg-white/10 rounded-xl p-4 shadow-lg max-w-full lg:w-[300px]">
            <div className="flex space-x-3 mb-2">
              <div className="h-8 w-8 rounded-xl overflow-hidden bg-white my-2 relative flex items-center justify-center">
                <CompanyLogo tone="light" alt="Arkynox" />
              </div>
              <div>
                <p className="font-medium">Arkynox</p>
                <p className="text-white/60 text-xs">@Arkynox</p>
              </div>
            </div>
            <p className="text-white/70 text-sm">
              We're excited to announce a new update that increases upload limits and improves the user experience of PikDB!
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-white/60 flex items-center">
            <Image
              src="/assets/logo/pikdb-glyph-64.png"
              width={20}
              height={20}
              sizes="20px"
              alt="PikDB logo"
              className="shrink-0"
            />
            <span className="ml-2 text-sm">PikDB, A product of Arkynox - 2024-26.</span>
          </div>

          <div className="flex space-x-4">
            <a href='https://www.linkedin.com/company/Arkynox/' target='_blank' rel="noopener noreferrer" className="h-8 w-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center">
              <Image draggable={false} src="/assets/icons/linkedin.webp" width={24} height={24} alt="LinkedIn" />
            </a>
            <a href='https://github.com/Arkynox' target='_blank' rel="noopener noreferrer" className="h-8 w-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center">
              <Image draggable={false} src="/assets/icons/github.webp" width={24} height={24} alt="GitHub" />
            </a>
            <a href='https://www.instagram.com/heimancreation/' target='_blank' rel="noopener noreferrer" className="h-8 w-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center">
              <Image draggable={false} src="/assets/icons/instagram.webp" width={24} height={24} alt="Instagram" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
