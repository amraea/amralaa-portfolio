---
title: "الـ Document types والـ Number ranges"
description: "ماذا يعني الحرفان أعلى كل مستند في FI، وكيف يرقّم SAP المستندات لكل Company code ولكل سنة."
course: sap-fi-foundations
module: إعدادات الـ General Ledger
moduleOrder: 3
order: 2
duration: 15 min
tcodes:
  - OBA7
  - FBN1
lang: ar
cover: "/images/blog/ar-lesson-document-types-and-number-ranges-cover.jpg"
coverAlt: "غلاف درس: الـ Document types والـ Number ranges"
draft: false
---

## لماذا يهم

الـ Document type يخبرك ويخبر المراجعين بنوع حدث الأعمال الذي أنشأ القيد. وهو أيضًا يتحكم في الحسابات التي يمكن الترحيل عليها والـ Number range الذي يأخذ منه المستند رقمه.

## الأفكار الأساسية

- **الـ Document types الشائعة.** SA G/L posting، وKR فاتورة مورد، وKZ سداد لمورد، وDR فاتورة عميل، وDZ تحصيل من عميل، وAA قيد أصول. أما WE وRE فيأتيان من اللوجستيات (الـ Goods receipt والـ Invoice receipt).
- **الـ Account types المسموح بها.** كل Document type يسمح ببعض الـ Account types: A الأصول، وD العملاء، وK الموردون، وM المواد، وS الـ G/L accounts. والنوع KR لا يسمح بسطور العملاء.
- **الـ Number ranges.** كل Document type يشير إلى مفتاح نطاق ترقيم. والنطاقات تُعرَّف لكل Company code ولكل سنة مالية، فتحتاج نهاية السنة إلى فترات (Intervals) جديدة أو نطاق صالح لكل السنوات (السنة 9999).
- **الترقيم الداخلي مقابل الخارجي.** الداخلي يعني أن SAP يعطي الرقم. والخارجي يعني أن المستخدم يكتبه، ويُستخدم أساسًا للمستندات القادمة من أنظمة خارجية.

## في النظام


![خطوات الدرس والـ T-codes: الـ Document types والـ Number ranges](/images/blog/ar-lesson-document-types-and-number-ranges-figure.webp)
| الخطوة | المعاملة | ماذا تفعل |
| --- | --- | --- |
| راجع الـ Document types | OBA7 | راجع مفتاح الـ Number range والـ Account types المسموح بها |
| اضبط الـ Number ranges | FBN1 | الفترات لكل Company code ولكل سنة |

## أخطاء شائعة

- نسيان إنشاء نطاقات ترقيم للسنة الجديدة، فيفشل أول قيد في يناير.
- استخدام SA لكل شيء. فتصبح التقارير حسب الـ Document type بلا فائدة.

## تدريب

في FBN1، تأكد أن الـ Company code الخاص بك له فترات للسنة الحالية في النطاقات التي وراء SA وKR وDR.
