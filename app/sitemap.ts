import type { MetadataRoute } from "next";
import { langPath, languages } from "@/lib/i18n";
import { communityPath, listedResources } from "@/lib/resources";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const alternates = {
    languages: Object.fromEntries(languages.map((l) => [l, `${site.url}${langPath[l]}`])),
  };
  const home = languages.map((l) => ({
    url: `${site.url}${langPath[l]}`,
    lastModified: new Date(),
    priority: 1,
    alternates,
  }));
  const communityAlternates = {
    languages: Object.fromEntries(languages.map((l) => [l, `${site.url}${communityPath(l)}`])),
  };
  const community = languages.map((l) => ({
    url: `${site.url}${communityPath(l)}`,
    lastModified: new Date(),
    priority: 0.8,
    alternates: communityAlternates,
  }));
  // Each resource once, at the route of the language it is written in (its canonical URL).
  const resources = listedResources()
    .filter((r) => !r.draft)
    .map((r) => ({
      url: `${site.url}${communityPath(r.lang, r.slug)}`,
      lastModified: new Date(`${r.date}T00:00:00Z`),
      priority: 0.6,
    }));
  return [...home, ...community, ...resources];
}
