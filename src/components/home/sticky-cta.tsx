"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { HomeText } from "@/config/text/home.text";
import { cn } from "@/lib/utils";

export default function StickyCta({ text }: { text: HomeText }) {
  const [show, setShow] = useState(false);
  const startRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    startRef.current = document.getElementById("start");
    const onScroll = () => {
      const start = startRef.current;
      if (!start) return;
      const rect = start.getBoundingClientRect();
      setShow(window.scrollY > 700 && rect.top > window.innerHeight * 0.6);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "pk-sticky-bar fixed bottom-4 left-4 right-24 z-40 sm:right-auto",
        show && "show"
      )}
    >
      <Link
        href="/upload"
        className="pk-btn pk-cta flex items-center gap-3 rounded-full py-2.5 pl-5 pr-3 shadow-2xl"
      >
        <span className="text-sm">
          <b>{text.sticky.text}</b> · <span>{text.sticky.cta}</span>
        </span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-[#172033] text-[#FFF8E1]">
          <ArrowRight className="h-4 w-4" />
        </span>
      </Link>
    </div>
  );
}
