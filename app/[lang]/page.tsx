import { existsSync } from "node:fs";
import { join } from "node:path";
import { dictionaries, isLang, type Lang } from "@/lib/i18n";
import { projects } from "@/lib/projects";
import { personJsonLd } from "@/lib/seo";
import { Site } from "@/components/site";

// Which projects have a screenshot in public/work (run `pnpm shots` to refresh them).
const images = Object.fromEntries(
  projects.map((p) => [p.id, existsSync(join(process.cwd(), "public", p.image))]),
);

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const l: Lang = isLang(lang) ? lang : "en";
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd(l)).replace(/</g, "\\u003c"),
        }}
      />
      <Site lang={l} t={dictionaries[l]} images={images} />
    </>
  );
}
