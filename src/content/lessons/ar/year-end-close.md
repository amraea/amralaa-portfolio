---
title: "إقفال نهاية السنة والقوائم المالية"
description: "الـ Balance carryforward للسنة الجديدة، وتعريف الـ Financial statement version، وترتيب خطوات نهاية السنة."
course: sap-fi-subledgers-and-closing
module: الإقفال
moduleOrder: 7
order: 2
duration: 20 min
tcodes:
  - FAGLGVTR
  - OB58
  - F.07
lang: ar
cover: "/images/blog/ar-lesson-year-end-close-cover.jpg"
coverAlt: "غلاف درس: إقفال نهاية السنة والقوائم المالية"
draft: false
---

## المشروع الختامي: سلّم أدلة قابلة للمراجعة

<figure class="learning-flow" style="margin:1.5rem 0">
<svg viewBox="0 0 495 183" role="img" aria-labelledby="year-end-close-ar-flowtitle" width="495" height="183" style="display:block;width:min(100%, 495px);height:auto;font-family:system-ui,sans-serif" xmlns="http://www.w3.org/2000/svg"><title id="year-end-close-ar-flowtitle">المشروع الختامي: سلّم أدلة قابلة للمراجعة: نطاق البداية، تتبّع الحدث، مطابقة الأدلة، اعتماد أو إعادة فتح</title><defs><marker id="year-end-close-ar-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth"><path d="M0 0L7 3.5L0 7z" fill="#28596a"/></marker></defs><path d="M260 45H235" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#year-end-close-ar-arrow)"/><path d="M122 77V105" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#year-end-close-ar-arrow)"/><path d="M232 138H260" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#year-end-close-ar-arrow)"/><g><rect x="263" y="15" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="51" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">نطاق البداية</text><circle cx="279" cy="27" r="8" fill="#28596a"/><text x="279" y="31" fill="#fff" font-size="10" text-anchor="middle">1</text></g><g><rect x="15" y="15" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="51" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">تتبّع الحدث</text><circle cx="31" cy="27" r="8" fill="#28596a"/><text x="31" y="31" fill="#fff" font-size="10" text-anchor="middle">2</text></g><g><rect x="15" y="108" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="144" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">مطابقة الأدلة</text><circle cx="31" cy="120" r="8" fill="#28596a"/><text x="31" y="124" fill="#fff" font-size="10" text-anchor="middle">3</text></g><g><rect x="263" y="108" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="144" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">اعتماد أو إعادة فتح</text><circle cx="279" cy="120" r="8" fill="#28596a"/><text x="279" y="124" fill="#fff" font-size="10" text-anchor="middle">4</text></g></svg>
<figcaption>1. نطاق البداية · 2. تتبّع الحدث · 3. مطابقة الأدلة · 4. اعتماد أو إعادة فتح</figcaption>
</figure>

استخدم مثال NIS الوهمي عشان تشرح الرحلة من الموافقة للتقرير؛ نتائج ST00 مرجع منفصل. في التسليم الصح فرّق بين الوقائع والافتراضات والمحاكاة والتنفيذ اللي تمت ملاحظته. ما تعتمدش النتيجة لو تقرير الدفتر في نفس الفترة مش ممكن إعادة التحقق منه.

| نقطة المراجعة | الدليل اللي يطلبه المراجع |
| --- | --- |
| قيمة الشراء | الـ Purchase order وسجل الاستلام والفاتورة ورصيد GR/IR للبند. |
| اكتمال الإيراد | تدفق مستندات SD وحالة نقل الفوترة وقيد الإيراد والعميل؛ فرّق عن فاتورة FI مباشرة. |
| رصيد الأصول | تكلفة الافتتاح ومجمع الإهلاك وحركات الفترة والإهلاك المرحّل وصافي القيمة الختامي. |
| التسليم | ميزان مراجعة بنفس الدفتر والعملة مع مسؤول وموعد لكل فرق؛ من غير اختراع أرقام مستندات. |

**تحدي:** بعد القطع لقيت فاتورة مورد اترحّلت مرتين قدام استلام واحد. اشرح إيه الأدلة اللي تحتفظ بيها وإزاي تبلغ المدرب بالتكرار والتصحيح المعتمد وإعادة الفحص. ما تحذفش أو تعكس مستند تدريب مرحّل لوحدك. **سؤال مقابلة:** فرّق بين ضابط وقائي زي صلاحية الـ Posting period وضابط كاشف زي مطابقة GR/IR. [المطابقة النهائية مع خط الأساس](/ar/build/fi/p20/#FI-P20-010).

## لماذا يهم

نهاية السنة تحوّل قيود اثني عشر شهرًا إلى ميزانية وقائمة دخل، وتجهز السنة الجديدة لتبدأ بالأرصدة الافتتاحية الصحيحة.

## الأفكار الأساسية

- **الـ Balance carryforward (FAGLGVTR).** ينقل أرصدة حسابات الميزانية إلى السنة الجديدة، ويقفل حسابات قائمة الدخل في حساب الأرباح المحتجزة الذي حددته في OB53. شغّله مرة، ثم مرة أخرى بعد أي قيود متأخرة.
- **ترحيل أرصدة الدائنين والمدينين (F.07).** يرحّل أرصدة العملاء والموردين.
- **الـ Special periods.** تسويات المراجعة تذهب إلى الفترات من 13 إلى 16 حتى يبقى ديسمبر نظيفًا.
- **الـ Financial statement version (OB58).** يحدد شكل الميزانية وقائمة الدخل: العُقد ونطاقات الحسابات وقواعد الإشارة للحسابات التي تنتقل بين الجانبين.

## في النظام


![خطوات الدرس والـ T-codes: إقفال نهاية السنة والقوائم المالية](/images/blog/ar-lesson-year-end-close-figure.webp)
| الخطوة | المعاملة | ماذا تفعل |
| --- | --- | --- |
| رحّل الـ General Ledger | FAGLGVTR | الدفتر والـ Company code والسنة الجديدة |
| رحّل العملاء والموردين | F.07 | الـ Company code والسنة الجديدة |
| ابنِ شكل القوائم | OB58 | العُقد ونطاقات الحسابات |
| سنة الأصول | AJRW / AJAB | كما في درس الأصول |

## أخطاء شائعة

- نسيان حسابات في OB58، فلا تتوازن الميزانية. راجع عقدة "Not assigned" كل سنة.

## تدريب

ابنِ هيكل قوائم مالية بسيطًا لدليل حساباتك، وشغّل الـ Balance carryforward في وضع الاختبار، وقارن رقم الأرباح المحتجزة بقائمة الدخل.
