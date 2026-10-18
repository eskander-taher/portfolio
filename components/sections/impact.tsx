"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { Appear, Heading } from "../ui/text";
import { trackGlow } from "../ui/cursor";
import type { Dict } from "@/lib/i18n";
import { playCount } from "@/lib/sound";

/** Counts up from zero the first time it is seen. */
function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!seen || reduce) return;
    playCount();
    const c = animate(0, to, { duration: 2.2, ease: [0.16, 1, 0.3, 1], onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [seen, to, reduce]);
  return <span ref={ref}>{v}</span>;
}

/** Results from production, each counting up with a bar that fills to its share. */
export function Impact({ t }: { t: Dict["impact"] }) {
  return (
    <section id="impact" className="relative py-28 sm:py-40">
      <div className="wrap">
        <Heading eyebrow={t.kicker} title={t.title} />
        <ul className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((m, i) => (
            <Appear as="li" key={m.label} delay={(i % 3) * 0.08}>
              <div
                onPointerMove={trackGlow}
                className="glow-edge panel group relative flex h-full flex-col overflow-hidden p-7 sm:p-9"
              >
                <span className="font-mono text-[11px] text-white/30">{String(i + 1).padStart(2, "0")}</span>
                <p dir="ltr" className="mt-8 text-[clamp(4rem,8vw,7rem)] leading-none font-extrabold tracking-[-0.05em] text-lime rtl:text-right">
                  {m.prefix}
                  <Count to={m.value} />
                  <span className="text-[0.55em] font-light text-white/80">{m.suffix}</span>
                </p>
                <p className="mt-4 text-xl font-semibold">{m.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/50">{m.context}</p>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -end-16 -top-16 size-48 rounded-full bg-lime/10 blur-3xl transition-opacity duration-700 group-hover:bg-lime/20"
                />
              </div>
            </Appear>
          ))}
        </ul>
      </div>
    </section>
  );
}
