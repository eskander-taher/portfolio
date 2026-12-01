"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Universe, world } from "./world/universe";
import { Smooth, lockScroll } from "./ui/smooth";
import { Cursor } from "./ui/cursor";
import { SoundFx } from "./ui/sound";
import { Boot } from "./boot";
import { Header, type NavItem } from "./header";
import { Palette } from "./palette";
import { Hero } from "./sections/hero";
import { Band } from "./sections/band";
import { Services } from "./sections/services";
import { Work } from "./sections/work";
import { Ventures } from "./sections/ventures";
import { Impact } from "./sections/impact";
import { Lab } from "./sections/lab";
import { Skills } from "./sections/skills";
import { Experience } from "./sections/experience";
import { Writing } from "./sections/writing";
import { Why } from "./sections/why";
import { Process } from "./sections/process";
import { Interlude } from "./sections/interlude";
import { Faq } from "./sections/faq";
import { Contact } from "./sections/contact";
import { Footer } from "./sections/footer";
import type { Dict, Lang } from "@/lib/i18n";
import { communityPath, site } from "@/lib/site";
import { playLaunch, playSuccess, setScoreSection } from "@/lib/sound";

// Every section the world reacts to, in page order.
const WORLD_IDS = ["top", "services", "work", "ventures", "impact", "lab", "skills", "experience", "writing", "why", "process", "interlude", "faq", "contact"];

/** The section crossing the middle of the screen. */
function useActive(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

export function Site({ lang, t, images }: { lang: Lang; t: Dict; images: Record<string, boolean> }) {
  const reduce = useReducedMotion();
  const [booted, setBooted] = useState(false);
  const [palette, setPalette] = useState(false);
  const [toast, setToast] = useState("");
  const ready = booted || !!reduce;

  const items = useMemo<NavItem[]>(
    () =>
      [
        ...(["services", "work", "ventures", "lab", "skills", "experience", "contact"] as const).map((id) => ({
          id,
          label: t.nav[id],
        })),
        { id: "community", label: t.nav.community, href: communityPath(lang) },
      ],
    [t, lang],
  );
  const active = useActive(WORLD_IDS);

  useEffect(() => {
    world.pose = active;
    setScoreSection(active);
  }, [active]);
  useEffect(() => {
    world.rtl = lang === "ar";
  }, [lang]);
  useEffect(() => {
    lockScroll(!ready);
  }, [ready]);
  useEffect(() => {
    if (!toast) return;
    playSuccess();
    const id = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(id);
  }, [toast]);

  // For the curious who open the console.
  useEffect(() => {
    console.log(
      "%cET%c  Hi, fellow developer. Built from scratch: Next.js, Three.js shaders, GSAP.\n    Like what you see? %s",
      "background:#c8ff3d;color:#040504;font-weight:800;padding:4px 8px;border-radius:6px",
      "color:#c8ff3d",
      site.email,
    );
  }, []);

  // The curtain lifts on the boot screen: the score blooms with it.
  const onBooted = useCallback(() => {
    setBooted(true);
    playLaunch();
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setToast(`${t.ui.copied} — ${site.email}`);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }, [t.ui.copied]);

  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
      <a href="#services" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:text-ink-950">
        {t.ui.skip}
      </a>
      <Smooth />
      <Universe glyphText="ET" />
      <Cursor />
      <SoundFx />
      {!booted && !reduce && <Boot lines={t.boot} onDone={onBooted} />}
      <Header t={t} lang={lang} items={items} active={active} ready={ready} onPalette={() => setPalette(true)} />
      <Palette t={t} lang={lang} items={items} open={palette} setOpen={setPalette} onCopy={copyEmail} />

      <main>
        <Hero t={t} lang={lang} ready={ready} />
        <Band words={t.stack} />
        <Services t={t.services} />
        <Work t={t.work} lang={lang} images={images} visit={t.ui.visit} />
        <Ventures t={t.ventures} />
        <Impact t={t.impact} />
        <Lab t={t.lab} />
        <Skills t={t.skills} />
        <Experience t={t.experience} />
        <Writing t={t.writing} />
        <Why t={t.why} />
        <Process t={t.process} />
        <Interlude t={t.interlude} />
        <Faq t={t.faq} />
        <Contact t={t.contact} ui={t.ui} notify={setToast} />
      </main>
      <Footer t={t} items={items} />

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-6 left-1/2 z-[170] -translate-x-1/2 rounded-full bg-lime px-5 py-3 text-sm font-semibold whitespace-nowrap text-ink-950 shadow-[0_10px_40px_-10px_var(--color-lime)]"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
