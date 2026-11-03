import type { HomeText } from "@/config/text/home.text";
import { Reveal } from "@/components/home/home-utils";

export default function Faq({ text }: { text: HomeText }) {
  return (
    <section className="mx-auto max-w-3xl px-5 pb-24 sm:pb-28">
      <Reveal>
        <h2 className="text-center font-display text-4xl font-extrabold text-ink sm:text-5xl">
          {text.faq.title}
        </h2>
      </Reveal>
      <div className="mt-10 divide-y divide-ink/10 border-y border-ink/15">
        {text.faq.items.map((item, index) => (
          <Reveal key={item.question} delay={index * 40}>
            <details className="py-5">
              <summary className="flex justify-between gap-4 font-display text-lg font-bold text-ink sm:text-xl">
                {item.question}
                <span className="pk-plus text-2xl leading-none text-sky">+</span>
              </summary>
              <p className="mt-2 text-mut">{item.answer}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
