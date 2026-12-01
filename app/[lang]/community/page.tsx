import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dictionaries, isLang, languages } from "@/lib/i18n";
import { communityPath, dateLabel, listedResources } from "@/lib/resources";
import { site } from "@/lib/site";
import { Shell, Title } from "@/components/community/shell";
import { ResourceList } from "@/components/community/list";

type Params = { params: Promise<{ lang: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => languages.map((lang) => ({ lang }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = dictionaries[lang].community;
  const url = communityPath(lang);
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(languages.map((l) => [l, communityPath(l)])), "x-default": communityPath("en") },
    },
    openGraph: { title: t.metaTitle, description: t.metaDescription, url, siteName: site.name, type: "website" },
    twitter: { card: "summary_large_image", title: t.metaTitle, description: t.metaDescription },
  };
}

export default async function CommunityPage({ params }: Params) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dictionaries[lang];
  const c = t.community;
  const items = listedResources().map((r) => ({
    slug: r.slug,
    href: communityPath(lang, r.slug),
    title: r.title,
    description: r.description,
    date: r.date,
    dateLabel: dateLabel(lang, r.date),
    lang: r.lang,
    tags: r.tags,
    reel: r.reel,
    draft: r.draft,
  }));

  return (
    <Shell t={t} lang={lang}>
      <div className="wrap max-w-5xl pt-8 sm:pt-14">
        <p className="eyebrow">{t.nav.community}</p>
        <Title text={c.title} className="mt-5" />
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/60">{c.lead}</p>
        <ResourceList
          items={items}
          labels={{ all: c.all, empty: c.empty, fromReel: c.fromReel, sample: c.sample, free: c.free }}
        />
      </div>
    </Shell>
  );
}
