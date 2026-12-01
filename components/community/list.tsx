"use client";

import { useState } from "react";

export type ListItem = {
  slug: string;
  href: string;
  title: string;
  description: string;
  date: string;
  dateLabel: string;
  lang: string;
  tags: string[];
  reel?: string;
  draft: boolean;
};

/** Every resource, newest first, with a row of tags to narrow it down. */
export function ResourceList({
  items,
  labels,
}: {
  items: ListItem[];
  labels: { all: string; empty: string; fromReel: string; sample: string; free: string };
}) {
  const tags = [...new Set(items.flatMap((i) => i.tags))].sort();
  const [tag, setTag] = useState<string | null>(null);
  const shown = tag ? items.filter((i) => i.tags.includes(tag)) : items;

  return (
    <>
      {tags.length > 1 && (
        <div className="-mx-[var(--gutter)] mt-10 overflow-x-auto px-[var(--gutter)] [scrollbar-width:none]">
          <ul className="flex w-max gap-2">
            {[null, ...tags].map((t) => {
              const on = t === tag;
              return (
                <li key={t ?? "*"}>
                  <button
                    type="button"
                    onClick={() => setTag(t)}
                    aria-pressed={on}
                    className={`h-9 cursor-pointer rounded-full border px-4 text-[13px] whitespace-nowrap transition-colors ${on ? "border-lime bg-lime text-ink-950" : "border-white/10 text-white/65 hover:border-lime/50 hover:text-lime"}`}
                  >
                    {t ? <bdi dir="ltr">#{t}</bdi> : labels.all}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {shown.length === 0 ? (
        <p className="mt-12 text-white/50">{labels.empty}</p>
      ) : (
        <ul className="mt-8 grid gap-3 md:grid-cols-2">
          {shown.map((r) => (
            <li key={r.slug} className="panel group relative flex flex-col p-6 transition-colors hover:border-lime/40 sm:p-7">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-white/40">
                <span className="text-lime">{labels.free}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={r.date}>{r.dateLabel}</time>
                {r.draft && <span className="chip !py-0.5 !text-[10px] text-amber-300/80">{labels.sample}</span>}
              </div>
              <h2 lang={r.lang} dir={r.lang === "ar" ? "rtl" : "ltr"} className="res-lang mt-4 text-start text-xl leading-snug font-semibold text-balance sm:text-2xl">
                <a href={r.href} className="after:absolute after:inset-0 after:rounded-[inherit] group-hover:text-lime">
                  {r.title}
                </a>
              </h2>
              <p lang={r.lang} dir={r.lang === "ar" ? "rtl" : "ltr"} className="res-lang mt-3 text-start leading-relaxed text-white/60">
                {r.description}
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
                {r.tags.map((t) => (
                  <span key={t} className="chip">
                    <bdi dir="ltr">#{t}</bdi>
                  </span>
                ))}
                {r.reel && (
                  <a
                    href={r.reel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 ms-auto text-xs text-white/50 transition-colors hover:text-lime"
                  >
                    {labels.fromReel} ↗
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
