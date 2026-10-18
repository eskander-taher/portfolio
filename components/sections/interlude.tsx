"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { emphasis, plain, type Dict } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * A long pause: the world gathers into the initials while one line holds beneath them.
 * (The world reads this section's id and takes the "glyph" shape.)
 */
export function Interlude({ t }: { t: Dict["interlude"] }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const text = ref.current!.querySelector("[data-text]");
      gsap.fromTo(
        text,
        { autoAlpha: 0, y: 50, filter: "blur(12px)" },
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          scrollTrigger: { trigger: ref.current, start: "top 20%", end: "top -20%", scrub: 0.6 },
        },
      );
      gsap.to(text, {
        autoAlpha: 0,
        y: -50,
        immediateRender: false,
        scrollTrigger: { trigger: ref.current, start: "bottom 110%", end: "bottom 70%", scrub: 0.6 },
      });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} id="interlude" aria-label={plain(t.line)} className="relative h-[240svh]">
      <div className="sticky top-0 flex h-svh flex-col items-center justify-end overflow-hidden px-5 pb-[12svh] text-center">
        <div data-text className="invisible">
          <span className="eyebrow justify-center">{t.kicker}</span>
          <p className="mt-5 text-[clamp(2.2rem,6vw,5.5rem)] leading-[1] font-light tracking-[-0.03em]">
            {emphasis(t.line).map((w, i) => (
              <span key={i} className={w.em ? "font-extrabold lime-text" : undefined}>
                {i > 0 ? " " : null}
                {w.text}
              </span>
            ))}
          </p>
          <p className="mx-auto mt-5 max-w-xl text-white/55 sm:text-lg">{t.sub}</p>
        </div>
      </div>
    </section>
  );
}
