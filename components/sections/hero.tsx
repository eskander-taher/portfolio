"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { goTo } from "../ui/smooth";
import { Rise } from "../ui/text";
import type { Dict, Lang } from "@/lib/i18n";
import { playNote, playType } from "@/lib/sound";
import { site } from "@/lib/site";

const EASE = [0.2, 1, 0.3, 1] as const;
// Cursive scripts stay whole words: per-letter weights would break the joins.
const SPLITTABLE = /^[\p{Script=Latin}\p{Script=Cyrillic}]+$/u;

/** Typed roles: each one types out, holds, and deletes itself. */
function Roles({ roles }: { roles: string[] }) {
  const [text, setText] = useState("");
  useEffect(() => {
    let i = 0;
    let n = 0;
    let dir = 1;
    let id = 0;
    const step = () => {
      const word = roles[i];
      n += dir;
      setText(word.slice(0, n));
      if (dir > 0) playType();
      let wait = dir > 0 ? 55 : 28;
      if (n === word.length) {
        playNote(i);
        dir = -1;
        wait = 1700;
      } else if (n === 0) {
        dir = 1;
        i = (i + 1) % roles.length;
        wait = 300;
      }
      id = window.setTimeout(step, wait);
    };
    id = window.setTimeout(step, 600);
    return () => window.clearTimeout(id);
  }, [roles]);
  return (
    <span className="font-mono text-lime">
      <span className="text-white/35">&gt; </span>
      {text}
      <span className="animate-blink">▌</span>
    </span>
  );
}

/** The local time in Moscow, ticking. */
function Clock({ label }: { label: string }) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZone: site.timeZone,
    });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="font-mono text-xs text-white/50">
      <span dir="ltr" className="text-white tabular-nums">
        {now ?? "--:--:--"}
      </span>{" "}
      {label}
    </span>
  );
}

/**
 * The name, letter by letter. Letters near the pointer swell from light to heavy on
 * the variable font, so moving across the name makes it breathe.
 */
function Name({ first, last, ready }: { first: string; last: string; ready: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const letters = Array.from(el.querySelectorAll<HTMLElement>("[data-l]"));
    const w = letters.map(() => 0);
    let px = -9999;
    let py = -9999;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
    };
    const loop = () => {
      letters.forEach((l, i) => {
        const r = l.getBoundingClientRect();
        const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
        const target = Math.exp(-(d * d) / 26000);
        w[i] += (target - w[i]) * 0.12;
        l.style.fontVariationSettings = `"wght" ${Math.round(250 + w[i] * 550)}`;
        l.style.color = w[i] > 0.5 ? "var(--color-lime)" : "";
      });
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  const line = (word: string, offset: number, cls: string) => {
    const parts = SPLITTABLE.test(word) ? Array.from(word) : [word];
    return (
      <span className={`block overflow-hidden pb-[0.04em] ${cls}`}>
        {parts.map((ch, i) => (
          <motion.span
            key={i}
            data-l
            className="inline-block transition-colors duration-300 will-change-transform"
            initial={reduce ? false : { y: "105%" }}
            animate={ready || reduce ? { y: "0%" } : undefined}
            transition={{ duration: 1.1, delay: offset + i * 0.045, ease: EASE }}
          >
            {ch}
          </motion.span>
        ))}
      </span>
    );
  };

  return (
    <h1
      ref={ref}
      aria-label={`${first} ${last}`}
      className="text-[clamp(4rem,14.5vw,15rem)] leading-[0.86] font-[250] tracking-[-0.055em] uppercase select-none rtl:normal-case rtl:tracking-normal"
    >
      <span aria-hidden="true">
        {line(first, 0, "")}
        {line(last, 0.2, "ps-[0.6em] max-sm:ps-[0.3em]")}
      </span>
    </h1>
  );
}

export function Hero({ t, lang, ready }: { t: Dict; lang: Lang; ready: boolean }) {
  const h = t.hero;
  const rtl = lang === "ar";
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1, delay, ease: EASE },
  });

  return (
    <section id="top" className="relative flex min-h-svh flex-col justify-between pt-28 pb-10 sm:pt-32">
      <div className="wrap flex flex-wrap items-center justify-between gap-4">
        <motion.span {...fade(0.5)} className="eyebrow">
          {h.kicker}
        </motion.span>
        <motion.span {...fade(0.6)}>
          <Clock label={t.ui.localTime} />
        </motion.span>
      </div>

      <div className="wrap mt-10">
        <Name first={h.first} last={h.last} ready={ready} />
      </div>

      <div className="wrap mt-10 grid items-end gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <motion.p {...fade(0.7)} className="text-lg sm:text-xl">
            <Roles roles={h.roles} />
          </motion.p>
          <p className="mt-5 max-w-xl text-[clamp(1.9rem,3.6vw,3.25rem)] leading-[1.05] font-light tracking-tight">
            {ready ? <Rise text={h.title} now delay={0.75} /> : <span className="invisible">{h.title}</span>}
          </p>
        </div>
        <div className="max-w-lg lg:justify-self-end">
          <motion.p {...fade(0.9)} className="text-base leading-relaxed text-white/65 sm:text-lg">
            {h.lead}
          </motion.p>
          <motion.div {...fade(1)} className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={() => goTo("contact")} className="btn-lime">
              <span>{h.ctaPrimary}</span>
              <span aria-hidden="true" className={rtl ? "-scale-x-100" : ""}>
                ↗
              </span>
            </button>
            <button type="button" onClick={() => goTo("work")} className="btn-line">
              {h.ctaSecondary}
            </button>
          </motion.div>
          <motion.ul {...fade(1.1)} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-white/45">
            {h.facts.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="size-1 rounded-full bg-lime" />
                {f}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
