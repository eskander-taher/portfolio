"use client";

import { useState } from "react";
import { Appear, Rise } from "../ui/text";
import { trackGlow } from "../ui/cursor";
import type { Dict } from "@/lib/i18n";
import { mailtoLink, site, telegramLink, whatsappLink } from "@/lib/site";

const input =
  "peer w-full rounded-2xl border border-white/10 bg-ink-950/60 px-4 pt-6 pb-2.5 text-white placeholder-transparent outline-none transition-colors focus:border-lime/70";
const label =
  "pointer-events-none absolute start-4 top-2 text-xs text-white/45 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-lime";

function Chips({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm text-white/55">{name}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            onClick={() => onChange(value === o ? "" : o)}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-all duration-300 ${value === o ? "border-lime bg-lime font-semibold text-ink-950" : "border-white/15 text-white/70 hover:border-white/40"}`}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * The close: the brief form (no backend — it opens email, Telegram or WhatsApp with
 * everything written out), every channel, and the CV for recruiters.
 */
export function Contact({
  t,
  ui,
  notify,
}: {
  t: Dict["contact"];
  ui: Dict["ui"];
  notify: (msg: string) => void;
}) {
  const [f, setF] = useState({ name: "", email: "", type: "", budget: "", message: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF((v) => ({ ...v, [k]: e.target.value }));

  const brief = () =>
    [
      `${t.name}: ${f.name}`,
      f.email && `${t.email}: ${f.email}`,
      f.type && `${t.typeLabel} ${f.type}`,
      f.budget && `${t.budgetLabel}: ${f.budget}`,
      "",
      f.message,
    ]
      .filter((l) => typeof l === "string")
      .join("\n");

  const valid = (form: HTMLFormElement | null) => !form || form.reportValidity();

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    window.location.href = mailtoLink(`${t.subject}${f.type ? ` — ${f.type}` : ""}`, brief());
  };
  const sendTelegram = async (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!valid(e.currentTarget.form)) return;
    // Telegram cannot prefill a private chat: copy the brief, then open the chat.
    try {
      await navigator.clipboard.writeText(brief());
      notify(ui.copied);
    } catch {
      // the chat still opens
    }
    window.open(telegramLink(), "_blank", "noopener,noreferrer");
  };
  const sendWhatsapp = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!valid(e.currentTarget.form)) return;
    window.open(whatsappLink(brief()), "_blank", "noopener,noreferrer");
  };
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      notify(`${ui.copied} — ${site.email}`);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const channels = [
    { label: t.channels.telegram, value: `@${site.telegram}`, href: telegramLink() },
    { label: t.channels.whatsapp, value: site.phone, href: whatsappLink() },
    { label: t.channels.github, value: "eskander-taher", href: site.socials.github },
    { label: t.channels.linkedin, value: "eskander-taher", href: site.socials.linkedin },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-28 sm:py-40">
      <div className="wrap grid gap-16 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <Appear>
            <span className="eyebrow">{t.kicker}</span>
          </Appear>
          <h2 className="mt-6 text-[clamp(3rem,7.5vw,7rem)] leading-[0.92] font-light tracking-[-0.045em]">
            {t.title.map((line, i) => (
              <Rise key={line} text={line} delay={i * 0.1} className="block" />
            ))}
          </h2>
          <Appear delay={0.2}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-white/65">{t.lead}</p>
          </Appear>

          <Appear delay={0.25}>
            <button
              type="button"
              onClick={copyEmail}
              data-cursor={ui.copyEmail}
              className="group mt-10 block max-w-full cursor-pointer text-start"
            >
              <span className="block text-xs text-white/40">{t.channels.email}</span>
              <span dir="ltr" className="mt-1 block truncate text-[clamp(1.25rem,2.6vw,2.25rem)] font-semibold tracking-tight transition-colors group-hover:text-lime">
                {site.email}
              </span>
              <span className="mt-2 block h-px w-full origin-left scale-x-0 bg-lime transition-transform duration-700 ease-expo group-hover:scale-x-100 rtl:origin-right" />
            </button>
          </Appear>

          <ul className="mt-8 grid gap-2 sm:grid-cols-2">
            {channels.map((c, i) => (
              <Appear as="li" key={c.label} delay={0.3 + i * 0.05}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-ink-850/60 px-5 py-4 transition-all duration-500 ease-expo hover:-translate-y-0.5 hover:border-lime/50"
                >
                  <span>
                    <span className="block text-xs text-white/40">{c.label}</span>
                    <span dir="ltr" className="mt-0.5 block text-sm font-medium">
                      {c.value}
                    </span>
                  </span>
                  <span aria-hidden="true" className="text-white/30 transition-colors group-hover:text-lime rtl:-scale-x-100">
                    ↗
                  </span>
                </a>
              </Appear>
            ))}
          </ul>

          <Appear delay={0.5}>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-lime/30 bg-lime/[0.06] p-6">
              <div>
                <p className="font-bold">{t.roleTitle}</p>
                <p className="mt-1 text-sm text-white/60">{t.roleText}</p>
              </div>
              <a href={site.cv} download className="btn-lime !h-11">
                <span>{ui.downloadCv}</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </Appear>
        </div>

        <Appear delay={0.15}>
          <form
            onSubmit={sendEmail}
            onPointerMove={trackGlow}
            className="glow-edge panel p-6 shadow-[0_40px_120px_-40px_rgb(0_0_0/0.9)] sm:p-10"
          >
            <h3 className="text-2xl font-bold">{t.formTitle}</h3>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="relative">
                <input id="f-name" required autoComplete="name" value={f.name} onChange={set("name")} placeholder={t.name} className={input} />
                <label htmlFor="f-name" className={label}>
                  {t.name}
                </label>
              </div>
              <div className="relative">
                <input id="f-email" type="email" autoComplete="email" value={f.email} onChange={set("email")} placeholder={t.email} className={input} />
                <label htmlFor="f-email" className={label}>
                  {t.email}
                </label>
              </div>
            </div>
            <div className="mt-7 grid gap-7">
              <Chips name={t.typeLabel} options={t.types} value={f.type} onChange={(type) => setF((v) => ({ ...v, type }))} />
              <Chips name={t.budgetLabel} options={t.budgets} value={f.budget} onChange={(budget) => setF((v) => ({ ...v, budget }))} />
              <div className="relative">
                <textarea id="f-msg" required rows={5} value={f.message} onChange={set("message")} placeholder={t.message} className={`${input} resize-none`} />
                <label htmlFor="f-msg" className={label}>
                  {t.message}
                </label>
                <p className="mt-2 text-xs text-white/35">{t.messageHint}</p>
              </div>
            </div>
            <button type="submit" className="btn-lime mt-8 w-full !h-14 text-base">
              <span>{t.sendEmail}</span>
              <span aria-hidden="true">→</span>
            </button>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <button type="button" onClick={sendTelegram} className="btn-line !h-12">
                {t.sendTelegram}
              </button>
              <button type="button" onClick={sendWhatsapp} className="btn-line !h-12">
                {t.sendWhatsapp}
              </button>
            </div>
            <p className="mt-4 text-center text-xs text-white/35">{t.note}</p>
          </form>
        </Appear>
      </div>
    </section>
  );
}
