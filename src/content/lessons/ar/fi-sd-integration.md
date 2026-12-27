---
title: "تكامل FI مع SD وCO: من التسليم لهامش الربح"
description: "تتبّع التسليم والفوترة وتحديد الإيراد وتوزيع التكلفة في حالة تكامل FI مع SD وCO."
course: sap-fi-subledgers-and-closing
module: "التكامل بين الوحدات"
moduleOrder: 7
order: 2
duration: 25 min
lang: ar
draft: false
---

## VKOA وفرع تقارير FI وCO

<figure class="learning-flow" style="margin:1.5rem 0">
<svg viewBox="0 0 495 183" role="img" aria-labelledby="fi-sd-integration-ar-flowtitle" width="495" height="183" style="display:block;width:min(100%, 495px);height:auto;font-family:system-ui,sans-serif" xmlns="http://www.w3.org/2000/svg"><title id="fi-sd-integration-ar-flowtitle">VKOA وفرع تقارير FI وCO: شرط الفوترة، الـ Account key، حساب الإيراد، قيد FI ← بعد CO</title><defs><marker id="fi-sd-integration-ar-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth"><path d="M0 0L7 3.5L0 7z" fill="#28596a"/></marker></defs><path d="M260 45H235" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#fi-sd-integration-ar-arrow)"/><path d="M122 77V105" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#fi-sd-integration-ar-arrow)"/><path d="M232 138H260" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#fi-sd-integration-ar-arrow)"/><g><rect x="263" y="15" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="51" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">شرط الفوترة</text><circle cx="279" cy="27" r="8" fill="#28596a"/><text x="279" y="31" fill="#fff" font-size="10" text-anchor="middle">1</text></g><g><rect x="15" y="15" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="51" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">Account key</text><circle cx="31" cy="27" r="8" fill="#28596a"/><text x="31" y="31" fill="#fff" font-size="10" text-anchor="middle">2</text></g><g><rect x="15" y="108" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="144" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">حساب الإيراد</text><circle cx="31" cy="120" r="8" fill="#28596a"/><text x="31" y="124" fill="#fff" font-size="10" text-anchor="middle">3</text></g><g><rect x="263" y="108" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="144" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">قيد FI ← بعد CO</text><circle cx="279" cy="120" r="8" fill="#28596a"/><text x="279" y="124" fill="#fff" font-size="10" text-anchor="middle">4</text></g></svg>
<figcaption>1. شرط الفوترة · 2. الـ Account key · 3. حساب الإيراد · 4. قيد FI ← بعد CO</figcaption>
</figure>

اقرأ شرط الفوترة ومفتاح حسابه. في الـ Revenue account determination الكلاسيكي، مسار البحث المناسب بيراجع عوامل زي الدليل والـ Sales organization ومجموعات تخصيص حساب العميل والمادة. حساب تسوية العميل مصدره مختلف، وقيد المخزون وتكلفة المبيعات جه من خروج البضاعة مش VKOA. تقرير الهامش بيجمع النتائج بس بعد توحيد الـledger والفترة والعملة والأبعاد المناسبة.

| مكان العطل | أول اختبار |
| --- | --- |
| الفاتورة موجودة ومش منقولة للمحاسبة | راجع حالة النقل وتحليل الشرط والحساب؛ ما تكررش الفاتورة على طول. |
| تكلفة المبيعات على G/L account غلط | ابدأ بخروج البضاعة وAccount determination حركة المواد، مش إعداد الإيراد. |
| FI متطابق بس الهامش حسب المنتج مختلف | قارن اشتقاق الأبعاد على سطور الإيراد والتكلفة وطابق القيم غير المخصصة أو المختلفة في التوقيت. |

**تمرين:** إيراد 48,000 جنيه اترحّل اليوم وتكلفة الخروج 31,000 اترحّلت الشهر اللي فات. فسّر ليه التقرير الشهري ممكن يظهر الإيراد من غير تكلفة وازاي التحصيل مش بيحل فرق التوقيت. **سؤال مقابلة:** قبل تصعيد حساب الإيراد الناقص اطلب بند الفاتورة والشرط والـ Account key وتحليل التحديد والحساب المطلوب.

## فرّق بين خروج البضاعة والفوترة والتحصيل

**الهدف:** تتبع بيع من المخزون، وتفرق بين الـ Revenue account determination وحساب المخزون، وتطابق هامش الربح وأبعاد CO. راجع [تكامل FI وMM](/ar/learn/sap-fi-subledgers-and-closing/fi-mm-integration/) و[فواتير العملاء](/ar/learn/sap-fi-subledgers-and-closing/customer-invoices/).

