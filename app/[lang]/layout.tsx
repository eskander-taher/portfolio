import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { JetBrains_Mono, Manrope, Readex_Pro } from "next/font/google";
import { dictionaries, isLang, langPath, languages } from "@/lib/i18n";
import { site } from "@/lib/site";
import "../globals.css";

const body = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-body",
  display: "swap",
});
const arabic = Readex_Pro({
  subsets: ["arabic", "latin"],
  variable: "--font-arabic",
  display: "swap",
});
const code = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  variable: "--font-code",
  display: "swap",
});

export const dynamicParams = false;
export const generateStaticParams = () => languages.map((lang) => ({ lang }));

export const viewport: Viewport = { themeColor: "#080a08", colorScheme: "dark" };

const ogLocale = { en: "en_US", ru: "ru_RU", ar: "ar_SA" } as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { title, description } = dictionaries[lang].meta;
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    authors: [{ name: site.name, url: site.url }],
    alternates: {
      canonical: langPath[lang],
      languages: { en: langPath.en, ru: langPath.ru, ar: langPath.ar, "x-default": langPath.en },
    },
    openGraph: {
      title,
      description,
      url: langPath[lang],
      siteName: site.name,
      locale: ogLocale[lang],
      type: "profile",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={`${body.variable} ${arabic.variable} ${code.variable}`}
      style={{ background: "#080a08" }}
    >
      <body className="antialiased">
        {children}
        <div className="noise" aria-hidden="true" />
      </body>
    </html>
  );
}
