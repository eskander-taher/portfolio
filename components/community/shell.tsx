import { emphasis, langPath, langShort, languages, type Dict, type Lang } from "@/lib/i18n";
import { communityPath, site } from "@/lib/site";

/** "Follow @handle" with the handle isolated, so it reads right inside Arabic. */
export function Handle({ text }: { text: string }) {
  return (
    <span>
      {text.split(/(@\S+)/).map((part, i) =>
        part.startsWith("@") ? (
          <bdi key={i} dir="ltr">
            {part}
          </bdi>
        ) : (
          part
        ),
      )}
    </span>
  );
}

/** A headline with its *starred* words in lime, like the home page. */
export function Title({ text, className = "" }: { text: string; className?: string }) {
  return (
    <h1 className={`text-[clamp(2.4rem,8vw,5rem)] leading-[1.02] font-light tracking-[-0.035em] text-balance ${className}`}>
      {emphasis(text).map((w, i) => (
        <span key={i} className={w.em ? "font-bold lime-text" : undefined}>
          {w.text}{" "}
        </span>
      ))}
    </h1>
  );
}

/**
 * The light frame around the community pages: the initials home, the section name, the languages
 * (each pointing at the same page), and the follow line at the bottom. No boot screen, no 3D world:
 * these pages open from an Instagram DM on a phone and must be fast.
 */
export function Shell({
  t,
  lang,
  slug,
  follow = true,
  children,
}: {
  t: Dict;
  lang: Lang;
  slug?: string;
  /** The follow line in the footer (the resource page has its own, under the body). */
  follow?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-dvh overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(60%_100%_at_50%_0%,rgb(200_255_61/0.10),transparent)]"
      />
      <header className="wrap relative flex h-20 items-center justify-between gap-3 sm:h-24">
        <div className="flex min-w-0 items-center gap-3">
          <a href={langPath[lang]} aria-label={`${site.name} — ${t.nav.home}`} className="group shrink-0">
            <span
              dir="ltr"
              className="grid size-11 place-items-center rounded-2xl bg-lime text-[15px] font-extrabold tracking-tight text-ink-950 transition-transform duration-700 ease-expo group-hover:rotate-[-8deg]"
            >
              ET
            </span>
          </a>
          <a href={communityPath(lang)} className="truncate text-sm font-semibold text-white/80 transition-colors hover:text-lime">
            {t.nav.community}
          </a>
        </div>
        <nav aria-label={t.ui.language} className="flex shrink-0 rounded-full border border-white/10 bg-ink-950/60 p-1 backdrop-blur-xl">
          {languages.map((l) => (
            <a
              key={l}
              href={communityPath(l, slug)}
              hrefLang={l}
              lang={l}
              aria-current={l === lang ? "true" : undefined}
              className={`grid h-9 min-w-9 place-items-center rounded-full px-2.5 font-mono text-xs transition-colors ${l === lang ? "bg-lime text-ink-950" : "text-white/60 hover:text-white"}`}
            >
              {langShort[l]}
            </a>
          ))}
        </nav>
      </header>

      <main className="relative">{children}</main>

      <footer className="mt-24 border-t border-white/10 bg-ink-950">
        {follow && (
        <div className="wrap flex flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-white/55">{t.community.follow}</p>
          <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="btn-lime self-start !h-12 sm:self-auto">
            <Handle text={t.community.followCta} />
            <span aria-hidden="true" className="rtl:-scale-x-100">
              ↗
            </span>
          </a>
        </div>
        )}
        <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-white/40">
          <span>
            © {new Date().getFullYear()} {t.footer.rights}
          </span>
          <a href={langPath[lang]} className="hover:text-lime">
            eskander-taher.dev
          </a>
        </div>
      </footer>
    </div>
  );
}
