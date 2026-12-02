import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { Marked, type Tokens } from "marked";
import { isLang, type Lang } from "./i18n";

/**
 * Free resources: one markdown file per resource in content/resources/<slug>.md.
 * The file name is the slug. Frontmatter is checked at build time, so a bad file fails the build
 * with a message that names it. How to add one: docs/RESOURCES.md.
 */
export type Resource = {
  slug: string;
  title: string;
  description: string;
  /** YYYY-MM-DD */
  date: string;
  /** The language the resource is written in; the page renders it in that direction whatever the route. */
  lang: Lang;
  tags: string[];
  /** The Instagram reel it came from. */
  reel?: string;
  /** The word people comment to get it. */
  keyword?: string;
  /** Samples and unfinished ones: hidden from the list and sitemap on production, page noindexed. */
  draft: boolean;
  /** `gate: email`: the body opens after the reader leaves an email (saved by /api/subscribe). */
  gate: boolean;
  html: string;
};

const DIR = join(process.cwd(), "content", "resources");
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Drafts show in the list everywhere except the production deploy. */
export const showDrafts = process.env.VERCEL_ENV !== "production";

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const marked = new Marked({
  gfm: true,
  renderer: {
    // Code gets a bar with its language and a copy button. ```prompt blocks wrap and follow the text's
    // direction (Arabic prompts); everything else is left-to-right and scrolls sideways.
    code({ text, lang }: Tokens.Code) {
      const kind = (lang ?? "").trim().split(/\s+/)[0].toLowerCase();
      const prompt = kind === "prompt";
      return `<div class="res-code${prompt ? " res-prompt" : ""}" ${prompt ? 'dir="auto"' : 'dir="ltr"'}><div class="res-code-bar"><span>${escape(kind || "code")}</span><button type="button" data-copy></button></div><pre${prompt ? ' dir="auto"' : ""}><code>${escape(text)}</code></pre></div>`;
    },
    link({ href, title, tokens }: Tokens.Link) {
      const text = this.parser.parseInline(tokens);
      const external = /^https?:\/\//.test(href);
      return `<a href="${escape(href)}"${title ? ` title="${escape(title)}"` : ""}${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${text}</a>`;
    },
    // Wide tables scroll inside their own box instead of pushing the page sideways.
    table(token: Tokens.Table) {
      const cell = (c: Tokens.TableCell) => this.parser.parseInline(c.tokens);
      const head = `<tr>${token.header.map((c) => `<th>${cell(c)}</th>`).join("")}</tr>`;
      const body = token.rows.map((r) => `<tr>${r.map((c) => `<td>${cell(c)}</td>`).join("")}</tr>`).join("");
      return `<div class="res-table"><table><thead>${head}</thead><tbody>${body}</tbody></table></div>`;
    },
  },
});

function fail(file: string, msg: string): never {
  throw new Error(`content/resources/${file}: ${msg} (see docs/RESOURCES.md)`);
}

function load(file: string): Resource {
  const slug = file.replace(/\.md$/, "");
  if (!SLUG.test(slug)) fail(file, "file name must be lowercase latin letters, digits and dashes");
  const { data, content } = matter(readFileSync(join(DIR, file), "utf8"));
  const str = (k: string, required: boolean) => {
    const v = data[k];
    if (v instanceof Date) return v.toISOString().slice(0, 10);
    if (v == null || v === "") {
      if (required) fail(file, `missing "${k}"`);
      return undefined;
    }
    if (typeof v !== "string") fail(file, `"${k}" must be text`);
    return v.trim();
  };
  const date = str("date", true)!;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) fail(file, `"date" must be YYYY-MM-DD`);
  const lang = str("lang", true)!;
  if (!isLang(lang)) fail(file, `"lang" must be ar, en or ru`);
  const tags = data.tags ?? [];
  if (!Array.isArray(tags) || tags.some((t) => typeof t !== "string")) fail(file, `"tags" must be a list of words`);
  const reel = str("reel", false);
  if (reel && !/^https:\/\/(www\.)?instagram\.com\//.test(reel)) fail(file, `"reel" must be an https://www.instagram.com/... link`);
  if (!content.trim()) fail(file, "the body is empty");
  return {
    slug,
    title: str("title", true)!,
    description: str("description", true)!,
    date,
    lang,
    tags: tags.map((t: string) => t.trim()).filter(Boolean),
    reel,
    keyword: str("keyword", false),
    draft: data.draft === true,
    gate: data.gate === "email",
    html: marked.parse(content, { async: false }),
  };
}

let cache: Resource[] | undefined;

/** Every resource, newest first (drafts included). */
export function allResources(): Resource[] {
  if (!cache) {
    let files: string[] = [];
    try {
      files = readdirSync(DIR).filter((f) => f.endsWith(".md"));
    } catch {
      files = [];
    }
    cache = files.map(load).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
  }
  return cache;
}

/** What the list and the sitemap show. */
export const listedResources = () => allResources().filter((r) => showDrafts || !r.draft);

export const getResource = (slug: string) => allResources().find((r) => r.slug === slug);

export { communityPath } from "./site";

export const dateLabel = (lang: Lang, date: string) =>
  new Intl.DateTimeFormat(lang, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );
