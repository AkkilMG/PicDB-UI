import Image from "next/image";
import Link from "next/link";
import { ImageUp, LayoutDashboard } from "lucide-react";
import type { HomeText } from "@/config/text/home.text";
import { Reveal } from "@/components/home/home-utils";

export default function FinalCta({ text }: { text: HomeText }) {
  return (
    <section id="start" className="scroll-mt-24 px-5 pb-14">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-[#172033] p-10 text-center text-[#FFF8E1] md:p-16">
        <div className="absolute -left-16 -top-24 h-72 w-72 rounded-full bg-sun/30 blur-3xl" />
        <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-sky/30 blur-3xl" />
        <div className="relative">
          <Image
            src="/assets/logo/pikdb-glyph-128.png"
            alt=""
            width={96}
            height={96}
            className="pk-bob mx-auto h-24 w-24 object-contain"
          />
          <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-6xl">
            {text.final.title[0]}
            <span className="text-sun">{text.final.title[1]}</span>
          </h2>
          <p className="mt-3 opacity-70">{text.final.subtitle}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/upload"
              className="pk-btn pk-cta pk-pulse flex items-center gap-2 rounded-full px-9 py-4 text-lg"
            >
              <ImageUp className="h-5 w-5" />
              <span>{text.final.upload}</span>
            </Link>
            <Link
              href="/dashboard"
              className="pk-btn flex items-center gap-2 rounded-full border border-[#FFF8E1]/40 px-9 py-4 text-lg text-[#FFF8E1]"
            >
              <LayoutDashboard className="h-5 w-5" />
              {text.final.dashboard}
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
