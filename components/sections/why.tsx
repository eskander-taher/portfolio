"use client";

import { useEffect, useRef, useState } from "react";
import { Appear, Rise } from "../ui/text";
import type { Dict } from "@/lib/i18n";
import { playNote } from "@/lib/sound";

/** Seven promises, read one at a time: the one in the middle of the screen lights up. */
export function Why({ t }: { t: Dict["why"] }) {
  const list = useRef<HTMLOListElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const items = Array.from(list.current?.querySelectorAll<HTMLElement>("[data-i]") ?? []);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setLit(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Each promise lighting up plays the next note.
  useEffect(() => playNote(lit), [lit]);

  return (
    <section id="why" className="relative py-28 sm:py-40">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start lg:order-2">
          <Appear>
            <span className="eyebrow">{t.kicker}</span>
          </Appear>
          <h2 className="h-section mt-6">
            <Rise text={t.title} />
          </h2>
          <p dir="ltr" className="mt-10 font-mono text-[clamp(4rem,9vw,8rem)] leading-none font-extrabold tracking-tighter text-white/[0.06] rtl:text-right">
            <span className="text-lime">{String(lit + 1).padStart(2, "0")}</span>/{String(t.items.length).padStart(2, "0")}
          </p>
        </div>
        <ol ref={list} className="lg:order-1">
          {t.items.map((item, i) => (
            <li
              key={item}
              data-i={i}
              className={`border-b border-white/10 py-8 text-[clamp(1.4rem,2.6vw,2.2rem)] leading-snug font-medium tracking-tight transition-all duration-700 ease-expo sm:py-10 ${i === lit ? "text-white" : "text-white/25"}`}
            >
              <span className={`me-4 font-mono text-sm align-middle ${i === lit ? "text-lime" : "text-white/25"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              {item}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
