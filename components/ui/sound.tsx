"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  scene,
  hasSoundChoice,
  initSound,
  isSoundOn,
  playClick,
  playHover,
  playStrike,
  subscribeSound,
  toggleSound,
  trackPointer,
} from "@/lib/sound";

const HOT = "a, button, [role='button'], summary, input, textarea";

export const useSoundOn = () => useSyncExternalStore(subscribeSound, isSoundOn, () => false);

/**
 * Lets the pointer play the page: moving it feeds the sparkles, entering anything
 * clickable plays a blip and clicking plucks a note, both pitched by where it is.
 */
export function SoundFx() {
  useEffect(() => {
    initSound();
    let last: Element | null = null;
    const x01 = (e: PointerEvent | MouseEvent) => e.clientX / window.innerWidth;
    const onMove = (e: PointerEvent) => trackPointer(e.clientX, e.clientY);
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const hot = (e.target as Element | null)?.closest(HOT) ?? null;
      if (hot && hot !== last) playHover(x01(e));
      last = hot;
    };
    const onClick = (e: MouseEvent) => {
      const hot = (e.target as Element | null)?.closest(HOT);
      // Elements with their own sound (data-sound) don't also tap.
      if (hot && !hot.closest("[data-sound]")) playClick(x01(e), hot.matches(".btn-lime"));
      // A click on the shape of dots strikes its instrument.
      else if (!hot && scene.touch > 0.15) playStrike();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("click", onClick);
    };
  }, []);
  return null;
}

/**
 * The sound switch: four bars that dance while the score plays and lie flat when it
 * doesn't. First-time visitors get a short hint beside it once the page is ready.
 */
export function SoundToggle({ label, hint, ready }: { label: string; hint: string; ready: boolean }) {
  const playing = useSoundOn();
  const [tip, setTip] = useState(false);

  useEffect(() => {
    if (!ready || hasSoundChoice()) return;
    const show = window.setTimeout(() => setTip(true), 1200);
    const hide = window.setTimeout(() => setTip(false), 7200);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, [ready]);

  return (
    <div className="relative">
      <button
        type="button"
        data-sound
        data-sound-toggle
        onClick={() => {
          setTip(false);
          toggleSound();
        }}
        aria-pressed={playing}
        aria-label={label}
        title={label}
        className={`grid size-11 cursor-pointer place-items-center rounded-full border bg-ink-950/60 backdrop-blur-xl transition-colors ${playing ? "border-lime/60" : "border-white/10 hover:border-lime/50"}`}
      >
        <span aria-hidden="true" className="flex h-4 items-end gap-[3px]">
          {[0.9, 0.55, 1, 0.7].map((h, i) => (
            <span
              key={i}
              className={`w-[3px] origin-bottom rounded-full transition-colors ${playing ? "bg-lime" : "bg-white/50"}`}
              style={{
                height: `${h * (playing ? 100 : 40)}%`,
                animation: playing ? `eq ${0.55 + i * 0.13}s ease-in-out ${i * -0.2}s infinite alternate` : "none",
              }}
            />
          ))}
        </span>
      </button>
      <AnimatePresence>
        {tip && (
          <motion.button
            type="button"
            data-sound
            onClick={() => {
              setTip(false);
              toggleSound();
            }}
            initial={{ opacity: 0, y: -6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute end-0 top-14 cursor-pointer rounded-full bg-lime px-4 py-2 text-xs font-semibold whitespace-nowrap text-ink-950 shadow-[0_10px_40px_-10px_var(--color-lime)]"
          >
            ♪ {hint}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
