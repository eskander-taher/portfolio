"use client";

import { Appear, Heading } from "../ui/text";
import { trackGlow } from "../ui/cursor";
import type { Dict } from "@/lib/i18n";

/** Five steps from the first call to growth, as a row of cards on a rail. */
export function Process({ t }: { t: Dict["process"] }) {
  return (
    <section id="process" className="relative py-28 sm:py-40">
      <div className="wrap">
        <Heading eyebrow={t.kicker} title={t.title} lead={t.lead} />
        <ol className="relative mt-16 grid gap-3 md:grid-cols-5">
          {t.steps.map((s, i) => (
            <Appear as="li" key={s.title} delay={i * 0.08}>
              <div
                onPointerMove={trackGlow}
                className="glow-edge panel group relative flex h-full min-h-72 flex-col p-6 transition-transform duration-700 ease-expo hover:-translate-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-full border border-lime/40 font-mono text-xs text-lime transition-colors duration-500 group-hover:bg-lime group-hover:text-ink-950">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[10px] text-white/35">{s.time}</span>
                </div>
                <h3 className="mt-auto pt-12 text-3xl font-bold tracking-tight">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{s.text}</p>
                {i < t.steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-11 -end-3 z-10 hidden size-6 place-items-center rounded-full bg-ink-900 text-lime md:grid rtl:-scale-x-100"
                  >
                    →
                  </span>
                )}
              </div>
            </Appear>
          ))}
        </ol>
      </div>
    </section>
  );
}
