---
title: "قبل ما ترفع تطبيقك على App Store: قائمة فحص حذف الحساب"
description: "أبل ترفض أي تطبيق فيه تسجيل حساب بدون حذف الحساب من داخل التطبيق. هذه القائمة، مع برومبت جاهز يخلّي الـ AI يضيف الحذف صح."
date: 2026-12-03
lang: ar
tags: [app-store, launch, checklist]
keyword: أبل
---

## القاعدة في سطر

إرشادات أبل للمراجعة، البند **5.1.1(v)**: إذا تطبيقك فيه إنشاء حساب، لازم يكون فيه **حذف الحساب من داخل التطبيق**
([App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)).

## قائمة الفحص (قبل ما ترفع)

- [ ] **زر حذف الحساب داخل التطبيق**، وسهل تلقاه (عادةً في الإعدادات أو صفحة الحساب).
- [ ] **حذف حقيقي، مش تعطيل.** أبل تقول إن التعطيل المؤقت بس ما يكفي.
- [ ] **يحذف الحساب والبيانات المرتبطة فيه** (إلا اللي القانون يطلب تحتفظ فيه، وقول هذا للمستخدم).
- [ ] **بدون "راسلنا على الإيميل"** أو اتصال أو محادثة دعم، إلا إذا تطبيقك في مجال منظّم (بنوك، صحة…).
- [ ] **رابط للموقع مسموح** بس إذا يودّي مباشرة للصفحة اللي يكمل منها الحذف، مش لصفحة عامة.
- [ ] **أكّد قبل الحذف** (رسالة "متأكد؟") وقول للمستخدم كم ياخذ الحذف إذا مش فوري.
- [ ] **إذا عنده اشتراك من أبل:** قول له إن الحذف ما يلغي الاشتراك، وورّه كيف يلغيه.
- [ ] **جرّبه بنفسك** على حساب تجريبي قبل ما ترسل للمراجعة.

المصدر: صفحة أبل [Offering account deletion in your app](https://developer.apple.com/support/offering-account-deletion-in-your-app/).

## برومبت جاهز: خلّ الـ AI يضيفه صح

الصقه في Claude أو ChatGPT أو Cursor داخل مشروعك:

```prompt
Add in-app account deletion to this app so it passes App Store Review Guideline 5.1.1(v).
Requirements:
1. A clearly labelled "Delete account" action in Settings/Account, reachable in 2 taps.
2. A confirmation step that explains what is deleted and how long it takes.
3. Server side: delete the user's account record and associated personal data (keep only what law requires; list it).
   Revoke sessions and tokens. Do not just set a "disabled" flag.
4. If the user has an Apple subscription, tell them deletion does not cancel it and link to Apple's manage-subscriptions page.
5. If Sign in with Apple is used, revoke the Apple token via Apple's REST API.
6. Add tests for the endpoint and the UI flow. Answer me in the same language I write in.
```

## تريدني أعمله لك؟

إذا تطبيقك جاهز وتريد تتأكد إنه يعدّي مراجعة أبل من أول مرة، اكتب لي من الصفحة الرئيسية.
