import { dictionaries, langPath, plain, type Lang } from "./i18n";
import { site } from "./site";

/** schema.org Person + services + FAQ, matching what the page says. */
export function personJsonLd(lang: Lang) {
  const t = dictionaries[lang];
  const id = `${site.url}/#person`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": id,
        name: site.name,
        alternateName: ["Эскандер Тахер", "إسكندر طاهر"],
        jobTitle: "Founder · Full-stack & AI Engineer",
        description: t.meta.description,
        url: site.url,
        email: `mailto:${site.email}`,
        telephone: site.phoneHref.replace("tel:", ""),
        address: { "@type": "PostalAddress", addressLocality: "Moscow", addressCountry: "RU" },
        knowsLanguage: ["ar", "en", "ru"],
        knowsAbout: t.stack,
        alumniOf: t.experience.education.map((e) => ({
          "@type": "CollegeOrUniversity",
          name: e.school,
        })),
        sameAs: Object.values(site.socials),
        makesOffer: t.services.items.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.summary },
        })),
      },
      {
        "@type": "ProfilePage",
        url: new URL(langPath[lang], site.url).href,
        name: plain(t.meta.title),
        inLanguage: lang,
        mainEntity: { "@id": id },
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
