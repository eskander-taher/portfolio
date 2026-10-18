"use client";

import { Appear, Heading } from "../ui/text";
import { trackGlow } from "../ui/cursor";
import type { Dict } from "@/lib/i18n";

/** What I give back: open-source tools, then what I write, then where I speak. */
export function Writing({ t }: { t: Dict["writing"] }) {
  return (
    <section id="writing" className="relative py-28 sm:py-40">
      <div className="wrap">
        <Heading eyebrow={t.kicker} title={t.title} lead={t.lead} />

        <p className="mt-16 font-mono text-[10px] tracking-[0.2em] text-white/35 uppercase">{t.openTitle}</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {t.open.map((o, i) => (
            <Appear as="li" key={o.name} delay={(i % 4) * 0.06}>
              <div onPointerMove={trackGlow} className="glow-edge panel flex h-full flex-col p-6">
                <p dir="ltr" className="font-mono text-lg font-semibold text-white rtl:text-right">
                  <span className="text-lime">/</span>
                  {o.name}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{o.text}</p>
                <p dir="ltr" className="mt-auto pt-6 font-mono text-[11px] text-lime/80 rtl:text-right">
                  {o.meta}
                </p>
              </div>
            </Appear>
          ))}
        </ul>

        <div className="mt-16 grid gap-14 lg:grid-cols-2 lg:gap-20">
          {[
            { title: t.postsTitle, rows: t.posts.map((p) => ({ title: p.title, sub: p.where, year: p.year })) },
            { title: t.talksTitle, rows: t.talks.map((p) => ({ title: p.title, sub: p.event, year: p.year })) },
          ].map((col) => (
            <div key={col.title}>
              <p className="font-mono text-[10px] tracking-[0.2em] text-white/35 uppercase">{col.title}</p>
              <ul className="mt-5 border-t border-white/10">
                {col.rows.map((r, i) => (
                  <Appear as="li" key={r.title} delay={i * 0.04}>
                    <div className="group flex items-baseline justify-between gap-6 border-b border-white/10 py-5">
                      <div>
                        <p className="text-lg leading-snug font-medium transition-colors group-hover:text-lime">{r.title}</p>
                        <p className="mt-1 text-sm text-white/45">{r.sub}</p>
                      </div>
                      <span dir="ltr" className="shrink-0 font-mono text-xs text-white/35">
                        {r.year}
                      </span>
                    </div>
                  </Appear>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
