import type { HomeText } from "@/config/text/home.text";

export default function Ribbon({ items }: { items: HomeText["ribbon"] }) {
  const loop = [...items, "✦", ...items, "✦"];
  return (
    <section className="pk-marquee-wrap overflow-hidden bg-[#172033] py-4 text-[#FFF8E1]">
      <div className="pk-marquee flex items-center gap-10 whitespace-nowrap font-display text-lg font-semibold">
        {loop.map((item, index) => (
          <span key={`${item}-${index}`} aria-hidden={index >= items.length}>
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
