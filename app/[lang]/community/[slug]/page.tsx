import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dictionaries, isLang, languages } from "@/lib/i18n";
import { allResources, communityPath, dateLabel, getResource } from "@/lib/resources";
import { site } from "@/lib/site";
import { Handle, Shell } from "@/components/community/shell";
import { Prose } from "@/components/community/prose";
import { Gate } from "@/components/community/gate";

type Params = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  languages.flatMap((lang) => allResources().map((r) => ({ lang, slug: r.slug })));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  const r = getResource(slug);
  if (!isLang(lang) || !r) return {};
  // The resource lives in one language: that route is the canonical one, the others point to it.
  const canonical = communityPath(r.lang, r.slug);
  const title = `${r.title} — ${site.name}`;
  return {
    title,
    description: r.description,
    alternates: { canonical },
    robots: r.draft ? { index: false, follow: true } : undefined,
    keywords: r.tags,
    openGraph: {
      title: r.title,
      description: r.description,
      url: canonical,
      siteName: site.name,
      type: "article",
      publishedTime: r.date,
      authors: [site.name],
      tags: r.tags,
      locale: { en: "en_US", ru: "ru_RU", ar: "ar_SA" }[r.lang],
      // The community share card (app/[lang]/community/opengraph-image.tsx); file images don't reach child routes.
      images: [{ url: `${communityPath(r.lang)}/opengraph-image`, width: 1200, height: 630, alt: r.title }],
    },
    twitter: { card: "summary_large_image", title: r.title, description: r.description },
  };
}

export default async function ResourcePage({ params }: Params) {
  const { lang, slug } = await params;
  const r = getResource(slug);
  if (!isLang(lang) || !r) notFound();
  const t = dictionaries[lang];
  const c = t.community;
  const rtl = r.lang === "ar";
  const back = lang === "ar" ? "→" : "←";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: r.title,
    description: r.description,
    datePublished: r.date,
    inLanguage: r.lang,
    keywords: r.tags.join(", "),
    url: new URL(communityPath(r.lang, r.slug), site.url).href,
    author: { "@type": "Person", name: site.name, url: site.url },
    isAccessibleForFree: true,
  };

  return (
    <Shell t={t} lang={lang} slug={r.slug} follow={false}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="wrap max-w-3xl pt-4 sm:pt-10">
        <a href={communityPath(lang)} className="inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-lime">
          <span aria-hidden="true">{back}</span>
          {c.back}
        </a>

        <article lang={r.lang} dir={rtl ? "rtl" : "ltr"} className="res-lang mt-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-white/40">
            <span className="text-lime">{c.free}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={r.date}>{dateLabel(lang, r.date)}</time>
            {r.tags.map((tag) => (
              <span key={tag} className="chip !py-0.5">
                <bdi dir="ltr">#{tag}</bdi>
              </span>
            ))}
          </div>
          <h1 className="mt-5 text-[clamp(2rem,7vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance">
            {r.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-white/65">{r.description}</p>

          {r.reel && (
            <a href={r.reel} target="_blank" rel="noopener noreferrer" className="btn-line mt-7 !h-11 !px-5 !text-sm">
              <span lang={lang}>{c.fromReel}</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}

          <div className="mt-10 border-t border-white/10 pt-10">
            {r.gate ? (
              <Gate slug={r.slug} lang={r.lang} contact={`/${lang === "en" ? "" : lang}#contact`}>
                <Prose html={r.html} copy={c.copy} copied={c.copied} />
              </Gate>
            ) : <Prose html={r.html} copy={c.copy} copied={c.copied} />}
          </div>
        </article>

        <aside className="panel mt-16 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <p className="leading-relaxed text-white/70">{c.follow}</p>
          <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="btn-lime self-start !h-12 sm:shrink-0 sm:self-auto">
            <Handle text={c.followCta} />
          </a>
        </aside>
      </div>
    </Shell>
  );
}
