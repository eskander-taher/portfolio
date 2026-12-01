---
title: "Pre-launch audit: can anyone download every user?"
description: "Two copy-paste prompts (a finder and a doubter) and the 5 checks that catch the most common AI-built app leak: an API that never asks who is calling."
date: 2026-12-01
lang: en
tags: [prompt, security, checklist, launch]
keyword: AUDIT
draft: false
---

Your AI builds what you ask for. Ask for "an app that works" and you get one that works for everyone, strangers included.
In March 2025 a researcher scanned 1,645 apps built with Lovable: 170 of them (about 1 in 10) exposed data to anyone, with no login ([CVE-2025-48757](https://mattpalmer.io/posts/statement-on-CVE-2025-48757/), disputed by Lovable).

Run this before launch. It takes about 30 minutes: 2 prompts, then 5 checks you do by hand.

## Step 1: the finder prompt

Paste it into the chat (or coding agent) that has your whole project open.

```prompt
You are a security tester, not the author of this code. Assume an attacker is using this app today.

Map the app first:
1. List every API route, server action, edge function and database table the frontend can reach.
2. For each one, write: who is allowed to call it, where in the code that is enforced (file and line), and what happens if a logged-out user calls it.

Then hunt, and for every finding give: the file and line, the exact request an attacker would send (method, URL, body), what they get back, and the fix as a code change.

Look specifically for:
- Routes that return data without checking the session.
- Routes that take an id (user, order, file, invoice) and return the object without checking it belongs to the caller.
- Tables without row-level security, or with policies like "using (true)".
- Secret keys, service-role keys or admin tokens anywhere in code that runs in the browser.
- List endpoints with no page size limit and no rate limit.
- Admin pages or routes protected only by hiding the button.

Rank the findings from "anyone on the internet can do this" to "needs a logged-in user". Do not fix anything yet.
```

## Step 2: the doubter prompt

The model that wrote the code is bad at grading its own homework. Open a **new chat** (or a different model), paste the findings, and ask it to prove each one wrong.

```prompt
Below is a list of security findings for my app. Your job is to try to disprove each one.

For every finding:
1. Read the code it points to and anything that runs before it (middleware, guards, RLS policies, API gateway).
2. Say CONFIRMED only if you can write the exact request that reproduces it. Otherwise say REJECTED and explain what blocks it.
3. For confirmed ones, write a test that fails today and passes after the fix.

Then list anything the first review missed in these areas: authentication on every route, object ownership (changing an id), row-level security, keys in the client, rate limits.

Findings:
[paste the finder's output here]
```

Fix the confirmed ones first, then run both prompts again: one pass rarely finds everything.

## Step 3: the 5 checks (by hand, no AI needed)

- [ ] **1. Every route asks who is calling.** Log out. Open your app's network tab (F12 → Network), copy any request that loads data, and open it in a private window. Expected: `401` or an empty result, never real data.
- [ ] **2. Row-level security on every table.** On Supabase: Dashboard → Advisors → **Security Advisor**. Any table flagged *RLS disabled in public* is readable and writable by anyone with your project URL. Enable RLS, then add policies.
- [ ] **3. Change the id.** Log in as test user A. Find a request with an id in it (`/api/users?id=2`, `/orders/2`). Change `2` to an id that belongs to user B. Expected: `403` or `404`. If you see B's data, so can everyone.
- [ ] **4. No secret keys in the browser.** Search your built frontend for keys that bypass your rules.
- [ ] **5. Rate limits.** Login, sign-up, password reset and every list endpoint need a limit, so nobody can loop through all your users in a minute.

### Commands for checks 1, 3 and 4

```bash
# 1. Logged out: should NOT return user data
curl -i https://your-app.com/api/users

# 3. Logged in as user A, asking for user B's record: should be 403 or 404
curl -i -H "Authorization: Bearer <USER_A_TOKEN>" "https://your-app.com/api/users?id=<USER_B_ID>"

# 4. Look for secret keys in the built frontend (Next.js shown; use dist/ for Vite)
grep -rnE "service_role|sk_live_|SUPABASE_SERVICE|SECRET_KEY|PRIVATE_KEY" .next/static 2>/dev/null
```

### The fixes, in one place

```sql
-- Supabase / Postgres: turn RLS on, then let users read only their own row
alter table public.profiles enable row level security;

create policy "Users read their own profile"
on public.profiles for select
to authenticated
using ( (select auth.uid()) = id );
```

```ts
// Any API route: check the session AND that the object belongs to the caller
const user = await getSessionUser(req);           // your auth helper
if (!user) return new Response("Unauthorized", { status: 401 });

const order = await db.order.findUnique({ where: { id: params.id } });
if (!order || order.userId !== user.id) {
  return new Response("Not found", { status: 404 }); // don't reveal it exists
}
return Response.json(order);
```

## Sources

- OWASP API Security Top 10 (2023), #1 [Broken Object Level Authorization](https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization): attackers change the id of an object sent in the request.
- Supabase: [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security) ("Enable RLS on every table in an exposed schema"; secret keys bypass RLS, "keep it server-side") and [Security Advisor](https://supabase.com/docs/guides/database/database-advisors) (lint `0013_rls_disabled_in_public`).
- [CVE-2025-48757](https://nvd.nist.gov/vuln/detail/CVE-2025-48757) and the [researcher's statement](https://mattpalmer.io/posts/statement-on-CVE-2025-48757/).
