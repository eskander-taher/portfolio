// Contact details and profiles in one place. Everything on the page reads from here.
export const site = {
  url: "https://eskander-taher.dev",
  name: "Eskander Taher",
  email: "eskander.alshaibany@gmail.com",
  phone: "+7 987 107 11 69",
  phoneHref: "tel:+79871071169",
  whatsapp: "79871071169",
  telegram: "eskandertaher",
  cv: "/cv/Eskander-Taher-CV.pdf",
  timeZone: "Europe/Moscow",
  socials: {
    github: "https://github.com/eskander-taher",
    linkedin: "https://www.linkedin.com/in/eskander-taher",
    instagram: "https://www.instagram.com/eskander_taher",
  },
};

export const telegramLink = () => `https://t.me/${site.telegram}`;

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function mailtoLink(subject: string, body: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** The free-resources pages: /<lang>/community and /<lang>/community/<slug>. */
export const communityPath = (lang: string, slug?: string) => `/${lang}/community${slug ? `/${slug}` : ""}`;
