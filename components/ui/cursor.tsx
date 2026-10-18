"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const HOT = "a, button, [role='button'], input, textarea, label, summary";
const MAGNET = ".btn-lime, .btn-line, [data-magnet]";

/**
 * Fine pointers: a lime dot that follows exactly and a ring that trails it. Over
 * anything marked data-cursor="Label" the ring opens into a lens with that label; over
 * buttons it swells, and buttons lean toward it.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ok = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!ok.matches || !dot.current || !ring.current) return;
    document.documentElement.classList.add("has-cursor");
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.06, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.06, ease: "power3" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.4, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.4, ease: "power3" });
    let magnet: HTMLElement | null = null;
    let mode = "";
    let lensText = "";

    const onMove = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.3, overwrite: "auto" });
      const t = e.target as Element | null;
      const lens = t?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
      const next = lens ? "lens" : t?.closest(HOT) ? "hot" : "";
      if (next !== mode || lens !== lensText) {
        mode = next;
        lensText = lens;
        if (label.current) label.current.textContent = lens;
        const size = next === "lens" ? 96 : next === "hot" ? 60 : 36;
        gsap.to(ring.current, {
          width: size,
          height: size,
          backgroundColor:
            next === "lens"
              ? "rgb(200 255 61 / 1)"
              : next === "hot"
                ? "rgb(200 255 61 / 0.1)"
                : "rgb(200 255 61 / 0)",
          borderColor: next ? "rgb(200 255 61 / 0.9)" : "rgb(255 255 255 / 0.45)",
          duration: 0.45,
          ease: "expo.out",
        });
        gsap.to(dot.current, { scale: next === "lens" ? 0 : 1, duration: 0.3 });
      }
      const m = t?.closest<HTMLElement>(MAGNET) ?? null;
      if (magnet && magnet !== m)
        gsap.to(magnet, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.35)" });
      magnet = m;
      if (m) {
        const r = m.getBoundingClientRect();
        gsap.to(m, {
          x: (e.clientX - r.left - r.width / 2) * 0.28,
          y: (e.clientY - r.top - r.height / 2) * 0.38,
          duration: 0.4,
          ease: "power3.out",
        });
      }
    };
    const onLeave = () => gsap.to([dot.current, ring.current], { autoAlpha: 0, duration: 0.3 });
    const onDown = () => gsap.to(ring.current, { scale: 0.82, duration: 0.15 });
    const onUp = () => gsap.to(ring.current, { scale: 1, duration: 0.5, ease: "back.out(2.5)" });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        aria-hidden="true"
        className="pointer-events-none invisible fixed top-0 left-0 z-[200] grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/45 opacity-0"
      >
        <span
          ref={label}
          className="font-mono text-[11px] font-bold tracking-wider text-ink-950 uppercase"
        />
      </div>
      <div
        ref={dot}
        aria-hidden="true"
        className="pointer-events-none invisible fixed top-0 left-0 z-[201] size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime opacity-0"
      />
    </>
  );
}

/** Sets --mx/--my on the element so .glow-edge lights the edge under the pointer. */
export function trackGlow(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}
