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
            <svg className="kOqhQd" aria-hidden="true" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" width="24" height="24"><path fill="none" d="M0,0h40v40H0V0z"></path><g><path d="M19.7,19.2L4.3,35.3c0,0,0,0,0,0c0.5,1.7,2.1,3,4,3c0.8,0,1.5-0.2,2.1-0.6l0,0l17.4-9.9L19.7,19.2z" fill="#EA4335"></path><path d="M35.3,16.4L35.3,16.4l-7.5-4.3l-8.4,7.4l8.5,8.3l7.5-4.2c1.3-0.7,2.2-2.1,2.2-3.6C37.5,18.5,36.6,17.1,35.3,16.4z" fill="#FBBC04"></path><path d="M4.3,4.7C4.2,5,4.2,5.4,4.2,5.8v28.5c0,0.4,0,0.7,0.1,1.1l16-15.7L4.3,4.7z" fill="#4285F4"></path><path d="M19.8,20l8-7.9L10.5,2.3C9.9,1.9,9.1,1.7,8.3,1.7c-1.9,0-3.6,1.3-4,3c0,0,0,0,0,0L19.8,20z" fill="#34A853"></path></g></svg>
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
