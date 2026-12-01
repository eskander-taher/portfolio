export const languages = ["en", "ru", "ar"] as const;
export type Lang = (typeof languages)[number];

export const langPath: Record<Lang, string> = { en: "/", ru: "/ru", ar: "/ar" };
export const langName: Record<Lang, string> = { en: "English", ru: "Русский", ar: "العربية" };
export const langShort: Record<Lang, string> = { en: "EN", ru: "RU", ar: "ع" };

export const isLang = (v: string): v is Lang => (languages as readonly string[]).includes(v);

/** Section ids, in page order. The particle world changes shape per section. */
export type SectionId =
  | "top"
  | "services"
  | "work"
  | "ventures"
  | "impact"
  | "lab"
  | "skills"
  | "experience"
  | "writing"
  | "why"
  | "process"
  | "faq"
  | "contact";

/** The words about one project; its name, links and stack live in lib/projects.ts. */
export type ProjectText = { kind: string; summary: string; built: string[] };

/** The words about one venture; its name, year, link and numbers live in lib/ventures.ts. */
export type VentureText = { kind: string; role: string; status: string; summary: string; stats: string[]; points: string[] };

/**
 * Every word on the page, per language. Headlines mark their heavy words with *stars*.
 */
export type Dict = {
  meta: { title: string; description: string };
  nav: Record<Exclude<SectionId, "top">, string> & { home: string; menu: string; close: string; community: string };
  ui: {
    hire: string;
    available: string;
    localTime: string;
    copyEmail: string;
    copied: string;
    downloadCv: string;
    palette: string;
    language: string;
    scroll: string;
    visit: string;
    skip: string;
    sound: string;
    soundHint: string;
  };
  boot: string[];
  hero: {
    kicker: string;
    first: string;
    last: string;
    roles: string[];
    title: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    facts: string[];
  };
  stack: string[];
  services: {
    kicker: string;
    title: string;
    lead: string;
    items: { title: string; summary: string; points: string[]; tags: string[] }[];
  };
  work: {
    kicker: string;
    title: string;
    lead: string;
    built: string;
    items: Record<string, ProjectText>;
    moreTitle: string;
    more: string[];
  };
  ventures: {
    kicker: string;
    title: string;
    lead: string;
    since: string;
    visit: string;
    items: Record<string, VentureText>;
  };
  impact: {
    kicker: string;
    title: string;
    items: { value: number; prefix?: string; suffix: string; label: string; context: string }[];
  };
  lab: {
    kicker: string;
    title: string;
    lead: string;
    steps: string[];
    chatTitle: string;
    user: string;
    toolSearch: string;
    toolSearchResult: string;
    toolBook: string;
    toolBookResult: string;
    reply: string;
    live: string;
    input: string;
  };
  skills: {
    kicker: string;
    title: string;
    lead: string;
    /** Names for levels 1–4. */
    levels: string[];
    groups: Record<string, string>;
    /** Translations of skill names; anything missing shows as written in lib/skills.ts. */
    names: Record<string, string>;
    certsTitle: string;
    certs: string[];
  };
  experience: {
    kicker: string;
    title: string;
    now: string;
    jobs: { period: string; company: string; role: string; points: string[] }[];
    educationTitle: string;
    education: { period: string; school: string; degree: string; note: string }[];
    languagesTitle: string;
    languages: string[];
    extrasTitle: string;
    extras: string[];
  };
  writing: {
    kicker: string;
    title: string;
    lead: string;
    openTitle: string;
    open: { name: string; text: string; meta: string }[];
    postsTitle: string;
    posts: { title: string; where: string; year: string }[];
    talksTitle: string;
    talks: { title: string; event: string; year: string }[];
  };
  why: { kicker: string; title: string; items: string[] };
  process: {
    kicker: string;
    title: string;
    lead: string;
    steps: { title: string; text: string; time: string }[];
  };
  interlude: { kicker: string; line: string; sub: string };
  faq: { kicker: string; title: string; items: { q: string; a: string }[] };
  contact: {
    kicker: string;
    title: string[];
    lead: string;
    formTitle: string;
    name: string;
    email: string;
    typeLabel: string;
    types: string[];
    budgetLabel: string;
    budgets: string[];
    message: string;
    messageHint: string;
    sendEmail: string;
    sendTelegram: string;
    sendWhatsapp: string;
    note: string;
    subject: string;
    channels: { email: string; telegram: string; whatsapp: string; github: string; linkedin: string };
    roleTitle: string;
    roleText: string;
  };
  footer: { tagline: string; rights: string; top: string; madeWith: string };
  /** The free-resources pages (/[lang]/community). */
  community: {
    title: string;
    lead: string;
    metaTitle: string;
    metaDescription: string;
    all: string;
    empty: string;
    back: string;
    fromReel: string;
    follow: string;
    followCta: string;
    copy: string;
    copied: string;
    sample: string;
    free: string;
  };
  palette: {
    placeholder: string;
    sections: string;
    actions: string;
    empty: string;
    copyEmail: string;
    telegram: string;
    whatsapp: string;
    cv: string;
    github: string;
    hint: string;
  };
};
