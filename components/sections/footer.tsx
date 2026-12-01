"use client";

import { goTo } from "../ui/smooth";
import type { NavItem } from "../header";
import type { Dict } from "@/lib/i18n";
import { site, telegramLink, whatsappLink } from "@/lib/site";

/** One last invitation running across, the name set huge, then the small print. */
export function Footer({ t, items }: { t: Dict; items: NavItem[] }) {
  const links = [
    ["Telegram", telegramLink()],
    ["WhatsApp", whatsappLink()],
    ["GitHub", site.socials.github],
    ["LinkedIn", site.socials.linkedin],
  ];
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-950">
      <button
        type="button"
        onClick={() => goTo("contact")}
        className="group block w-full cursor-pointer border-b border-white/10 py-8"
      >
        <div dir="ltr" className="flex overflow-hidden">
          <div className="flex w-max animate-marquee" style={{ "--marquee-speed": "28s" } as React.CSSProperties}>
            {Array.from({ length: 8 }, (_, i) => (
              <span key={i} aria-hidden={i > 0 || undefined} className="flex items-center">
                <span className="px-10 text-[clamp(2.5rem,6vw,5.5rem)] font-light tracking-tight whitespace-nowrap transition-colors duration-500 group-hover:text-lime">
                  {t.ui.hire}
                </span>
                <span className="size-4 rotate-45 bg-lime transition-transform duration-700 group-hover:rotate-[225deg]" />
              </span>
            ))}
          </div>
        </div>
      </button>

      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="max-w-sm leading-relaxed text-white/55">{t.footer.tagline}</p>
          <a href={`mailto:${site.email}`} className="mt-6 inline-block text-lg font-semibold hover:text-lime">
            {site.email}
          </a>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-3 text-sm">
            {items.map((i) => (
              <li key={i.id}>
                {i.href ? (
                  <a href={i.href} className="text-white/55 transition-colors hover:text-lime">
                    {i.label}
                  </a>
                ) : (
                  <button type="button" onClick={() => goTo(i.id)} className="cursor-pointer text-white/55 transition-colors hover:text-lime">
                    {i.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <ul className="space-y-3 text-sm">
          {links.map(([name, href]) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="text-white/55 transition-colors hover:text-lime">
                {name} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div dir="ltr" aria-hidden="true" className="relative select-none">
        <p className="text-center text-[18.5vw] leading-[0.8] font-extrabold tracking-[-0.07em] text-transparent [-webkit-text-stroke:1px_rgb(200_255_61/0.35)]">
          ESKANDER
        </p>
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink-950 to-transparent" />
      </div>

      <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-white/40">
        <span>
          © {new Date().getFullYear()} {t.footer.rights} · {t.footer.madeWith}
        </span>
        <button type="button" onClick={() => goTo("top")} className="cursor-pointer hover:text-lime">
          {t.footer.top} ↑
        </button>
      </div>
    </footer>
  );
}
