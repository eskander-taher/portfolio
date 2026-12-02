"use client";
// `gate: email` resources: the reader leaves an email, then the body opens (remembered on this device).
// The body renders only after the email is saved (remembered on this device); the email goes to /api/subscribe.
import { useState, useSyncExternalStore } from "react";

const noop = () => () => {};

const T = {
  en: { h: "Get it free", p: "Leave your email and the resource opens right here. I'll also send you the next free ones. Unsubscribe anytime.", ph: "you@email.com", b: "Open the resource", busy: "Opening…", err: "Something went wrong. Try again.", built: "Want this built into your app?", cta: "Tell me about your project" },
  ar: { h: "خذه مجانًا", p: "اكتب إيميلك ويفتح لك المصدر هنا. وبرسل لك الجديد المجاني أول بأول. تقدر تلغي متى ما تبي.", ph: "you@email.com", b: "افتح المصدر", busy: "لحظة…", err: "صار خطأ. جرّب مرة ثانية.", built: "تبي هذا مبني في تطبيقك؟", cta: "كلّمني عن مشروعك" },
  ru: { h: "Получить бесплатно", p: "Оставьте email, и материал откроется здесь. Пришлю и следующие бесплатные. Отписаться можно в любой момент.", ph: "you@email.com", b: "Открыть", busy: "Открываю…", err: "Что-то пошло не так. Попробуйте ещё раз.", built: "Хотите это в своём приложении?", cta: "Расскажите о проекте" },
} as const;

export function Gate({ slug, lang, contact, children }: { slug: string; lang: "en" | "ar" | "ru"; contact: string; children: React.ReactNode }) {
  const t = T[lang];
  const [opened, setOpen] = useState(false);
  // opened before on this device (read on the client only, so the server and the first render agree)
  const saved = useSyncExternalStore(noop, () => { try { return !!localStorage.getItem(`res:${slug}`); } catch { return false; } }, () => false);
  const open = opened || saved;
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"" | "busy" | "error">("");
  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); if (state === "busy") return; setState("busy");
    const hp = (new FormData(e.currentTarget).get("company") as string) || "";
    try {
      const r = await fetch("/api/subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, slug, lang, company: hp }) });
      if (!r.ok) throw new Error(String(r.status));
      try { localStorage.setItem(`res:${slug}`, "1"); } catch {}
      setOpen(true); setState("");
    } catch { setState("error"); }
  };
  if (open) return (
    <>
      {children}
      <aside className="panel mt-12 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-lg text-white/80">{t.built}</p>
        <a href={contact} className="btn-lime self-start !h-12 sm:self-auto">{t.cta}</a>
      </aside>
    </>);
  return (
    <form onSubmit={send} className="panel p-6 sm:p-8">
      <h2 className="text-2xl font-semibold">{t.h}</h2>
      <p className="mt-2 leading-relaxed text-white/65">{t.p}</p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.ph} dir="ltr" autoComplete="email"
          className="h-12 flex-1 rounded-xl border border-white/15 bg-white/5 px-4 text-white outline-none focus:border-lime" />
        <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <button type="submit" disabled={state === "busy"} className="btn-lime !h-12 disabled:opacity-60">{state === "busy" ? t.busy : t.b}</button>
      </div>
      {state === "error" && <p className="mt-3 text-sm text-red-400">{t.err}</p>}
    </form>);
}
