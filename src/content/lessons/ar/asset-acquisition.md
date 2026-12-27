---
title: "إنشاء الأصول واقتناؤها"
description: "إنشاء Asset master record ورسملته، مع مورد أو بدونه."
course: sap-fi-subledgers-and-closing
module: الـ Asset Accounting
moduleOrder: 5
order: 2
duration: 20 min
tcodes:
  - AS01
  - F-90
  - ABZON
  - AW01N
lang: ar
cover: "/images/blog/ar-lesson-asset-acquisition-cover.jpg"
coverAlt: "غلاف درس: إنشاء الأصول واقتناؤها"
draft: false
---

## دورة الأصل: اقتناء مباشر أو إنشاء

<figure class="learning-flow" style="margin:1.5rem 0">
<svg viewBox="0 0 495 183" role="img" aria-labelledby="asset-acquisition-ar-flowtitle" width="495" height="183" style="display:block;width:min(100%, 495px);height:auto;font-family:system-ui,sans-serif" xmlns="http://www.w3.org/2000/svg"><title id="asset-acquisition-ar-flowtitle">دورة الأصل: اقتناء مباشر أو إنشاء: موافقة الأعمال، اقتناء أو إنشاء، جاهز للاستخدام، إهلاك ثم استبعاد</title><defs><marker id="asset-acquisition-ar-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth"><path d="M0 0L7 3.5L0 7z" fill="#28596a"/></marker></defs><path d="M260 45H235" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#asset-acquisition-ar-arrow)"/><path d="M122 77V105" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#asset-acquisition-ar-arrow)"/><path d="M232 138H260" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#asset-acquisition-ar-arrow)"/><g><rect x="263" y="15" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="51" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">موافقة الأعمال</text><circle cx="279" cy="27" r="8" fill="#28596a"/><text x="279" y="31" fill="#fff" font-size="10" text-anchor="middle">1</text></g><g><rect x="15" y="15" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="51" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">اقتناء أو إنشاء</text><circle cx="31" cy="27" r="8" fill="#28596a"/><text x="31" y="31" fill="#fff" font-size="10" text-anchor="middle">2</text></g><g><rect x="15" y="108" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="144" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">جاهز للاستخدام</text><circle cx="31" cy="120" r="8" fill="#28596a"/><text x="31" y="124" fill="#fff" font-size="10" text-anchor="middle">3</text></g><g><rect x="263" y="108" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="144" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">إهلاك ثم استبعاد</text><circle cx="279" cy="120" r="8" fill="#28596a"/><text x="279" y="124" fill="#fff" font-size="10" text-anchor="middle">4</text></g></svg>
<figcaption>1. موافقة الأعمال · 2. اقتناء أو إنشاء · 3. جاهز للاستخدام · 4. إهلاك ثم استبعاد</figcaption>
</figure>

لو الوحدة جاهزة للاستخدام، الاقتناء المعتمد بيسجّل الأصل من غير AuC. لو معدات تحت الإنشاء، التكلفة المؤهلة بتتجمع على AuC وتتسوّى على الأصل النهائي حسب القاعدة المعتمدة. الاستبعاد أو النقل حدث مستقل بعد كده. تاريخ الرسملة وبداية الإهلاك والـ Posting date ممكن يختلفوا حسب السياسة والإعداد.

| مثال مبسّط من غير ضريبة | مدين جنيه | دائن جنيه |
| --- | ---: | ---: |
| تكلفة إنشاء مؤهلة | Asset under construction 24,000 | الحساب المقابل المعتمد 24,000 |
| تسوية كامل التكلفة عند الجاهزية | أصل مكتمل 24,000 | Asset under construction 24,000 |
| أول فترة ينطبق عليها الإهلاك | مصروف إهلاك 400 | مجمع إهلاك 400 |

**تشخيص:** لو باقي 4,000 على AuC راجع المرسِل والمستقبِل ونسبة التسوية وسجل التشغيل؛ ما تفترضش إن كل التكلفة مؤهلة. **تمرين:** اذكر الدليل اللي يفرق بين تكلفة إنشاء غير مكتملة وتسوية فشلت. [التسوية المرجعية](/ar/build/fi/p16/#FI-P16-006).

## لماذا يهم

الأصل لا يبدأ في الإهلاك إلا بعد رسملته. وقيد الاقتناء هو الذي يحدد تاريخ الرسملة والقيمة.

## الأفكار الأساسية

- **Asset master record (AS01).** الفئة والوصف والـ Cost center، والـ Depreciation key والعمر الإنتاجي لكل منطقة.
- **الاقتناء مع مورد (F-90).** يرحّل الجانب المدين للأصل والجانب الدائن للمورد في خطوة واحدة، للمشتريات التي ليس لها Purchase order.
- **الاقتناء مقابل حساب مقابل (ABZON).** للرسملة من Clearing account أو من شراء مرحّل في مكان آخر.
- **مسار الـ Purchase order.** في شركات كثيرة تُشترى الأصول بـ Purchase order وتُرسمل عند الـ Goods receipt أو الـ Invoice receipt من خلال MM.
- **الـ Asset Explorer (AW01N).** يعرض القيم المخططة والمرحّلة لكل منطقة ولكل سنة.

## في النظام


![خطوات الدرس والـ T-codes: إنشاء الأصول واقتناؤها](/images/blog/ar-lesson-asset-acquisition-figure.webp)
| الخطوة | المعاملة | ماذا تفعل |
| --- | --- | --- |
| أنشئ الأصل | AS01 | الفئة والـ Cost center والعمر الإنتاجي |
| اشترِ من مورد | F-90 | سطر المورد، وسطر الأصل بالـ Transaction type 100 |
| رسمل من Clearing account | ABZON | الأصل والقيمة والحساب المقابل |
| راجع القيم | AW01N | الـ Planned depreciation لكل منطقة |

## أخطاء شائعة

- تاريخ رسملة خاطئ، مما يزيح الإهلاك شهورًا.

## تدريب

أنشئ أصلًا لجهاز لابتوب، واقتنِه بالمعاملة F-90، وراجع إهلاكه المخطط في AW01N.