<div aria-label="ترتيب البيع والتحصيل وأثره على هامش الربح">
<ol>
<li><strong>طلب البيع والتسليم:</strong> مستندات تجارية ولوجستية. مفيش قيد FI معتاد قبل حدث الترحيل المناسب في السيناريو.</li>
<li><strong>ترحيل خروج البضاعة:</strong> إثبات التكلفة ونقص المخزون في التسليم المُقيّم؛ التكلفة غير سعر البيع.</li>
<li><strong>نقل الفوترة إلى FI:</strong> إثبات المديونية والإيراد والضريبة لو بتنطبق، مع مراجعة حالة النقل.</li>
<li><strong>التحصيل والمطابقة:</strong> طابق التحصيل مع الـ Open item، وقارن الإيراد والتكلفة في القطاع التحليلي المناسب.</li>
</ol>
</div>

### مثال تدريبي لشركة NIS الوهمية، من غير ضريبة أو خصم

| الحدث | مدين بالجنيه | دائن بالجنيه |
| --- | --- | --- |
| الـ Sales order: 10 مضخات بسعر 4,800 | لا قيد | لا قيد |
| خروج البضاعة بتكلفة 3,100 للمضخة | تكلفة المبيعات 31,000 | المخزون 31,000 |
| فوترة وصلت FI | العميل 48,000 | الإيراد 48,000 |
| تحصيل عن طريق حساب وسيط لو بينطبق | البنك الوسيط 48,000 | العميل 48,000 |
| مطابقة كشف البنك | البنك 48,000 | البنك الوسيط 48,000 |

مجمل الربح في الفترة والقطاع ده 17,000 جنيه، والهامش حوالي 35.4%. التحصيل أثره على النقدية والمديونية مش مجمل الربح. اختلاف الفترات والإلغاء والعملات والخصومات والضريبة وقواعد الاعتراف بالإيراد ممكن يغيّر النتيجة. لو إشعار دائن بيلغي فوترة وحدة واحدة من غير ضريبة: مدين الإيراد أو المرتجعات 4,800 ودائن العميل 4,800. عكس حركة المخزون والتكلفة يحتاج حركة بضائع مناسبة ومنفصلة.

### الإعداد والدليل

- **SD:** راجع الـ Sales area ومجموعات تخصيص حساب العميل والمادة ونوع الفاتورة وشرط التسعير والـ Account key. تتبع تدفق المستندات وحالة النقل. خطة الفوترة أو الاعتراف بالإيراد ممكن تختلف عن المثال البسيط.
- **FI:** راجع الـ Reconciliation account في الـ Company code وقيد العميل. تحديد الإيراد بأسلوب الشروط: راجع الدليل والـ Sales organization والمجموعات والـ Account key (VKOA مرجع كلاسيكي حسب الإصدار والصلاحية). حسابات المخزون والتكلفة بتتحدد من حركة المواد، مش VKOA.
- **CO:** من سطر التكلفة أو الإيراد اعرض اشتقاق Profit Center والقطاع التحليلي للسوق لو متاح. الـ Profit center غير الـ Cost center؛ أبعاد زي المنتج والعميل بتزيد دقة التحليل. قارن المستندين بنفس الفترة والعملة والـledger والأبعاد. ما تستخدمش OKB9 كافتراضي شامل لحل أي ترحيل.
- **التشخيص:** لو الفاتورة موجودة والقيد غايب، راجع حالة النقل والـ Posting block والـ Account determination. لو القطاع غايب، قارن اشتقاق الـ Master data بأبعاد سطر القيد. ما تحررش أو تكرر الفوترة قبل فهم الحالة الموجودة.

### جرّب بنفسك

1. اتشحن واتعمل فاتورة لـ8 وحدات في الفترة الحالية واتنين في اللي بعدها. التكلفة المتوقعة 24,800 والإيراد 38,400 ومجمل الربح 13,600 جنيه للفترة الأولى لو الحدثين اترحّلوا فيها. طابق ببند التسليم والفاتورة مش التحصيل.
2. الفاتورة اتعكست من غير رجوع البضاعة. المخزون يزيد؟ لأ. العكس بيعدل الفوترة والقيد؛ المخزون محتاج حركة بضائع فعلية ومرحّلة.
3. إيه الدليل على الهامش حسب المنتج؟ سطور القيد المطابقة بنفس الفترة والـledger والعملة والقطاع المتحقق منه، مش إجمالي الـ Sales order لوحده.

**تطبيق مرجعي:** مفيش مرحلة FI–SD كاملة في P00–P20. [FI-P13-001](/ar/build/fi/p13/#FI-P13-001) فاتورة **FI مباشرة**، [FI-P13-003](/ar/build/fi/p13/#FI-P13-003) مثال تسوية، و[FI-P20-004](/ar/build/fi/p20/#FI-P20-004) مراجعة سطور الـ Profit center، مش دليل تنفيذ سيناريو NIS أو تحليل هامش الربح.

[SAP Help: الـ Account determination في المبيعات](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/7b24a64d9d0941bda1afa753263d9e39/a270b6535fe6b74ce10000000a174cb4.html)، مرجع On-Premise؛ اتأكد من الإصدار والصلاحيات في بيئة التدريب.
