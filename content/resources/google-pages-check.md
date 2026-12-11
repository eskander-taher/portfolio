---
title: "كم صفحة من موقعك يشوفها Google؟ برومبت الفحص"
description: "موقعك ممكن يكون شكله تمام في المتصفح، بس Google ما يشوف إلا الصفحة الرئيسية. هذا البرومبت يفحص كل صفحة ويقول لك كم وحدة يقدر Google يقراها، وكيف تصلح الباقي."
date: 2026-12-11
lang: ar
tags: [seo, google, prompt]
keyword: صفحات
---

موقعك يمكن يكون شكله تمام في المتصفح… بس Google ما يشوف إلا الصفحة الرئيسية.
هذا اللي صار مع Brad Smith: موقع شركته الجديد على Lovable، ومية صفحة صارت عند Google صفحة وحدة، والعملاء نزلوا من ثلاثين لخمسين بالشهر… لصفر.
([منشوره](https://x.com/bradsmith/status/2124863251032735918))

## كيف تستخدمه
1. افتح Claude أو ChatGPT (أو Claude Code داخل مشروعك).
2. انسخ البرومبت تحت كما هو، وحط رابط موقعك مكان `YOUR_SITE`.
3. يعطيك جدول: كل صفحة، وهل Google يشوف محتواها أو لا، والحل.

## البرومبت (انسخه كامل)
```
You are a technical SEO auditor. My site: YOUR_SITE
Answer in the user's language (Arabic if I write in Arabic).

Goal: find out how many of my pages Google can actually read, without running JavaScript.

1. Get my page list: read YOUR_SITE/sitemap.xml (and robots.txt for the sitemap location). If there is no sitemap, list the links found on the homepage.
2. For each page (up to 30), fetch the RAW HTML the server sends (curl -sL -A "Googlebot" <url>, no JavaScript). For each page record:
   - the <title> and meta description: are they unique to that page or the same as the homepage?
   - is the page's main text (its H1 and at least one real paragraph) inside the raw HTML, or is the body only an empty <div id="root"></div> / <div id="app"></div> filled later by JavaScript?
   - the canonical tag: does it point to the page itself or to the homepage?
   - the HTTP status code.
3. Give me a table: page | status | own title? | text in raw HTML? | canonical OK? | verdict (Google sees it / Google sees an empty shell).
4. Count: "Google can read X of Y pages".
5. If pages are empty shells, the site is client-side rendered. Tell me the fix for my stack:
   - Lovable: projects created before 13 May 2026 are React + Vite (client-side). Ask Lovable: "Upgrade my app to TanStack Start so my pages render on the server and my link previews work." (docs.lovable.dev/features/upgrade-to-tanstack-start)
   - React + Vite in general: move to server-side rendering or static pre-rendering (Next.js, TanStack Start, Astro), or add pre-rendering for crawlers.
   - Every stack: one unique <title>, meta description and self-canonical per page; a sitemap with every page.
6. Last: tell me to confirm in Google Search Console → URL Inspection → "View crawled page" for 2-3 inner pages.
Do not guess: if a fetch fails, say so.
```

## تتأكد بنفسك في دقيقة
- اكتب في Google: `site:موقعك.com` وشوف كم صفحة طالعة.
- افتح أي صفحة داخلية، اضغط بالزر اليمين → View Page Source. لو ما لقيت نص الصفحة… Google كمان ما يلقاه.

---
تبغى موقع يشوفه Google كامل من أول يوم؟ كلمني على انستقرام [@eskander_taher](https://instagram.com/eskander_taher) 👋
