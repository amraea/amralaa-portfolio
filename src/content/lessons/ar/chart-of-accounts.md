---
title: Chart of accounts
description: الـ Operating chart of accounts والـ Group chart of accounts والـ Country chart of accounts، وما الذي يوجد على مستوى الدليل مقابل مستوى الـ Company code، وكيف تربط دليلًا بـ Company code.
course: sap-fi-foundations
module: الهيكل التنظيمي
moduleOrder: 2
order: 2
duration: 15 min
tcodes:
  - OB13
  - OB62
lang: ar
cover: "/images/blog/ar-lesson-chart-of-accounts-cover.jpg"
coverAlt: "غلاف درس: الـ Chart of accounts"
draft: false
---

## لماذا يهم

الـ Chart of accounts هو قائمة الـ G/L accounts التي يستطيع الـ Company code الترحيل عليها. وعندما تشترك عدة شركات في دليل واحد، تتطابق تقاريرها من غير حاجة إلى ربط (Mapping).

## الأفكار الأساسية

- **الـ Operating chart of accounts (Operating).** الدليل المستخدم في القيود اليومية. وكل Company code مرتبط بدليل واحد بالضبط.
- **الـ Group chart of accounts (Group).** دليل ثانٍ اختياري يُستخدم في التجميع. ويمكن لكل حساب تشغيلي أن يشير إلى حساب في الـ Group chart of accounts.
- **الـ Country chart of accounts (Country).** دليل اختياري للتقارير القانونية المحلية عندما تختلف عن الـ Operating chart of accounts.
- **مستويان للـ G/L account.** جزء الـ Chart of accounts (الرقم والاسم والـ Account type) مشترك بين كل الـ Company codes التي تستخدم الدليل. وجزء الـ Company code (العملة، وإدارة الـ Open items، والـ Field status group، ونوع المطابقة) يُضبط لكل Company code.
- **طول أرقام الحسابات.** يُضبط مرة واحدة في OB13. وتغييره لاحقًا مؤلم، فاتفق عليه مع الأعمال أولًا.

## في النظام


![خطوات الدرس والـ T-codes: الـ Chart of accounts](/images/blog/ar-lesson-chart-of-accounts-figure.webp)
| الخطوة | المعاملة | ماذا تفعل |
| --- | --- | --- |
| عرّف الدليل | OB13 | المفتاح والوصف واللغة وطول رقم الحساب |
| اربطه بالـ Company code | OB62 | الـ Operating chart of accounts، والـ Group chart of accounts أو الدولة إذا استُخدما |

## أخطاء شائعة

- إنشاء دليل لكل شركة "لتبسيط الأمور". فتحتاج تقارير المجموعة بعد ذلك إلى Mapping للأبد.
- الخلط بين مستوى الدليل ومستوى الـ Company code في الحساب عند فشل أحد القيود.

## تدريب

أنشئ Chart of accounts للـ Company code الخاص بالتدريب، واربطه في OB62. ثم تأكد أنه يظهر في OBY6.
