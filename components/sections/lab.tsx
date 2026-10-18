"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Appear, Rise } from "../ui/text";
import type { Dict } from "@/lib/i18n";
import { playStep } from "@/lib/sound";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const K = "text-[#c792ea]"; // keyword
const F = "text-lime"; // function
const S = "text-[#e0ff94]"; // string
const P = "text-white/80"; // plain
const D = "text-white/35"; // punctuation, comments

type Line = { step: number; parts: [string, string][] };

const CODE: Line[] = [
  { step: 0, parts: [[K, "import"], [P, " { "], [F, "createAgent"], [P, " } "], [K, "from"], [S, ' "@/ai"'], [D, ";"]] },
  { step: 0, parts: [] },
  { step: 0, parts: [[K, "const"], [P, " agent = "], [F, "createAgent"], [D, "({"]] },
  { step: 0, parts: [[P, "  model: "], [S, '"claude-sonnet"'], [D, ","]] },
  { step: 1, parts: [[P, "  knowledge: "], [F, "rag"], [D, "("], [P, "docs, { topK: "], [S, "3"], [P, " }"], [D, "),"]] },
  { step: 2, parts: [[P, "  tools: { "], [F, "searchDocs"], [D, ", "], [F, "bookSlot"], [P, " }"], [D, ","]] },
  { step: 2, parts: [[D, "});"]] },
  { step: 3, parts: [] },
  { step: 3, parts: [[P, "app."], [F, "post"], [D, "("], [S, '"/chat"'], [D, ", "], [K, "async"], [P, " (req, res) "], [K, "=>"], [D, " {"]] },
  { step: 3, parts: [[K, "  for await"], [P, " (chunk "], [K, "of"], [P, " agent."], [F, "stream"], [P, "(req.body))"]] },
  { step: 3, parts: [[P, "    res."], [F, "write"], [P, "(chunk)"], [D, ";"]] },
  { step: 3, parts: [[D, "});"]] },
  { step: 4, parts: [] },
  { step: 4, parts: [[D, "$ "], [P, "pnpm deploy --prod"]] },
  { step: 4, parts: [[F, "✓ "], [P, "live · api/chat"], [D, " · 412ms"]] },
];
const LEN = CODE.map((l) => l.parts.reduce((n, [, s]) => n + s.length, 0));
// The typing ends a little before the scene does, so "live" holds on screen.
const SPAN = CODE.length + 1.5;

function typed(parts: [string, string][], chars: number) {
  const out: [string, string][] = [];
  let left = chars;
  for (const [c, s] of parts) {
    if (left <= 0) break;
    out.push([c, s.slice(0, left)]);
    left -= s.length;
  }
  return out;
}

