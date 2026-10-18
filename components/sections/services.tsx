"use client";

import { useState } from "react";
import { Appear, Heading } from "../ui/text";
import type { Dict } from "@/lib/i18n";

/**
 * The services as an index: one row each, numbered. The row under the pointer (or
 * tapped) opens to show what is inside, and a lime sweep fills its number.
 */
export function Services({ t }: { t: Dict["services"] }) {
  const [open, setOpen] = useState(0);
  return (
    <section id="services" className="relative py-28 sm:py-40">
      <div className="wrap">
        <Heading eyebrow={t.kicker} title={t.title} lead={t.lead} />
        <ol className="mt-20 border-t border-white/10">
          {t.items.map((s, i) => {
            const on = open === i;
            return (
              <Appear as="li" key={s.title} delay={i * 0.05}>
                <div
                  onPointerEnter={() => setOpen(i)}
                  className="group relative border-b border-white/10"
                >
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    aria-expanded={on}
                    className="grid w-full cursor-pointer grid-cols-[3.5rem_1fr_auto] items-center gap-4 py-7 text-start sm:grid-cols-[6rem_1fr_auto] sm:py-9"
                  >
                    <span
                      className={`font-mono text-sm tabular-nums transition-colors duration-500 ${on ? "text-lime" : "text-white/30"}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`text-[clamp(1.6rem,4.2vw,3.75rem)] leading-[1.05] tracking-tight transition-all duration-700 ease-expo ${on ? "translate-x-2 font-bold text-white rtl:-translate-x-2" : "font-light text-white/55"}`}
                    >
                      {s.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`grid size-11 place-items-center rounded-full border text-lg transition-all duration-700 ease-expo ${on ? "rotate-45 border-lime bg-lime text-ink-950" : "border-white/15 text-white/50"}`}
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-700 ease-expo ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden">
                      <div className="grid gap-8 pb-10 sm:grid-cols-[6rem_1fr_1fr] sm:gap-4 ltr:sm:pl-0">
                        <span className="hidden sm:block" />
                        <p className="max-w-xl text-lg leading-relaxed text-white/70">{s.summary}</p>
                        <div>
                          <ul className="space-y-2.5">
                            {s.points.map((p) => (
                              <li key={p} className="flex gap-3 text-white/80">
                                <span className="mt-2.5 h-px w-4 shrink-0 bg-lime" />
                                {p}
                              </li>
                            ))}
                          </ul>
                          <ul className="mt-6 flex flex-wrap gap-2">
                            {s.tags.map((tag) => (
                              <li key={tag} className="chip">
                                {tag}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-[-1px] h-px bg-lime transition-all duration-1000 ease-expo ltr:left-0 rtl:right-0 ${on ? "w-full" : "w-0"}`}
                  />
                </div>
              </Appear>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
