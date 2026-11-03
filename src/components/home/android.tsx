import Image from "next/image";
import type { HomeText } from "@/config/text/home.text";
import { Reveal } from "@/components/home/home-utils";

export default function AndroidSection({ text }: { text: HomeText }) {
  return (
    <section id="android" className="scroll-mt-24 px-5 pb-24 sm:pb-28">
      <Reveal className="mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-sun to-[#FFB84D] p-8 text-[#172033] md:grid-cols-2 md:p-14">
        <div>
          <p className="pk-hand text-3xl">{text.android.eyebrow}</p>
          <h2 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            {text.android.title}
          </h2>
          <p className="mt-4 max-w-md opacity-80">{text.android.body}</p>
          <a
            href="https://play.google.com/store/apps/details?id=com.arkynox.picdb&hl=en_US"
            target="_blank"
            rel="noopener noreferrer"
            className="pk-btn mt-7 inline-flex items-center gap-3 rounded-2xl bg-[#172033] px-6 py-3.5 font-semibold text-[#FFF8E1]"
          >
            <Image
              src="/assets/images/google_play.webp"
              alt=""
              width={24}
              height={24}
              className="h-6 w-6"
            />
            {text.android.cta}
          </a>
        </div>
        <div className="flex justify-center">
          <Image
            src="/assets/images/phone.webp"
            alt={text.android.alt}
            width={224}
            height={420}
            className="w-48 -rotate-3 object-contain drop-shadow-2xl transition duration-500 hover:rotate-0 sm:w-56"
          />
        </div>
      </Reveal>
    </section>
  );
}
