---
title: "خلّ Claude يراقب سعر تذكرتك كل صباح"
description: "مهمة مجدولة في Claude تبحث عن سعر رحلتك كل يوم، وترسلك إيميل بس لما ينزل تحت ميزانيتك. البرومبت كامل وطريقة التشغيل والحدود بصراحة."
date: 2026-12-16
lang: ar
tags: [claude, automation, travel, prompt]
keyword: تذكرة
---

**وش هو؟** مهمة مجدولة (Scheduled task) في Claude: تكتبها مرة وحدة، وكل صباح Claude يبحث عن سعر رحلتك بنفسه. إذا السعر فوق ميزانيتك ما يزعجك، وإذا نزل تحتها يرسلك إيميل فيه السعر والرابط.

**تحتاج**
- اشتراك Claude مدفوع (Pro أو Max أو Team أو Enterprise). المهام المجدولة موجودة في كل الاشتراكات المدفوعة.
- ربط Gmail في Claude (Gmail connector): يقدر يقرأ ويكتب ويرسل إيميل.

**الخطوات**
1. اربط Gmail: افتح https://claude.ai/customize/connectors ← Gmail ← Connect، وسجّل دخول بحساب Google.
2. افتح https://claude.ai/scheduled-task ← New task ← Set up manually.
3. الاسم: «مراقبة سعر التذكرة». والتكرار: Daily، الساعة ٧ الصبح (أو أي وقت تحبه).
4. لا تختار مجلد (folder): هكذا المهمة تشتغل في الـ cloud حتى لو لابتوبك مقفل.
5. الصق البرومبت تحت في خانة الـ prompt، وغيّر اللي بين [ ] لرحلتك.
6. أول مرة يطلب إذن إرسال الإيميل: اختر «Allow for all scheduled runs» عشان يرسل بدون ما يسألك (أو خلّها Manual وتوافق كل مرة).
7. اضغط «Run now» مرة وحدة وتأكد إن كل شي شغّال.

**البرومبت (انسخه كامل)**
```
Every run, check round-trip economy fares for this trip:
- From: [Riyadh (RUH)]   To: [Baku (GYD)]
- Leave between [2027-01-10] and [2027-01-14], return after [5-7] nights
- Passengers: [1 adult]
- My budget: [2000 SAR] total per person

Steps:
1. Search the web for current fares on this route and dates (Google Flights, Skyscanner, Kayak, and the airlines that fly it). Note the cheapest fare you can verify, the airline, the dates and the link.
2. If the cheapest verified fare is BELOW my budget, send me one email with Gmail to [my-email@gmail.com]:
   - Subject: "Price dropped: [RUH → GYD] [price]"
   - Body (in Arabic): the price, airline, dates, the direct link, and one line: "Check the final price on the airline's own site before you pay."
3. If no fare is below my budget, do NOT send any email. Just end the run with a one-line summary.
4. Never book or pay for anything. Never invent a price: if you can't verify a fare from a page, skip it.
Answer in Arabic.
```

**انتبه (بصراحة)**
- السعر يجيبه من صفحات الويب العامة، وممكن يتغيّر أو يكون قديم شوي. الحجز والتأكيد دايماً من موقع الطيران نفسه.
- المهام في الـ cloud ممكن تبدأ بعد الوقت المحدد بدقايق.
- كل تشغيل يبدأ من الصفر، فكل التفاصيل لازم تكون في البرومبت.

المصادر: https://claude.com/docs/cowork/scheduled-tasks · https://claude.com/docs/connectors/google/gmail

تريد تطبيقك أو موقعك يتعمل لك من الصفر؟ راسلني على eskander-taher.dev