function ToolCard({ name, result, on }: { name: string; result: string; on: boolean }) {
  return (
    <div
      className={`flex items-center gap-3 rounded-xl border border-lime/25 bg-lime/[0.06] px-3.5 py-2.5 font-mono text-[11.5px] transition-all duration-700 ease-expo ${on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
    >
      <span className="grid size-6 place-items-center rounded-md bg-lime text-[10px] font-bold text-ink-950">ƒ</span>
      <span dir="ltr" className="text-lime">
        {name}()
      </span>
      <span className="ms-auto truncate text-white/55">{result}</span>
    </div>
  );
}

/**
 * The AI lab: scrolling types an agent in TypeScript while the chat beside it comes
 * alive — the question, a lookup in the knowledge base, a booking tool call, the
 * streamed answer, then "live". Pinned on wide screens; plays once on phones.
 */
export function Lab({ t }: { t: Dict["lab"] }) {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setP(1);
        return;
      }
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        ScrollTrigger.create({
          trigger: ref.current,
          start: "top top",
          end: "+=200%",
          pin: true,
          scrub: true,
          onUpdate: (s) => setP(s.progress),
        });
      });
      mm.add("(max-width: 1023px)", () => {
        const o = { v: 0 };
        ScrollTrigger.create({
          trigger: ref.current!.querySelector("[data-stage]"),
          start: "top 70%",
          once: true,
          onEnter: () => void gsap.to(o, { v: 1, duration: 6, ease: "none", onUpdate: () => setP(o.v) }),
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  const at = p * SPAN;
  let step = -1;
  CODE.forEach((l, i) => {
    if (at > i) step = l.step;
  });
  // Each step forward plays the next note of the line.
  const heard = useRef(-1);
  useEffect(() => {
    if (step > heard.current) playStep(step);
    heard.current = step;
  }, [step]);

  const s3 = CODE.findIndex((l) => l.step === 3);
  const s4 = CODE.findIndex((l) => l.step === 4);
  const reply = Math.min(Math.max((at - s3) / (s4 - s3), 0), 1);
  const replyText = t.reply.slice(0, Math.round(reply * t.reply.length));

  return (
    <section ref={ref} id="lab" className="relative overflow-hidden py-28 lg:flex lg:h-svh lg:items-center lg:py-0">
      <div className="wrap w-full">
        <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <Appear>
              <span className="eyebrow">{t.kicker}</span>
            </Appear>
            <h2 className="mt-5 text-[clamp(2.2rem,4.4vw,4rem)] leading-[1] font-light tracking-[-0.03em] text-balance">
              <Rise text={t.title} />
            </h2>
          </div>
          <Appear delay={0.1}>
            <p className="max-w-lg text-white/60 sm:text-lg">{t.lead}</p>
          </Appear>
        </div>

        <div data-stage className="mt-10 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div dir="ltr" className="panel overflow-hidden !bg-ink-950/85">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
              <span className="size-2.5 rounded-full bg-[#ff5f57]/70" />
              <span className="size-2.5 rounded-full bg-[#febc2e]/70" />
              <span className="size-2.5 rounded-full bg-[#28c840]/70" />
              <span className="ms-3 font-mono text-xs text-white/45">agent.ts</span>
              <span className="ms-auto font-mono text-[10px] text-white/30">TypeScript</span>
            </div>
            <pre className="overflow-x-auto px-4 py-5 font-mono text-[12px] leading-[1.85] sm:text-[13px]">
              {CODE.map((l, i) => {
                const lp = Math.min(Math.max(at - i, 0), 1);
                const shown = typed(l.parts, Math.round(lp * LEN[i]));
                const caret = lp > 0 && lp < 1;
                return (
                  <div key={i} className="flex min-h-[1.85em]">
                    <span className={`w-8 shrink-0 pe-4 text-end select-none ${lp > 0 ? "text-white/30" : "text-white/10"}`}>{i + 1}</span>
                    <code className="whitespace-pre">
                      {shown.map(([c, s], k) => (
                        <span key={k} className={c}>
                          {s}
                        </span>
                      ))}
                      {caret && <span className="ms-px inline-block h-[1.1em] w-[2px] translate-y-[3px] bg-lime" />}
                    </code>
                  </div>
                );
              })}
            </pre>
          </div>

          <div className="panel flex flex-col overflow-hidden">
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-3">
              <span className="grid size-8 place-items-center rounded-full bg-lime text-sm font-extrabold text-ink-950">✦</span>
              <span>
                <span className="block text-sm font-semibold">{t.chatTitle}</span>
                <span dir="ltr" className="block font-mono text-[10px] text-white/40">
                  claude-sonnet · rag · 2 tools
                </span>
              </span>
              <span
                className={`ms-auto inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all duration-500 ${step >= 4 ? "bg-lime text-ink-950" : "bg-white/5 text-white/30"}`}
              >
                <span className={`size-1.5 rounded-full ${step >= 4 ? "animate-pulse bg-ink-950" : "bg-white/30"}`} />
                {t.live}
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5">
              <div
                className={`max-w-[85%] self-end rounded-2xl rounded-ee-md bg-white/10 px-4 py-3 text-sm transition-all duration-700 ease-expo ${step >= 0 ? "opacity-100" : "translate-y-3 opacity-0"}`}
              >
                {t.user}
              </div>
              <ToolCard name={t.toolSearch} result={t.toolSearchResult} on={step >= 1} />
              <ToolCard name={t.toolBook} result={t.toolBookResult} on={step >= 2} />
              <div
                className={`max-w-[90%] rounded-2xl rounded-es-md border border-white/10 bg-ink-800/80 px-4 py-3 text-sm leading-relaxed transition-opacity duration-500 ${reply > 0 ? "opacity-100" : "opacity-0"}`}
              >
                {replyText}
                {reply > 0 && reply < 1 && <span className="animate-blink text-lime">▌</span>}
              </div>
              <div
                className={`mt-auto flex items-center justify-between rounded-full border px-4 py-2.5 text-sm transition-colors duration-700 ${step >= 4 ? "border-lime/50 text-white/50" : "border-white/10 text-white/25"}`}
              >
                {t.input}
                <span className={`grid size-7 place-items-center rounded-full text-xs ${step >= 4 ? "bg-lime text-ink-950" : "bg-white/5"}`}>↑</span>
              </div>
            </div>
          </div>
        </div>

        <ol className="mt-6 flex flex-wrap gap-2" aria-label={t.kicker}>
          {t.steps.map((s, i) => (
            <li
              key={s}
              className={`rounded-full border px-4 py-1.5 text-xs transition-colors duration-500 ${i === step ? "border-lime bg-lime text-ink-950" : i < step ? "border-lime/30 text-white/75" : "border-white/10 text-white/35"}`}
            >
              <span className="me-2 font-mono text-[10px] opacity-60">0{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
