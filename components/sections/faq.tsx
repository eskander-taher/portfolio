import { Appear, Heading } from "../ui/text";
import type { Dict } from "@/lib/i18n";
import { playFold } from "@/lib/sound";

/** Questions with native <details>, so every answer is in the HTML for search and AI. */
export function Faq({ t }: { t: Dict["faq"] }) {
  return (
    <section id="faq" className="relative py-28 sm:py-40">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Heading eyebrow={t.kicker} title={t.title} />
        </div>
        <div className="border-t border-white/10">
          {t.items.map((f, i) => (
            <Appear key={f.q} delay={i * 0.04}>
              <details className="group border-b border-white/10" open={i === 0} onToggle={(e) => playFold(e.currentTarget.open)}>
                <summary data-sound className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-xl font-medium transition-colors group-open:text-lime sm:text-2xl">{f.q}</h3>
                  <span
                    aria-hidden="true"
                    className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 text-lg transition-all duration-500 ease-expo group-open:rotate-45 group-open:border-lime group-open:bg-lime group-open:text-ink-950"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-8 text-lg leading-relaxed text-white/60">{f.a}</p>
              </details>
            </Appear>
          ))}
        </div>
      </div>
    </section>
  );
}
