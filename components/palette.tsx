"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { playClose, playOpen, playType, toggleSound } from "@/lib/sound";
import { AnimatePresence, motion } from "motion/react";
import { goTo, lockScroll } from "./ui/smooth";
import type { NavItem } from "./header";
import { langName, langPath, languages, type Dict, type Lang } from "@/lib/i18n";
import { site, telegramLink, whatsappLink } from "@/lib/site";

type Command = { id: string; group: string; label: string; hint?: string; run: () => void };

/**
 * A command palette, as in an editor: ⌘K / Ctrl+K or "/" opens it. Jump to a section,
 * copy the email, message, download the CV or switch language — all from the keyboard.
 */
export function Palette({
  t,
  lang,
  items,
  open,
  setOpen,
  onCopy,
}: {
  t: Dict;
  lang: Lang;
  items: NavItem[];
  open: boolean;
  setOpen: (v: boolean) => void;
  onCopy: () => void;
}) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest("input, textarea");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        if (!open) {
          setQ("");
          setSel(0);
        }
        setOpen(!open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const wasOpen = useRef(false);
  useEffect(() => {
    lockScroll(open);
    if (open) requestAnimationFrame(() => input.current?.focus());
    if (open) playOpen();
    else if (wasOpen.current) playClose();
    wasOpen.current = open;
  }, [open]);

  const commands = useMemo<Command[]>(() => {
    const p = t.palette;
    const ext = (url: string) => () => window.open(url, "_blank", "noopener,noreferrer");
    return [
      ...[{ id: "top", label: t.nav.home }, ...items].map((i) => ({
        id: `go-${i.id}`,
        group: p.sections,
        label: i.label,
        run: () => (i.href ? window.location.assign(i.href) : goTo(i.id)),
      })),
      { id: "copy", group: p.actions, label: p.copyEmail, hint: site.email, run: onCopy },
      { id: "tg", group: p.actions, label: p.telegram, hint: `@${site.telegram}`, run: ext(telegramLink()) },
      { id: "wa", group: p.actions, label: p.whatsapp, hint: site.phone, run: ext(whatsappLink()) },
      { id: "cv", group: p.actions, label: p.cv, hint: "PDF", run: ext(site.cv) },
      { id: "gh", group: p.actions, label: p.github, hint: "eskander-taher", run: ext(site.socials.github) },
      { id: "sound", group: p.actions, label: t.ui.sound, hint: "♪", run: toggleSound },
      ...languages
        .filter((l) => l !== lang)
        .map((l) => ({
          id: `lang-${l}`,
          group: t.ui.language,
          label: langName[l],
          run: () => window.location.assign(langPath[l]),
        })),
    ];
  }, [t, items, lang, onCopy]);

  const list = commands.filter((c) =>
    `${c.label} ${c.hint ?? ""} ${c.group}`.toLowerCase().includes(q.trim().toLowerCase()),
  );
  const run = (c?: Command) => {
    if (!c) return;
    setOpen(false);
    requestAnimationFrame(() => c.run());
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[160] flex items-start justify-center bg-ink-950/70 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onPointerDown={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t.ui.palette}
            initial={{ y: 20, scale: 0.97, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 10, scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-white/10 bg-ink-900/95 shadow-[0_40px_120px_-30px_rgb(0_0_0/0.9),0_0_0_1px_rgb(200_255_61/0.06)]"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-5">
              <span className="font-mono text-lime">›</span>
              <input
                ref={input}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setSel(0);
                  playType();
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setSel((s) => Math.min(s + 1, list.length - 1));
                    playType();
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setSel((s) => Math.max(s - 1, 0));
                    playType();
                  } else if (e.key === "Enter") run(list[sel]);
                  else if (e.key === "Escape") setOpen(false);
                }}
                placeholder={t.palette.placeholder}
                aria-label={t.palette.placeholder}
                className="h-16 flex-1 bg-transparent text-base text-white outline-none placeholder:text-white/30"
              />
              <kbd className="rounded-md border border-white/10 px-2 py-0.5 font-mono text-[10px] text-white/40">
                esc
              </kbd>
            </div>
            <ul className="max-h-[50vh] overflow-y-auto p-2" data-lenis-prevent>
              {list.length === 0 && <li className="px-4 py-6 text-center text-sm text-white/40">{t.palette.empty}</li>}
              {list.map((c, i) => (
                <li key={c.id}>
                  {(i === 0 || list[i - 1].group !== c.group) && (
                    <p className="px-3 pt-3 pb-1.5 font-mono text-[10px] tracking-[0.2em] text-white/30 uppercase">
                      {c.group}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => run(c)}
                    onPointerMove={() => setSel(i)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl px-3 py-3 text-start text-sm transition-colors ${i === sel ? "bg-lime text-ink-950" : "text-white/80"}`}
                  >
                    <span className="font-medium">{c.label}</span>
                    {c.hint && (
                      <span dir="ltr" className={`truncate font-mono text-[11px] ${i === sel ? "text-ink-950/60" : "text-white/35"}`}>
                        {c.hint}
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
