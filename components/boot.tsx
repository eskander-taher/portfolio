"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { world } from "./world/universe";

const MIN_MS = 1700;

/**
 * The launch screen: the initials fill with lime while a boot log runs, then the
 * screen lifts like a curtain and the world bursts into the first shape. Waits for the
 * fonts (never more than 4 s). A click skips it.
 */
export function Boot({ lines, onDone }: { lines: string[]; onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(0);
  const done = useRef(false);

  useEffect(() => {
    const start = performance.now();
    let fonts = false;
    void document.fonts.ready.then(() => (fonts = true));
    let p = 0;
    let raf = 0;

    const leave = () => {
      if (done.current) return;
      done.current = true;
      cancelAnimationFrame(raf);
      world.burst = 1.2;
      gsap.to(ref.current, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 1.1,
        ease: "expo.inOut",
        onComplete: onDone,
      });
    };

    const tick = (now: number) => {
      const t = Math.min((now - start) / MIN_MS, 1);
      const cap = fonts || now - start > 4000 ? 1 : 0.9;
      p += (Math.min(t, cap) - p) * 0.12;
      if (t >= 1 && cap === 1 && p > 0.995) p = 1;
      if (fill.current) fill.current.style.clipPath = `inset(${(1 - p) * 100}% 0 0 0)`;
      if (num.current) num.current.textContent = String(Math.round(p * 100)).padStart(3, "0");
      setShown(Math.min(lines.length, Math.floor(p * lines.length + 0.15)));
      if (p === 1) {
        window.setTimeout(leave, 250);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const skip = () => leave();
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, [lines.length, onDone]);

  return (
    <div
      ref={ref}
      role="status"
      aria-label={lines[lines.length - 1]}
      className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-ink-950 [clip-path:inset(0%_0%_0%_0%)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 size-[80vmin] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(200_255_61/0.14),transparent)]"
      />
      <div dir="ltr" className="relative text-[clamp(7rem,26vmin,15rem)] leading-none font-extrabold tracking-[-0.06em]">
        <span className="text-white/[0.07]">ET</span>
        <span ref={fill} aria-hidden="true" className="absolute inset-0 text-lime [clip-path:inset(100%_0_0_0)]">
          ET
        </span>
      </div>
      <div dir="ltr" className="relative mt-8 w-[min(22rem,80vw)] font-mono text-xs text-white/50">
        <div className="mb-4 flex items-baseline justify-between border-b border-white/10 pb-3">
          <span className="text-white/35">eskander-taher.dev</span>
          <span>
            <span ref={num} className="text-lime tabular-nums">
              000
            </span>
            %
          </span>
        </div>
        <ul className="space-y-1.5">
          {lines.map((l, i) => (
            <li
              key={l}
              className={`flex gap-3 transition-all duration-500 ${i < shown ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"}`}
            >
              <span className="text-lime">{i === lines.length - 1 ? "▲" : "✓"}</span>
              <span className={i === lines.length - 1 ? "text-white" : ""}>{l}</span>
              {i === shown - 1 && <span className="animate-blink text-lime">_</span>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
