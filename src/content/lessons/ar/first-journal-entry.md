---
title: "أول قيد يومية لك"
description: "ترحيل G/L document بالمعاملة FB50، ومحاكاته، وقراءة النتيجة في FB03."
course: sap-fi-foundations
module: القيود اليومية
moduleOrder: 5
order: 1
duration: 20 min
tcodes:
  - FB50
  - FB03
lang: ar
cover: "/images/blog/ar-lesson-first-journal-entry-cover.jpg"
coverAlt: "غلاف درس: أول قيد يومية لك"
draft: false
---

## لماذا يهم

بعد ضبط الإعدادات والحسابات، يختبرها قيد يومية بسيط كلها مرة واحدة. فإذا رحّلت FB50 بلا مشكلات، فالأساس سليم.

## الأفكار الأساسية

- **الـ Document header.** الـ Document date (التاريخ المكتوب على المستند الأصلي)، والـ Posting date (يحدد الفترة)، والـ Company code، والـ Document type، والعملة.
- **الـ Line items.** الحساب، والمدين أو الدائن، والمبلغ، وأي حقول إلزامية مثل الـ Cost center أو النص.
- **حاكِ قبل الترحيل.** الـ Simulate تعرض المستند كاملًا، بما في ذلك السطور التلقائية مثل الضريبة، من غير حفظه.
- **الرصيد يجب أن يكون صفرًا.** الإشارة تتحول إلى الأخضر فقط عندما يساوي المدين الدائن.

## في النظام


![خطوات الدرس والـ T-codes: أول قيد يومية لك](/images/blog/ar-lesson-first-journal-entry-figure.webp)
| الخطوة | المعاملة | ماذا تفعل |
| --- | --- | --- |
| أدخل القيد | FB50 | الـ Document header، ثم سطرا المدين والدائن |
| حاكِ | FB50 > Simulate | راجع الحسابات والمبالغ |
| رحّل واعرض | FB03 | افتح الـ Document number الذي حصلت عليه |

في FB03 استخدم الـ General Ledger view (General ledger view) لترى القيد حسب الـ Ledger، والـ Entry view لتراه كما أدخله المستخدم.

## أخطاء شائعة

- الخلط بين الـ Document date والـ Posting date، مما يضع القيد في الفترة الخاطئة.
- تجاهل رسائل التحذير التي تظهر قبل الترحيل.

## تدريب

رحّل مصروفًا مدفوعًا نقدًا مع Cost center، ثم اعرضه في FB03 وابحث عن حقول ACDOCA مثل الـ Profit center التي امتلأت تلقائيًا.
