# Free resources (/community): how to add one

One resource = one markdown file. No code, no translation, no other file to touch.

## Add a resource (one step)

Create `content/resources/<slug>.md`, commit, push. The build picks it up.

- `<slug>`: lowercase latin letters, digits and dashes only (`^[a-z0-9]+(-[a-z0-9]+)*$`), e.g. `ai-app-launch-checklist`.
  It is the URL; never rename it after the reel's DM automation points to it.
- A bad file fails `pnpm build` with a message naming the file and the field.

## Final URL

```
https://eskander-taher.dev/<lang>/community/<slug>
```

- Use the resource's own `lang` in links you send (DM automation, bio): `https://eskander-taher.dev/ar/community/<slug>`.
  This is the canonical URL. The same page also works under the other languages (`/en/...`, `/ru/...`):
  the site chrome changes language, the resource body stays as written.
- Index of all resources: `https://eskander-taher.dev/<lang>/community` (newest first, filter by tag).
- Note: English uses `/en/community/...` (the home page alone lives at `/`).

## File template

```markdown
---
title: "قائمة فحص: ما الذي ينقص تطبيقك قبل الإطلاق"
description: "One or two sentences. Shown on the list, in the page intro and in link previews."
date: 2026-12-01
lang: ar
tags: [launch, checklist]
reel: https://www.instagram.com/reel/XXXXXXXXXXX/
keyword: فاحص
draft: false
---

Body in markdown.
```

## Fields

| field | required | format | notes |
|---|---|---|---|
| `title` | yes | text (quote it if it has `:`) | page title, `<h1>`, og:title |
| `description` | yes | text | list card, intro under the title, meta description |
| `date` | yes | `YYYY-MM-DD` | sort order (newest first) and the date shown |
| `lang` | yes | `ar` \| `en` \| `ru` | language the resource is written in; sets direction (RTL for `ar`) and font |
| `tags` | no | list of short latin words `[a, b]` | shown as `#tag`, used by the filter on the index |
| `reel` | no | `https://www.instagram.com/...` | adds a "Watch the reel" button |
| `keyword` | no | text | the comment word for the reel (record only, not shown) |
| `draft` | no | `true` \| `false` (default `false`) | `true` = hidden from the list and sitemap on production, page reachable but `noindex`. Shown with a "Sample" badge on previews/local |

## Body: what renders

Standard markdown + GFM.

- `## Heading` / `### Subheading` (start sections with `##`; the title is already the `<h1>`).
- Checklist: `- [ ] item` renders as a tickable box (not saved, for the reader's own run-through).
- Copyable prompt (wraps, follows Arabic/English direction, plain font):
  ````
  ```prompt
  the prompt text
  ```
  ````
- Code (left-to-right, monospace, scrolls sideways on phones, copy button): ```` ```bash ````, ```` ```ts ````, etc.
- Links: `[text](https://...)` (external links open in a new tab). Files: put them in `public/resources/<slug>/` and link `/resources/<slug>/file.pdf`.
- Tables, `> quotes`, `**bold**`, `` `inline code` ``, images `![alt](/resources/<slug>/img.png)`.

Every page automatically ends with a follow line linking to https://www.instagram.com/eskander_taher.

## Check before pushing

```
pnpm build
```

Seeds `ai-app-launch-checklist` and `ai-code-security-review-prompt` are samples (`draft: true`): replace or delete them.
Code: `lib/resources.ts` (loader + validation), `app/[lang]/community/`, `components/community/`.
