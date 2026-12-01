"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { goTo, lockScroll } from "./ui/smooth";
import { SoundToggle } from "./ui/sound";
import { playClose, playOpen } from "@/lib/sound";
import { langName, langPath, langShort, languages, type Dict, type Lang } from "@/lib/i18n";
import { site, telegramLink } from "@/lib/site";

const EASE = [0.16, 1, 0.3, 1] as const;
/** A section of the home page, or (with href) a page of its own. */
export type NavItem = { id: string; label: string; href?: string };

/** The other languages, as real links so crawlers follow them. */
function LangSwitch({ lang, label }: { lang: Lang; label: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("pointerdown", close);
    return () => window.removeEventListener("pointerdown", close);
  }, [open]);
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={label}
        className="grid h-11 min-w-11 cursor-pointer place-items-center rounded-full border border-white/10 bg-ink-950/60 px-3 font-mono text-xs text-white/80 backdrop-blur-xl transition-colors hover:border-lime/50 hover:text-lime"
      >
        {langShort[lang]}
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="absolute end-0 top-13 w-40 overflow-hidden rounded-2xl border border-white/10 bg-ink-900/95 p-1.5 backdrop-blur-xl"
          >
            {languages.map((l) => (
              <li key={l}>
                <a
                  href={langPath[l]}
                  hrefLang={l}
                  lang={l}
                  aria-current={l === lang ? "true" : undefined}
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-white/5 ${l === lang ? "text-lime" : "text-white/75"}`}
                >
                  {langName[l]}
                  <span className="font-mono text-[10px] text-white/30">{langShort[l]}</span>
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * A floating bar: the initials, the sections (the current one marked), the language,
 * the quick menu and the hire button. Slips away while you scroll down, back on the way
 * up. On phones the sections open in a full-screen menu.
 */
export function Header({
  t,
  lang,
  items,
  active,
  ready,
  onPalette,
}: {
  t: Dict;
  lang: Lang;
  items: NavItem[];
  active: string;
  /** The boot screen is gone: the sound hint may show. */
  ready: boolean;
  onPalette: () => void;
}) {
  const [top, setTop] = useState(true);
  const [away, setAway] = useState(false);
  const [open, setOpen] = useState(false);
  const last = useRef(0);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });
  const rtl = lang === "ar";

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setTop(y < 60);
      setAway(y > last.current + 2 && y > 400);
      if (y < last.current - 2) setAway(false);
      last.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const wasOpen = useRef(false);
  useEffect(() => {
    lockScroll(open);
    if (open) playOpen();
    else if (wasOpen.current) playClose();
    wasOpen.current = open;
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    requestAnimationFrame(() => goTo(id));
  };
  const hidden = away && !open;

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-lime shadow-[0_0_12px_var(--color-lime)] rtl:origin-right"
      />
      <motion.header
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink-900 to-transparent transition-opacity duration-500 ${top ? "opacity-0" : "opacity-100"}`}
        />
        <div className="wrap relative flex h-20 items-center justify-between gap-4 sm:h-24">
          <button
            type="button"
            onClick={() => go("top")}
            aria-label={`${site.name} — ${t.nav.home}`}
            className="group flex cursor-pointer items-center gap-3"
          >
            <span
              dir="ltr"
              className="grid size-11 place-items-center rounded-2xl bg-lime text-[15px] font-extrabold tracking-tight text-ink-950 transition-transform duration-700 ease-expo group-hover:rotate-[-8deg]"
            >
              ET
            </span>
            <span className="hidden text-start leading-tight sm:block">
              <span className="block text-sm font-bold">{t.hero.first} {t.hero.last}</span>
              <span className="flex items-center gap-1.5 text-[11px] text-white/50">
                <span className="relative flex size-1.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-lime" />
                  <span className="relative size-1.5 rounded-full bg-lime" />
                </span>
                {t.ui.available}
              </span>
            </span>
          </button>

          <nav
            aria-label="Main"
            className="absolute start-1/2 hidden -translate-x-1/2 rounded-full border border-white/10 bg-ink-950/60 p-1 backdrop-blur-xl min-[1360px]:block rtl:translate-x-1/2"
          >
            <ul className="flex">
              {items.map((i) => {
                const on = i.id === active;
                return (
                  <li key={i.id}>
                    {i.href ? (
                      <a href={i.href} className="relative block rounded-full px-4 py-2 text-[13px] text-white/60 transition-colors hover:text-white">
                        {i.label}
                      </a>
                    ) : (
                    <button
                      type="button"
                      onClick={() => go(i.id)}
                      aria-current={on ? "true" : undefined}
                      className={`relative cursor-pointer rounded-full px-4 py-2 text-[13px] transition-colors ${on ? "text-ink-950" : "text-white/60 hover:text-white"}`}
                    >
                      {on && (
                        <motion.span
                          layoutId="nav-pill"
                          transition={{ duration: 0.5, ease: EASE }}
                          className="absolute inset-0 rounded-full bg-lime"
                        />
                      )}
                      <span className="relative">{i.label}</span>
                    </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <SoundToggle label={t.ui.sound} hint={t.ui.soundHint} ready={ready} />
            <button
              type="button"
              onClick={onPalette}
              aria-label={t.ui.palette}
              className="hidden h-11 cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-ink-950/60 px-4 font-mono text-xs text-white/60 backdrop-blur-xl transition-colors hover:border-lime/50 hover:text-lime md:flex"
            >
              <kbd className="font-mono">⌘K</kbd>
            </button>
            <LangSwitch lang={lang} label={t.ui.language} />
            <button type="button" onClick={() => go("contact")} className="btn-lime hidden !h-11 !px-5 sm:inline-flex">
              <span>{t.ui.hire}</span>
              <span aria-hidden="true" className={rtl ? "-scale-x-100" : ""}>
                ↗
              </span>
            </button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu"
              aria-label={open ? t.nav.close : t.nav.menu}
              className="relative grid size-11 cursor-pointer place-items-center rounded-full border border-white/10 bg-ink-950/60 backdrop-blur-xl min-[1360px]:hidden"
            >
              <span className={`absolute h-px w-4 bg-white transition-transform duration-500 ease-expo ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
              <span className={`absolute h-px w-4 bg-white transition-transform duration-500 ease-expo ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            className="fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-ink-950 min-[1360px]:hidden"
            initial={{ clipPath: `circle(0% at ${rtl ? "8%" : "92%"} 3rem)` }}
            animate={{ clipPath: `circle(150% at ${rtl ? "8%" : "92%"} 3rem)` }}
            exit={{ clipPath: `circle(0% at ${rtl ? "8%" : "92%"} 3rem)` }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <nav aria-label="Mobile" className="wrap flex flex-1 flex-col justify-center pt-28 pb-8">
              <ul>
                {[{ id: "top", label: t.nav.home }, ...items].map((i, n) => (
                  <li key={i.id} className="overflow-hidden border-b border-white/10">
                    <motion.button
                      type="button"
                      onClick={() => (i.href ? window.location.assign(i.href) : go(i.id))}
                      initial={{ y: "100%" }}
                      animate={{ y: "0%" }}
                      transition={{ delay: 0.15 + n * 0.04, duration: 0.8, ease: EASE }}
                      className="flex w-full cursor-pointer items-baseline justify-between py-3 text-start"
                    >
                      <span className={`text-[clamp(2rem,9vw,3.25rem)] leading-[1.15] tracking-tight ${i.id === active ? "font-bold text-lime" : "font-light text-white/80"}`}>
                        {i.label}
                      </span>
                      <span className="font-mono text-xs text-white/30">{String(n).padStart(2, "0")}</span>
                    </motion.button>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="wrap flex flex-wrap items-center gap-3 border-t border-white/10 py-5 text-sm">
              <button type="button" onClick={() => go("contact")} className="btn-lime !h-11">
                <span>{t.ui.hire}</span>
              </button>
              <a href={telegramLink()} target="_blank" rel="noopener noreferrer" className="btn-line !h-11">
                Telegram
              </a>
              <a href={`mailto:${site.email}`} className="w-full pt-2 text-white/50">
                {site.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
