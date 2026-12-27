---
title: "إعداد الـ Asset Accounting"
description: "الـ Chart of depreciation والـ Depreciation areas والـ Asset classes، وهي الأجزاء التي تضبطها قبل أول أصل."
course: sap-fi-subledgers-and-closing
module: الـ Asset Accounting
moduleOrder: 5
order: 1
duration: 25 min
tcodes:
  - EC08
  - OAOB
  - OAOA
  - AO90
lang: ar
cover: "/images/blog/ar-lesson-asset-accounting-setup-cover.jpg"
coverAlt: "غلاف درس: إعداد الـ Asset Accounting"
draft: false
---

## الـ Asset Accounting: سلسلة الإعداد

<figure class="learning-flow" style="margin:1.5rem 0">
<svg viewBox="0 0 495 183" role="img" aria-labelledby="asset-accounting-setup-ar-flowtitle" width="495" height="183" style="display:block;width:min(100%, 495px);height:auto;font-family:system-ui,sans-serif" xmlns="http://www.w3.org/2000/svg"><title id="asset-accounting-setup-ar-flowtitle">الـ Asset Accounting: سلسلة الإعداد: الـ Company code، الـ Chart of depreciation، المناطق والشروط، الفئة والـ Account key</title><defs><marker id="asset-accounting-setup-ar-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth"><path d="M0 0L7 3.5L0 7z" fill="#28596a"/></marker></defs><path d="M260 45H235" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#asset-accounting-setup-ar-arrow)"/><path d="M122 77V105" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#asset-accounting-setup-ar-arrow)"/><path d="M232 138H260" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#asset-accounting-setup-ar-arrow)"/><g><rect x="263" y="15" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="51" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">Company code</text><circle cx="279" cy="27" r="8" fill="#28596a"/><text x="279" y="31" fill="#fff" font-size="10" text-anchor="middle">1</text></g><g><rect x="15" y="15" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="51" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">Chart of depreciation</text><circle cx="31" cy="27" r="8" fill="#28596a"/><text x="31" y="31" fill="#fff" font-size="10" text-anchor="middle">2</text></g><g><rect x="15" y="108" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="144" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">المناطق والشروط</text><circle cx="31" cy="120" r="8" fill="#28596a"/><text x="31" y="124" fill="#fff" font-size="10" text-anchor="middle">3</text></g><g><rect x="263" y="108" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="144" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">الفئة والـ Account key</text><circle cx="279" cy="120" r="8" fill="#28596a"/><text x="279" y="124" fill="#fff" font-size="10" text-anchor="middle">4</text></g></svg>
<figcaption>1. الـ Company code · 2. الـ Chart of depreciation · 3. المناطق والشروط · 4. الفئة والـ Account key</figcaption>
</figure>

الـ Company code بيرتبط بالـ Chart of depreciation، والمناطق بتمثل طرق التقييم. الـ Asset class بتحدد ضوابط أولية ومفتاح الـ Account determination؛ قواعد المنطقة والمفتاح بيساهموا في اختيار الـ G/L accounts. الـ Account determination مش اللي بيحسب العمر الإنتاجي. راجع الـ Depreciation key والعمر بشكل منفصل عن ربط حسابات الاقتناء والإهلاك.

| المشكلة | التتبّع |
| --- | --- |
| القيم الافتراضية غلط | الفئة ← الـ Depreciation area ← المفتاح والعمر على الأصل. |
| الاقتناء مش لاقي حساب | مفتاح الفئة ← قاعدة التقييم والحساب ← توفر الـ G/L account. |
| قيمة مش ظاهرة في تقييم | راجع انطباق المنطقة ونقل القيم وعلاقتها بالترحيل؛ مش كل المناطق لازم ترحّل. |

**سؤال مقابلة:** إيه الفحص اللي يفرّق بين مشكلة طريقة التقييم وG/L account ناقص؟ التطبيق المرجعي: [الـ Depreciation areas](/ar/build/fi/p15/#FI-P15-003) و[ربط الـ G/L accounts](/ar/build/fi/p15/#FI-P15-011).

## لماذا يهم

الـ Asset Accounting من أكثر المواضع التي تضيع فيها المشاريع وقتًا، لأن إعدادًا صغيرًا في الـ Chart of depreciation يؤثر على كل أصل. اضبطه جيدًا قبل نقل البيانات.

## الأفكار الأساسية

- **الـ Chart of depreciation.** قائمة Depreciation areas خاصة بكل دولة، تُنسخ عادة من الدليل المرجعي في SAP بالمعاملة EC08، وتُسند إلى الـ Company code.
- **الـ Depreciation areas.** المنطقة 01 للإهلاك الدفتري، إضافة إلى مناطق للضرائب أو المجموعة أو معايير أخرى. وفي S/4HANA ترتبط كل منطقة بمعيار محاسبي (Accounting principle) وLedger group، فتصل القيود إلى الدفتر الصحيح.
- **الـ Asset classes.** المباني والآلات والسيارات وأجهزة تكنولوجيا المعلومات. كل فئة تحدد الـ Account determination وشكل الشاشة والـ Number range والعمر الإنتاجي الافتراضي.
- **الـ Account determination.** يربط الـ Asset class بحساب الميزانية وحساب مجمع الإهلاك وحساب مصروف الإهلاك.

## في النظام


![خطوات الدرس والـ T-codes: إعداد الـ Asset Accounting](/images/blog/ar-lesson-asset-accounting-setup-figure.webp)
| الخطوة | المكان | ماذا تفعل |
| --- | --- | --- |
| انسخ الـ Chart of depreciation | EC08 | من الدليل المرجعي للدولة |
| أسنده إلى الـ Company code | OAOB | دليل واحد لكل Company code |
| عرّف الـ Asset classes | OAOA | الفئة والـ Account determination والـ Number range |
| الحسابات | AO90 | الـ G/L accounts لكل Account determination |

## أخطاء شائعة

- استخدام فئة أصول واحدة لكل شيء، مما يجعل سجل الأصول الثابتة بلا فائدة.

## تدريب

انسخ دليل إهلاك، وأسنده إلى الـ Company code الخاص بك، وأنشئ فئات للمباني والسيارات وأجهزة تكنولوجيا المعلومات.
