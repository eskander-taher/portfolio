import type { MetadataRoute } from "next";
import { langPath, languages } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const alternates = {
    languages: Object.fromEntries(languages.map((l) => [l, `${site.url}${langPath[l]}`])),
  };
  return languages.map((l) => ({
    url: `${site.url}${langPath[l]}`,
    lastModified: new Date(),
    priority: 1,
    alternates,
  }));
}
