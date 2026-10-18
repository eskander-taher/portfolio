"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Appear, Heading } from "../ui/text";
import type { Dict } from "@/lib/i18n";
import { playNote } from "@/lib/sound";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Jobs on a line that fills as you read down it; education and languages after. */
export function Experience({ t }: { t: Dict["experience"] }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.fromTo(
        "[data-fill]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: "[data-track]", start: "top 65%", end: "bottom 60%", scrub: 0.4 },
        },
      );
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="experience" className="relative py-28 sm:py-40">
      <div className="wrap grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Heading eyebrow={t.kicker} title={t.title} />
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-1">
            <Appear>
              <p className="font-mono text-[10px] tracking-[0.2em] text-white/35 uppercase">{t.educationTitle}</p>
              <ul className="mt-4 space-y-5">
                {t.education.map((e) => (
                  <li key={e.school}>
                    <p dir="ltr" className="font-mono text-[11px] text-lime rtl:text-right">
                      {e.period}
                    </p>
                    <p className="mt-1 font-semibold">{e.degree}</p>
                    <p className="text-sm text-white/55">{e.school}</p>
                    <p className="text-sm text-white/40">{e.note}</p>
                  </li>
                ))}
              </ul>
            </Appear>
            <Appear delay={0.1}>
              <p className="font-mono text-[10px] tracking-[0.2em] text-white/35 uppercase">{t.languagesTitle}</p>
              <ul className="mt-4 space-y-2 text-white/75">
                {t.languages.map((l) => (
                  <li key={l} className="flex items-center gap-3">
                    <span className="size-1.5 rounded-full bg-lime" />
                    {l}
                  </li>
                ))}
              </ul>
            </Appear>
            <Appear delay={0.2}>
              <p className="font-mono text-[10px] tracking-[0.2em] text-white/35 uppercase">{t.extrasTitle}</p>
              <ul className="mt-4 space-y-2 text-white/75">
                {t.extras.map((x) => (
                  <li key={x} className="flex gap-3">
                    <span className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-lime" />
                    {x}
                  </li>
                ))}
              </ul>
            </Appear>
          </div>
        </div>

        <ol data-track className="relative">
          <span aria-hidden="true" className="absolute start-[7px] top-2 bottom-2 w-px bg-white/10" />
          <span
            aria-hidden="true"
            data-fill
            className="absolute start-[7px] top-2 bottom-2 w-px origin-top bg-lime shadow-[0_0_12px_var(--color-lime)]"
          />
          {t.jobs.map((j, i) => (
            <Appear as="li" key={j.company} className="relative ps-12 pb-16 last:pb-0" onEnter={() => playNote(i)}>
              <span
                aria-hidden="true"
                className={`absolute start-0 top-1.5 grid size-[15px] place-items-center rounded-full border ${i === 0 ? "border-lime bg-lime" : "border-white/30 bg-ink-900"}`}
              >
                {i === 0 && <span className="absolute size-full animate-ping rounded-full bg-lime/60" />}
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <span dir="ltr" className="font-mono text-xs text-lime">
                  {j.period}
                </span>
                {i === 0 && <span className="rounded-full bg-lime px-2 py-0.5 text-[10px] font-bold text-ink-950 uppercase">{t.now}</span>}
              </div>
              <h3 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{j.company}</h3>
              <p className="mt-1 text-white/50">{j.role}</p>
              <ul className="mt-6 space-y-3">
                {j.points.map((pt) => (
                  <li key={pt} className="flex gap-3 leading-relaxed text-white/75">
                    <span className="mt-3 h-px w-3 shrink-0 bg-lime/70" />
                    {pt}
                  </li>
                ))}
              </ul>
            </Appear>
          ))}
        </ol>
      </div>
    </section>
  );
}
