---
title: "إقفال نهاية الشهر في FI"
description: "خطوات FI المعتادة في نهاية الشهر، بالترتيب الذي تتبعه معظم الفرق."
course: sap-fi-subledgers-and-closing
module: الإقفال
moduleOrder: 7
order: 1
duration: 25 min
tcodes:
  - OB52
  - F.14
  - FAGL_FCV
  - FAGLB03
lang: ar
cover: "/images/blog/ar-lesson-month-end-close-cover.jpg"
coverAlt: "غلاف درس: إقفال نهاية الشهر في FI"
draft: false
---

## رقابة الإقفال: افحص قبل الاعتماد

<figure class="learning-flow" style="margin:1.5rem 0">
<svg viewBox="0 0 495 183" role="img" aria-labelledby="month-end-close-ar-flowtitle" width="495" height="183" style="display:block;width:min(100%, 495px);height:auto;font-family:system-ui,sans-serif" xmlns="http://www.w3.org/2000/svg"><title id="month-end-close-ar-flowtitle">رقابة الإقفال: افحص قبل الاعتماد: النطاق والقطع، المطابقة، تسويات معتمدة، إعادة الفحص والاعتماد</title><defs><marker id="month-end-close-ar-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth"><path d="M0 0L7 3.5L0 7z" fill="#28596a"/></marker></defs><path d="M260 45H235" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#month-end-close-ar-arrow)"/><path d="M122 77V105" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#month-end-close-ar-arrow)"/><path d="M232 138H260" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#month-end-close-ar-arrow)"/><g><rect x="263" y="15" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="51" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">النطاق والقطع</text><circle cx="279" cy="27" r="8" fill="#28596a"/><text x="279" y="31" fill="#fff" font-size="10" text-anchor="middle">1</text></g><g><rect x="15" y="15" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="51" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">المطابقة</text><circle cx="31" cy="27" r="8" fill="#28596a"/><text x="31" y="31" fill="#fff" font-size="10" text-anchor="middle">2</text></g><g><rect x="15" y="108" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="144" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">تسويات معتمدة</text><circle cx="31" cy="120" r="8" fill="#28596a"/><text x="31" y="124" fill="#fff" font-size="10" text-anchor="middle">3</text></g><g><rect x="263" y="108" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="144" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">إعادة الفحص والاعتماد</text><circle cx="279" cy="120" r="8" fill="#28596a"/><text x="279" y="124" fill="#fff" font-size="10" text-anchor="middle">4</text></g></svg>
<figcaption>1. النطاق والقطع · 2. المطابقة · 3. تسويات معتمدة · 4. إعادة الفحص والاعتماد</figcaption>
</figure>

الإقفال سلسلة ضوابط مش ترتيب أزرار ثابت. اتفق على النطاق وتوقيت القطع، طابق الحسابات الفرعية والأصول والبنك وGR/IR، نفّذ التسويات المعتمدة، وبعدها أعد التقرير على نفس الدفتر والفترة والعملة. قواعد المكان والإعداد بتحدد الاستحقاقات والتقييم والإهلاك والـ Balance carryforward وغلق الفترات. الفرق الجوهري غير المفسر يفضل مفتوح للمراجعة.

| مسألة القطع | الرقابة والدليل |
| --- | --- |
| استلام من غير فاتورة | قارن سجل بند الـ Purchase order مع GR/IR وسجّل التوقيت وعمر البند. |
| مصروف مرافق 3,000 جنيه حصل والفاتورة لسه | لو معتمد: مدين مصروف مرافق 3,000 / دائن التزامات مستحقة 3,000؛ سجّل القيد ومعالجة العكس. |
| تقرير الأصول مش مطابق للأستاذ | قارن المنطقة والدفتر والفترة وبعدها تتبّع الإهلاك والحركات. |
| ميزان المراجعة متوازن وبند القوائم مش ظاهر | راجع ربط هيكل القوائم والحسابات اللي ممكن تكون غير مربوطة. |

**تمرين ختامي:** جهّز كشف اعتماد فيه الادعاء ومعايير التقرير والمتوقع والفعلي فقط لو اتشاف والفرق والمستند والمراجع. كسؤال مقابلة، فسّر ليه تساوي المدين والدائن ما يثبتش صحة اختيار الحساب ولا تاريخ القطع. [مثال استحقاق](/ar/build/fi/p19/#FI-P19-003) · [المطابقة النهائية](/ar/build/fi/p20/#FI-P20-010).

## لماذا يهم

إقفال الشهر بشكل نظيف هو نتيجة كل ما سبق في هذه الدورة. وهذا الدرس يرتب الخطوات حتى تبني قائمة المراجعة الخاصة بك.

## الأفكار الأساسية

1. **رحّل الـ Recurring entries والمستحقات** (F.14، ومستندات المستحقات بتواريخ عكس).
2. **سوِّ حساب GR/IR والـ Clearing accounts الأخرى.** ابحث في البنود التي تبقى مفتوحة، وعدّل بالمعاملة MR11 في إدارة المواد عند الحاجة.
3. **رحّل الإهلاك** (AFAB).
4. **الـ Foreign currency valuation** (FAGL_FCV). يعيد تقييم الـ Open items والأرصدة بالعملة الأجنبية بسعر الإقفال.
5. **طابق الحسابات البنكية** (FEBAN فارغة، والـ Clearing accounts صفر).
6. **راجع الأرصدة** (FAGLB03 وميزان المراجعة) وأصلح أي شيء غير معتاد.
7. **أقفل الفترة** (OB52) لكل نوع حساب بعد أن ينتهي فريقه.

## في النظام


![خطوات الدرس والـ T-codes: إقفال نهاية الشهر في FI](/images/blog/ar-lesson-month-end-close-figure.webp)
| الخطوة | المعاملة | ماذا تفعل |
| --- | --- | --- |
| الـ Recurring entries | F.14 | رحّلها للفترة |
| التقييم | FAGL_FCV | تاريخ المفتاح والـ Valuation area، والاختبار أولًا |
| الأرصدة | FAGLB03 | راجع الحسابات الأساسية |
| إقفال الفترات | OB52 | أقفل الفترة القديمة وافتح التالية |

تطبيق Fiori المسمى Manage Financial Close (أو Financial Closing cockpit في الإصدارات الأقدم) يستطيع جدولة هذه الخطوات ومتابعة من فعل ماذا.

## أخطاء شائعة

- إقفال الفترة قبل أن تنهي اللوجستيات حركات البضاعة، مما يوقف قيودها.

## تدريب

اكتب قائمة مراجعة نهاية الشهر الخاصة بك مع المسؤول عن كل خطوة، وطبّقها على الـ Company code التدريبي.
