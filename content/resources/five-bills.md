---
title: "خمس فواتير ممكن تجيك وتطبيقك ما عنده ولا مستخدم: برومبت الفحص"
description: "تطبيق ما عنده ولا مستخدم ممكن يكلفك أكثر من مية ألف دولار. هذا البرومبت يخلّي الـ AI يفحص كود تطبيقك على الخمس فواتير، ويقول لك وين المشكلة وكيف تصلحها."
date: 2026-12-04
lang: ar
tags: [security, costs, prompt]
reel: https://www.instagram.com/reel/DgfoFORAme3/
keyword: برومبت
---

## الخمس فواتير في سطر

1. **فاتورة الاستضافة من هجوم أو زيارات وهمية:** موقع ثابت على Netlify جاته فاتورة 104 ألف دولار بعد هجوم DDoS
   ([القصة ورد Netlify](https://news.ycombinator.com/item?id=39520776)).
2. **بيانات المستخدمين بدون موافقة:** نظام حماية البيانات الشخصية في السعودية، الغرامة توصل 5 مليون ريال
   ([النظام، المادة 36](https://misa.gov.sa/app/uploads/2025/08/PersonalDataProtectionLaw.pdf)).
3. **قاعدة البيانات مفتوحة بالمفتاح العام:** الـ RLS مطفي في Supabase، وأي واحد يقرا جدول المستخدمين
   ([Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security) · [CVE-2025-48757](https://nvd.nist.gov/vuln/detail/CVE-2025-48757)).
4. **رسائل واتساب لناس ما وافقوا:** ممكن رقمك ينحظر ([سياسة واتساب للأعمال](https://whatsappbusiness.com/policy/)).
5. **function تنادي نفسها:** فاتورة 72 ألف دولار في ليلة، وتنبيه الميزانية ما يوقف شي
   ([The Register](https://www.theregister.com/2020/12/10/google_cloud_over_run/)).

## البرومبت

افتح مشروعك في Claude Code أو Cursor، والصق هذا. يرد عليك بنفس اللغة اللي تكتب فيها:

```prompt
You are auditing this codebase for five ways an app with zero users can still cost its owner a fortune. Answer in the
user's language. For each item: say PASS / FAIL / NOT APPLICABLE, quote the file and line, and give the exact fix.

1. Hosting bill from traffic spikes (DDoS / bot traffic): which host and plan? Is there a hard spending cap or
   auto-pause, rate limiting, a CDN/WAF in front, and are large static files (video, audio, PDFs) served from a host
   that bills per GB? Recommend the cap setting for this host.
2. Personal data without consent: list every place we store names, phones, emails or locations. Is there a privacy
   policy page, an explicit consent checkbox before collection, and a way to delete a user's data? (Saudi PDPL, GDPR.)
3. Database exposed to the public key: if Supabase/Firebase, list every table and whether Row Level Security (or
   security rules) is enabled with real policies. Show the query an attacker could run with the anon key from the
   front-end bundle. Write the missing policies.
4. Messaging without opt-in: find any code that sends WhatsApp, SMS or email in bulk. Is there a recorded opt-in for
   every recipient, an unsubscribe path, and a send-rate limit?
5. Runaway cloud costs: find functions, triggers, webhooks, crawlers or queues that can call themselves or each other
   in a loop (a function writing to the collection that triggers it, a crawler following links forever). Check for max
   instances, timeouts, recursion guards and a budget that STOPS spending (alerts alone do not stop anything).

End with a table: item, status, risk in money, the one fix to do today.
```

## تبي أحد يفحصه لك؟

إذا طلع عندك FAIL وما تعرف تصلحه، اكتب لي من الصفحة الرئيسية.
