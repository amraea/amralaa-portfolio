---
title: "المدفوعات الصادرة والـ Payment run"
description: "سداد الموردين واحدًا تلو الآخر بالمعاملة F-53، وسداد كثيرين مرة واحدة بالـ Automatic payment program F110."
course: sap-fi-subledgers-and-closing
module: الحسابات الدائنة
moduleOrder: 2
order: 2
duration: 25 min
tcodes:
  - F-53
  - F110
  - FBZP
lang: ar
cover: "/images/blog/ar-lesson-outgoing-payments-cover.jpg"
coverAlt: "غلاف درس: المدفوعات الصادرة والـ Payment run"
draft: false
---

## لماذا يهم

أن تسدد للمورد الصحيح المبلغ الصحيح في اليوم الصحيح من أكثر مهام المالية ظهورًا. والـ Payment run يفعل ذلك على نطاق واسع ومع ضوابط.

## الأفكار الأساسية

- **السداد اليدوي (F-53).** اختر الحساب البنكي والمورد والـ Open items التي ستسويها. مناسب للمدفوعات الفردية.
- **الـ Automatic payment program (F110).** يختار البنود المستحقة حسب تاريخ التشغيل والـ Company code والـ Payment method والمورد، ويقترح المدفوعات، ويسمح لك بتعديل الاقتراح، ثم يرحّل وينشئ الـ Payment media.
- **الإعداد في FBZP.** كل الـ Company codes، والـ Company codes الدافعة، والـ Payment methods لكل دولة ولكل Company code، والـ Bank determination (ترتيب الـ House banks والمبالغ المتاحة).
- **الاقتراح قبل التشغيل.** راجع الاقتراح والـ Exception list دائمًا. البنود الموقوفة أو الناقصة تظهر هناك مع السبب.

## في النظام


![خطوات الدرس والـ T-codes: المدفوعات الصادرة والـ Payment run](/images/blog/ar-lesson-outgoing-payments-figure.webp)
| الخطوة | المعاملة | ماذا تفعل |
| --- | --- | --- |
| اضبط الإعدادات | FBZP | الـ Payment methods والـ Bank determination |
| سدّد لمورد واحد | F-53 | البنك والمبلغ واختيار الـ Open items |
| شغّل المدفوعات | F110 | المعاملات، والاقتراح، والتعديل، والـ Payment run، والطباعة أو ملف DME |

## أخطاء شائعة

- غياب الـ Payment method على المورد أو الفاتورة، فلا يظهر البند في الاقتراح أبدًا.
- عدم كفاية المبلغ المتاح في الـ Bank determination.

## تدريب

شغّل F110 لمورد الاختبار الخاص بك: أنشئ المعاملات، وشغّل الاقتراح، واقرأ السجل (Log)، ثم شغّل السداد.
