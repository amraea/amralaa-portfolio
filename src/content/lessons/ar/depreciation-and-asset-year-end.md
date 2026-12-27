---
title: "الـ Depreciation run وإقفال سنة الأصول"
description: "ترحيل الإهلاك الشهري وإقفال سنة الأصول حتى يمكن فتح السنة التالية."
course: sap-fi-subledgers-and-closing
module: الـ Asset Accounting
moduleOrder: 5
order: 3
duration: 20 min
tcodes:
  - AFAB
  - AJRW
  - AJAB
lang: ar
cover: "/images/blog/ar-lesson-depreciation-and-asset-year-end-cover.jpg"
coverAlt: "غلاف درس: الـ Depreciation run وإقفال سنة الأصول"
draft: false
---

## الـ Planned depreciation مقابل المرحّل: راجع السجلين

<figure class="learning-flow" style="margin:1.5rem 0">
<svg viewBox="0 0 495 183" role="img" aria-labelledby="depreciation-and-asset-year-end-ar-flowtitle" width="495" height="183" style="display:block;width:min(100%, 495px);height:auto;font-family:system-ui,sans-serif" xmlns="http://www.w3.org/2000/svg"><title id="depreciation-and-asset-year-end-ar-flowtitle">الـ Planned depreciation مقابل المرحّل: راجع السجلين: بيانات الأصل والتاريخ، قيمة مخططة، تشغيل معتمد، قيمة مرحّلة وقيد</title><defs><marker id="depreciation-and-asset-year-end-ar-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth"><path d="M0 0L7 3.5L0 7z" fill="#28596a"/></marker></defs><path d="M260 45H235" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#depreciation-and-asset-year-end-ar-arrow)"/><path d="M122 77V105" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#depreciation-and-asset-year-end-ar-arrow)"/><path d="M232 138H260" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#depreciation-and-asset-year-end-ar-arrow)"/><g><rect x="263" y="15" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="51" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">بيانات الأصل والتاريخ</text><circle cx="279" cy="27" r="8" fill="#28596a"/><text x="279" y="31" fill="#fff" font-size="10" text-anchor="middle">1</text></g><g><rect x="15" y="15" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="51" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">قيمة مخططة</text><circle cx="31" cy="27" r="8" fill="#28596a"/><text x="31" y="31" fill="#fff" font-size="10" text-anchor="middle">2</text></g><g><rect x="15" y="108" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="144" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">تشغيل معتمد</text><circle cx="31" cy="120" r="8" fill="#28596a"/><text x="31" y="124" fill="#fff" font-size="10" text-anchor="middle">3</text></g><g><rect x="263" y="108" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="144" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">قيمة مرحّلة وقيد</text><circle cx="279" cy="120" r="8" fill="#28596a"/><text x="279" y="124" fill="#fff" font-size="10" text-anchor="middle">4</text></g></svg>
<figcaption>1. بيانات الأصل والتاريخ · 2. قيمة مخططة · 3. تشغيل معتمد · 4. قيمة مرحّلة وقيد</figcaption>
</figure>

ممكن الأصل يظهر عليه إهلاك مخطط 400 جنيه للشهر والقيد الفعلي في FI لسه صفر قبل التشغيل. لو التشغيل المعتمد رحّل القيمة: مدين مصروف إهلاك 400 ودائن مجمع إهلاك 400. راجع القيم المرحلة على الأصل ومستند الأستاذ؛ دي مش حركة نقدية. المفتاح والتواريخ والمنطقة بتحدد المخطط، والتشغيل المعتمد وحالته بيفسروا الفعلي.

| المخطط والفعلي | الفحص التالي |
| --- | --- |
| مفيش مخطط | قارن المفتاح والعمر الإنتاجي والرسملة والمنطقة. |
| المخطط موجود والفعلي ناقص | راجع سجل التشغيل والفترة وهل المنطقة بترحّل لـFI. |
| الفعلي مختلف عن التقدير الشهري | قارن التراكمي والتغييرات والتواريخ وسطـور الاستدراك على نفس المنطقة. |

**سؤال مقابلة:** إزاي تثبت إن الإهلاك وصل لتقارير الإقفال؟ طابق سجل التشغيل وفترات الأصل وقيد الأستاذ الفعلي؛ المخطط لوحده مش دليل. [التشغيل المرجعي](/ar/build/fi/p19/#FI-P19-001).

## لماذا يهم

الإهلاك خطوة في نهاية الشهر لا تستطيع المالية تخطيها، ويجب فتح سنة الأصول وإقفالها بالترتيب وإلا تتوقف القيود.

## الأفكار الأساسية

- **الـ Depreciation run (AFAB).** يرحّل الـ Planned depreciation للفترة إلى الـ General Ledger. شغّله أولًا في وضع الاختبار (Test run) وراجع السجل.
- **المخطط مقابل المرحّل.** القيم المخططة تُحسب بمجرد أن يتغير الأصل. وAFAB ينقلها فقط إلى الدفتر.
- **الـ Fiscal year change (AJRW).** يفتح سنة الأصول الجديدة ويرحّل الأرصدة إليها. شغّله في بداية السنة الجديدة.
- **إقفال نهاية السنة (AJAB).** يقفل سنة الأصول القديمة بعد ترحيل كل الإهلاك وانتهاء المراجعين.

## في النظام


![خطوات الدرس والـ T-codes: الـ Depreciation run وإقفال سنة الأصول](/images/blog/ar-lesson-depreciation-and-asset-year-end-figure.webp)
| الخطوة | المعاملة | ماذا تفعل |
| --- | --- | --- |
| رحّل الإهلاك | AFAB | الـ Company code والسنة والفترة، والاختبار أولًا |
| افتح السنة الجديدة | AJRW | السنة المالية الجديدة |
| أقفل السنة القديمة | AJAB | سنة الإقفال، والاختبار أولًا |

## أخطاء شائعة

- تشغيل AFAB في وضع التحديث مع وجود أخطاء في السجل، ثم التساؤل لماذا لا يوجد إهلاك لبعض الأصول.

## تدريب

شغّل AFAB في وضع الاختبار لهذه الفترة، واقرأ السجل، ثم رحّله وراجع المصروف في FAGLB03.
