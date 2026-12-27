---
title: "ما هو CO وعلاقته بـ FI"
description: "الـ Controlling هو الرؤية الداخلية لنفس الأرقام. تعرّف على الـ Controlling Area وعلاقتها بالـ Company Codes وأهم مكونات CO."
course: sap-co-controlling
module: الأساسيات
moduleOrder: 1
order: 1
duration: 20 min
tcodes:
  - OKKP
  - OX19
  - OKEQ
lang: ar
draft: false
---

## لماذا يهم

يُعد FI القوائم القانونية: الميزانية وقائمة الدخل لكل Company Code. أما المديرون فيحتاجون إجابات أخرى: كم يكلف كل قسم، وأي منتج يحقق ربحًا، وهل التزم المصنع بالميزانية. ويجيب CO (Controlling) عن هذه الأسئلة من نفس الترحيلات. وفي S/4HANA تعيش الرؤيتان في جدول واحد هو الـ Universal Journal (ACDOCA)، فيتطابق FI وCO دائمًا.

## الأفكار الأساسية

- **الـ Controlling Area.** أعلى وحدة في CO. تجمع Company Code واحدة أو أكثر للتقارير الداخلية. ويجب أن تشترك الـ Company Codes في نفس الـ Operating chart of accounts ونفس الـ Fiscal Year Variant.
- **عملة الـ Controlling Area.** غالبًا الـ Group currency، ليرى المديرون عملة واحدة عبر الدول.
- **المكونات.** إدارة التكاليف غير المباشرة (الـ Cost centers والـ Activity types والـ Internal orders)، ورقابة تكاليف المنتج (تقديرات التكلفة والـ Production orders والـ Material Ledger)، والربحية (الـ Profit centers والـ Margin Analysis).
- **الترحيل الفعلي مقابل الإحصائي.** الترحيل الفعلي يحمل التكلفة ويمكن توزيعه أو تسويته. والإحصائي للمعلومات فقط.
- **النسخة 0.** نسخة المخطط والفعلي التي تستخدمها معظم التقارير، والنسخ الأخرى للسيناريوهات.

## في النظام

| الخطوة | أين | ماذا تفعل |
| --- | --- | --- |
| إعداد الـ Controlling Area | OKKP | العملة والـ Chart of accounts والـ Fiscal Year Variant والمكونات المفعّلة |
| ربط الـ Company Codes | OX19 أو داخل OKKP | شركة أو أكثر لكل Controlling Area |
| مراجعة النسخ | OKEQ | إعدادات المخطط والفعلي لكل سنة |
| رؤية النتيجة | أي ترحيل FI بـ Cost center | نفس المستند يعرض كائن CO |

## أخطاء شائعة

- الاعتقاد بأن CO دفاتر منفصلة. في S/4HANA يقرأ نفس سطور FI.
- وضع شركات بـ Fiscal Year Variants مختلفة في Controlling Area واحدة. النظام لن يسمح بذلك.

## تطبيق

افتح قيدًا يرحّل مصروفًا على Cost center، وابحث عن الـ Cost center والـ Profit center والـ Controlling Area في نفس السطر.
