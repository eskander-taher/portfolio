---
title: "خمس ملفات قبل ما تعمل تطبيقك بالـ AI: الأسئلة اللي تسألها لمطوّرك"
description: "تطبيقك ممكن يكون شكله جاهز ويسرّب بيانات عملائك. هذي الخمس ملفات اللي لازم تكون مكتوبة قبل ما يستخدمه أحد، ومع كل ملف الأسئلة اللي تسألها للمطوّر، وبرومبت يكتبها لك."
date: 2026-12-11
lang: ar
tags: [security, checklist, launch, prompt]
keyword: أمان
---

تطبيقك ممكن يكون شكله جاهز… ويسرّب بيانات عملائك.
قبل ما يستخدمه أي عميل حقيقي، لازم تكون عندك خمس ملفات مكتوبة. ولو أحد يطوّر التطبيق لشركتك، اطلبها منه قبل أي شي.

## ١. قواعد الأمان
وش يقبل التطبيق من الناس، وش يرفض، وكيف كلمات السر تبقى خارج الكود.
- [ ] كل خانة يكتب فيها المستخدم: وش المسموح فيها، ووين يتم الفحص (في السيرفر، مش في الصفحة بس)؟
- [ ] وين محفوظة المفاتيح وكلمات السر (Stripe، قاعدة البيانات، الإيميل)؟ هل فيه أي مفتاح داخل الكود أو داخل الصفحة اللي تفتح في المتصفح؟
- [ ] وش يصير لو أحد كتب كود بدل نص في خانة الرسالة؟

## ٢. قواعد الدخول
مين يدخل، كم يبقى داخل، ووش يشوف كل واحد.
- [ ] كم نوع مستخدم عندنا (مالك، موظف، عميل)؟ ووش يقدر يشوف ويعدّل كل نوع؟
- [ ] لو عميل غيّر رقم في الرابط (مثلاً `/invoice/124` بدل `/invoice/123`)، هل يشوف فاتورة غيره؟
- [ ] متى يطلع المستخدم تلقائياً؟ وهل فيه حد لمحاولات كلمة السر الغلط؟

## ٣. قواعد البيانات
وش يحفظ من بيانات عملائك، كيف يعالجها، ومتى يمسحها.
- [ ] قائمة بكل معلومة نحفظها عن العميل: ليش نحتاجها؟ وهل هي مشفّرة؟
- [ ] هل نحفظ أي شي ما نحتاجه (رقم البطاقة كامل، رقم الهوية كامل)؟
- [ ] متى تنحذف البيانات؟ وكيف يطلب العميل حذف بياناته؟
- [ ] أي قانون ينطبق علينا؟ يختلف من دولة لدولة: [نظام حماية البيانات الشخصية في السعودية](https://sdaia.gov.sa)، [قانون حماية البيانات في الإمارات](https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws)، [GDPR في أوروبا](https://gdpr-info.eu/).

## ٤. خريطة التهديدات
كل باب ممكن يدخل منه أحد، وكم هو خطير، قبل أول عميل حقيقي.
- [ ] اكتب لي كل باب: صفحة الدخول، نموذج التواصل، رفع الملفات، لوحة الإدارة، وكل API.
- [ ] لكل باب: وش أسوأ شي ممكن يصير، وكيف نمنعه؟
- [ ] هل سوّينا اختبار اختراق (penetration test) قبل الإطلاق؟ وين التقرير؟

## ٥. قائمة الإطلاق
دليل إن كل حماية فوق موجودة فعلاً، مش بس مكتوبة.
- [ ] لكل ملف من الأربعة: وش الدليل؟ (مراجعة كود، تجربة دخول، فحص تشفير، تقرير اختبار الاختراق)
- [ ] مين وقّع إن التطبيق جاهز للإطلاق: المطوّر وأنت؟

## برومبت يكتب لك الخمس ملفات
افتح Claude Code أو Cursor داخل مشروع التطبيق، وانسخ هذا كامل:

```
You are a senior application security reviewer. Read this whole codebase before writing anything.
Answer in the user's language (Arabic if I write in Arabic).

Write five short documents for this app, each based ONLY on what the code really does today (quote file and line for every claim):
1. Security rules: every input the app accepts, where it is validated (server or client), and where every secret/API key is stored. Flag any key that is in the code or shipped to the browser.
2. Login rules: every role, what each role can read and change, session length, rate limits on login. Try to find one route where a user can read another user's data by changing an id.
3. Data rules: every piece of personal data stored, why, whether it is encrypted, when it is deleted, and how a user can ask for deletion.
4. Threat map: every way in (pages, forms, uploads, admin, APIs, webhooks), the worst case for each, and how it is prevented. Rank them High / Medium / Low.
5. Launch checklist: for each item above, the proof that it is built (test, review, scan). Mark anything with no proof as NOT READY.

End with the 5 most urgent fixes, as code changes. Do not change any code yet.
```

مصادر: [OWASP Cheat Sheets](https://cheatsheetseries.owasp.org/) · [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) · مستوحى من ريل [Michael Kocher](https://www.instagram.com/p/DgyH-vUpukz/).
