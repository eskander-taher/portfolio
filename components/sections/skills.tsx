"use client";

import { motion, useReducedMotion } from "motion/react";
import { Appear, Heading } from "../ui/text";
import { trackGlow } from "../ui/cursor";
import { skillGroups } from "@/lib/skills";
import { playArp } from "@/lib/sound";
import type { Dict } from "@/lib/i18n";

/** Four segments, lit up to the level, filling one after another when first seen. */
function Level({ level, label }: { level: number; label: string }) {
  const reduce = useReducedMotion();
  return (
    <span className="flex shrink-0 items-center gap-1" role="img" aria-label={label} title={label}>
      {[1, 2, 3, 4].map((n) => (
        <motion.span
          key={n}
          className={`h-1.5 w-5 origin-left rounded-full rtl:origin-right ${n <= level ? "bg-lime shadow-[0_0_8px_var(--color-lime)]" : "bg-white/10"}`}
          initial={reduce || n > level ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 + n * 0.12, ease: [0.2, 1, 0.3, 1] }}
        />
      ))}
    </span>
  );
}

/** Every skill by area, with how deep it goes, then the certificates. */
export function Skills({ t }: { t: Dict["skills"] }) {
  return (
    <section id="skills" className="relative py-28 sm:py-40">
      <div className="wrap">
        <Heading eyebrow={t.kicker} title={t.title} lead={t.lead} />

        <Appear delay={0.1}>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 font-mono text-[11px] text-white/45">
            {t.levels.map((name, i) => (
              <li key={name} className="flex items-center gap-3">
                <Level level={i + 1} label={name} />
                {name}
              </li>
            ))}
          </ul>
        </Appear>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Appear as="li" key={g.id} delay={(i % 3) * 0.08}>
              <motion.div
                onPointerMove={trackGlow}
                onViewportEnter={() => playArp((i % 3) * 0.12)}
                viewport={{ once: true }}
                className="glow-edge panel h-full p-7 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">{t.groups[g.id]}</h3>
                  <span className="font-mono text-[11px] text-white/30">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <ul className="mt-6 space-y-3.5">
                  {g.items.map(([name, level]) => (
                    <li key={name} className="flex items-center justify-between gap-4 text-sm text-white/75">
                      <span>{t.names[name] ?? name}</span>
                      <Level level={level} label={t.levels[level - 1]} />
                    </li>
                  ))}
                </ul>
              </motion.div>
            </Appear>
          ))}
        </ul>

        <Appear delay={0.1}>
          <div className="mt-16 flex flex-col gap-5 border-t border-white/10 pt-10 lg:flex-row lg:items-center lg:gap-10">
            <p className="eyebrow shrink-0">{t.certsTitle}</p>
            <ul className="flex flex-wrap gap-2">
              {t.certs.map((c) => (
                <li key={c} className="rounded-full border border-white/10 bg-ink-850/70 px-4 py-2 text-sm text-white/75">
                  <span className="me-2 text-lime">✓</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Appear>
      </div>
    </section>
  );
}
