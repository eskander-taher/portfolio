"use client";

import { Appear, Heading } from "../ui/text";
import { trackGlow } from "../ui/cursor";
import { ventures } from "@/lib/ventures";
import type { Dict } from "@/lib/i18n";

/**
 * The companies and products I founded. The first one is the flagship and takes the
 * full width; each shows its numbers, what it is and what I do there.
 */
export function Ventures({ t }: { t: Dict["ventures"] }) {
  return (
    <section id="ventures" className="relative py-28 sm:py-40">
      <div className="wrap">
        <Heading eyebrow={t.kicker} title={t.title} lead={t.lead} />
        <ul className="mt-16 grid gap-3 lg:grid-cols-3">
          {ventures.map((v, i) => {
            const copy = t.items[v.id];
            const lead = i === 0;
            return (
              <Appear as="li" key={v.id} delay={(i % 3) * 0.08} className={lead ? "lg:col-span-3" : undefined}>
                <article
                  onPointerMove={trackGlow}
                  className={`glow-edge panel group relative flex h-full flex-col overflow-hidden p-7 sm:p-9 ${lead ? "lg:grid lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:p-12" : ""}`}
                >
                  <div className="flex flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-white/40">
                      <span>
                        {t.since} <span dir="ltr">{v.since}</span>
                      </span>
                      <span className="flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1 text-lime">
                        <span className="size-1.5 animate-pulse rounded-full bg-lime" />
                        {copy.status}
                      </span>
                    </div>
                    <p className="mt-8 text-sm text-lime">{copy.kind}</p>
                    <h3 className={`mt-2 font-bold tracking-tight ${lead ? "text-5xl sm:text-7xl" : "text-4xl"}`}>{v.name}</h3>
                    <p className="mt-2 text-white/45">{copy.role}</p>
                    <p className={`mt-5 leading-relaxed text-white/70 ${lead ? "text-lg" : ""}`}>{copy.summary}</p>
                    {lead && (
                      <a
                        href={v.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-lime mt-8 self-start"
                      >
                        <span>{t.visit}</span>
                        <span aria-hidden="true" className="rtl:-scale-x-100">↗</span>
                      </a>
                    )}
                  </div>

                  <div className={`flex flex-col ${lead ? "mt-10 lg:mt-0" : "mt-8"}`}>
                    <dl className="grid grid-cols-3 gap-3 border-y border-white/10 py-6">
                      {v.stats.map((s, n) => (
                        <div key={s}>
                          <dt className="sr-only">{copy.stats[n]}</dt>
                          <dd dir="ltr" className={`font-extrabold tracking-[-0.04em] text-lime rtl:text-right ${lead ? "text-[clamp(2.2rem,4.5vw,4rem)]" : "text-3xl"} leading-none`}>
                            {s}
                          </dd>
                          <p aria-hidden="true" className="mt-2 text-xs leading-snug text-white/50">
                            {copy.stats[n]}
                          </p>
                        </div>
                      ))}
                    </dl>
                    <ul className="mt-6 space-y-2.5">
                      {copy.points.map((p) => (
                        <li key={p} className="flex gap-3 text-sm leading-relaxed text-white/75">
                          <span className="mt-2.5 h-px w-3 shrink-0 bg-lime/70" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    {!lead && (
                      <a
                        href={v.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto inline-flex items-center gap-2 pt-8 text-sm text-white/60 transition-colors hover:text-lime"
                      >
                        <span dir="ltr">{v.url.replace(/^https?:\/\/(www\.)?/, "")}</span>
                        <span aria-hidden="true" className="rtl:-scale-x-100">↗</span>
                      </a>
                    )}
                  </div>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -end-20 -top-20 size-56 rounded-full bg-lime/10 blur-3xl transition-opacity duration-700 group-hover:bg-lime/20"
                  />
                </article>
              </Appear>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
