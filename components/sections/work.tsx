"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Appear, Heading } from "../ui/text";
import { trackGlow } from "../ui/cursor";
import { projects } from "@/lib/projects";
import type { Dict, Lang } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** VoiceAgent has no public page to show: a live call, drawn instead. */
function VoiceShot() {
  return (
    <div dir="ltr" className="absolute inset-0 flex flex-col justify-between bg-[radial-gradient(circle_at_50%_0%,rgb(200_255_61/0.18),transparent_60%),var(--color-ink-950)] p-5 font-mono text-[11px] sm:p-7 sm:text-xs">
      <div className="flex items-center justify-between text-white/50">
        <span className="flex items-center gap-2">
          <span className="size-2 animate-pulse rounded-full bg-lime" />
          Incoming call · +7 ••• 42
        </span>
        <span className="text-lime">00:37</span>
      </div>
      <div className="flex h-16 items-center justify-center gap-[3px] sm:h-24">
        {Array.from({ length: 48 }, (_, i) => (
          <span
            key={i}
            className="w-[3px] rounded-full bg-lime"
            style={{
              height: `${18 + Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)) * 82}%`,
              opacity: 0.35 + (i % 5) * 0.13,
              animation: `wave ${0.7 + (i % 7) * 0.12}s ease-in-out ${i * -0.05}s infinite alternate`,
            }}
          />
        ))}
      </div>
      <div className="space-y-1.5">
        <p className="text-white/45">AI — Здравствуйте, клиника. Чем могу помочь?</p>
        <p className="text-white/80">Caller — Хочу записаться к терапевту на завтра.</p>
        <p className="text-lime">✓ bookSlot() · завтра 10:30 · confirmed</p>
      </div>
    </div>
  );
}

/** A browser window around a live screenshot; a lime gradient stands in when there is none. */
function Shot({ id, src, name, url, has }: { id: string; src: string; name: string; url: string; has: boolean }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-950">
      <div dir="ltr" className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </span>
        <span className="mx-auto truncate rounded-full bg-white/5 px-4 py-1 font-mono text-[11px] text-white/45">
          {url.replace(/^https?:\/\/(www\.)?/, "")}
        </span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        {id === "voiceagent" ? (
          <VoiceShot />
        ) : has ? (
          <Image
            src={src}
            alt={name}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            data-parallax
            className="scale-110 object-cover object-top transition-transform duration-[1.2s] ease-expo group-hover:scale-[1.16]"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_30%_20%,rgb(200_255_61/0.35),transparent_55%),linear-gradient(135deg,var(--color-ink-800),var(--color-ink-950))]">
            <span className="text-5xl font-extrabold tracking-tight text-white/90">{name}</span>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Selected work. On wide screens the section pins and the projects slide past
 * sideways as you scroll, each screenshot drifting inside its frame; on phones they
 * stack.
 */
export function Work({ t, lang, images, visit }: { t: Dict["work"]; lang: Lang; images: Record<string, boolean>; visit: string }) {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const rtl = lang === "ar";

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const tween = gsap.to(el, {
          x: () => (rtl ? distance() : -distance()),
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>("[data-parallax]", ref.current).forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: rtl ? 6 : -6 },
            {
              xPercent: rtl ? -6 : 6,
              ease: "none",
              scrollTrigger: {
                trigger: img.closest("article"),
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [rtl] },
  );

  return (
    <section ref={ref} id="work" className="relative overflow-hidden py-28 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-0">
      <div className="wrap lg:hidden">
        <Heading eyebrow={t.kicker} title={t.title} lead={t.lead} />
      </div>
      <div ref={track} className="mt-16 flex flex-col gap-16 px-[var(--gutter)] lg:mt-0 lg:w-max lg:flex-row lg:items-center lg:gap-10">
        <div className="hidden w-[34vw] shrink-0 lg:block">
          <Heading eyebrow={t.kicker} title={t.title} lead={t.lead} />
          <p className="mt-10 font-mono text-xs text-white/35">
            {rtl ? "←" : "→"} {String(projects.length).padStart(2, "0")}
          </p>
        </div>
        {projects.map((p, i) => {
          const copy = t.items[p.id];
          return (
            <article
              key={p.id}
              onPointerMove={trackGlow}
              className="glow-edge group panel shrink-0 p-4 sm:p-5 lg:w-[min(56vw,62rem)]"
            >
              <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-8">
                <a href={p.url} target="_blank" rel="noopener noreferrer" data-cursor={visit} aria-label={`${p.name} — ${visit}`}>
                  <Shot id={p.id} src={p.image} name={p.name} url={p.url} has={images[p.id]} />
                </a>
                <div className="flex flex-col px-1 pb-2 lg:py-3">
                  <div className="flex items-center justify-between font-mono text-[11px] text-white/40">
                    <span>{String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
                    <span dir="ltr">{p.year}</span>
                  </div>
                  <p className="mt-6 text-sm text-lime">{copy.kind}</p>
                  <h3 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{p.name}</h3>
                  <p className="mt-4 leading-relaxed text-white/65">{copy.summary}</p>
                  <p className="mt-6 font-mono text-[10px] tracking-[0.2em] text-white/35 uppercase">{t.built}</p>
                  <ul className="mt-3 space-y-1.5 text-sm text-white/80">
                    {copy.built.map((b) => (
                      <li key={b} className="flex gap-2.5">
                        <span className="text-lime">✓</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
                    {p.stack.map((s) => (
                      <li key={s} className="chip">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
        <div className="shrink-0 lg:w-[30vw]">
          <Appear>
            <p className="eyebrow">{t.moreTitle}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {t.more.map((m) => (
                <li key={m} className="rounded-full border border-white/10 bg-ink-850/70 px-4 py-2 text-sm text-white/70">
                  {m}
                </li>
              ))}
            </ul>
          </Appear>
        </div>
      </div>
    </section>
  );
}
