/** Two counter-running bands of the stack, tilted across the page. */
export function Band({ words }: { words: string[] }) {
  const row = (reverse: boolean) => (
    <div dir="ltr" className="flex overflow-hidden">
      <div
        className={`flex w-max shrink-0 animate-marquee ${reverse ? "[animation-direction:reverse]" : ""}`}
        style={{ "--marquee-speed": reverse ? "55s" : "45s" } as React.CSSProperties}
      >
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0 items-center">
            {words.map((w) => (
              <span key={w} className="flex items-center">
                <span className="px-7 text-[clamp(2rem,5vw,4.5rem)] leading-[1.2] font-extrabold tracking-tight whitespace-nowrap">
                  {w}
                </span>
                <span className="size-3 rotate-45 bg-lime" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div className="relative py-16 sm:py-24" aria-label={words.join(", ")}>
      <div className="-rotate-3 border-y border-lime/30 bg-lime py-4 text-ink-950 shadow-[0_0_80px_-20px_var(--color-lime)]">
        {row(false)}
      </div>
      <div className="-mt-6 rotate-2 border-y border-white/10 bg-ink-850/90 py-4 text-white/85 backdrop-blur">
        {row(true)}
      </div>
    </div>
  );
}
