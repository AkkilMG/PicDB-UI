import Link from "next/link";
import {
  Bell,
  ImageUp,
  LayoutGrid,
  Star,
  Trash2,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { HomeText } from "@/config/text/home.text";
import { Reveal } from "@/components/home/home-utils";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  "image-up": ImageUp,
  "layout-grid": LayoutGrid,
  star: Star,
  users: Users,
  "trash-2": Trash2,
  bell: Bell,
};

export default function Features({ text }: { text: HomeText }) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-24 sm:pb-28">
      <Reveal>
        <h2 className="text-center font-display text-4xl font-extrabold text-ink sm:text-5xl">
          {text.features.title[0]}
          <span className="pk-gt">{text.features.title[1]}</span>
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {text.features.items.map((item, index) => {
          const Icon = ICONS[item.icon] ?? Star;
          return (
            <Reveal key={item.title} delay={index * 60}>
              <Link
                href={item.href}
                className="pk-btn pk-card block rounded-3xl p-7 text-ink"
              >
                <span
                  className={cn(
                    "mb-4 grid h-12 w-12 place-items-center rounded-2xl",
                    index % 2 ? "bg-sky2 text-sky" : "bg-sun2 text-amber-600"
                  )}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="font-display text-xl font-extrabold">{item.title}</h3>
                <p className="mt-1.5 text-sm text-mut">{item.description}</p>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
