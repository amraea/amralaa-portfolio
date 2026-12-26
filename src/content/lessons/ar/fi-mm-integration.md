---
title: "تكامل FI وMM: من الـ Purchase order لفاتورة المورد"
description: "تتبّع الشراء وOBYC والاستلام وGR/IR والتحقق من الفاتورة مع قيود عملية لتكامل FI وMM."
course: sap-fi-subledgers-and-closing
module: "التكامل بين الوحدات"
moduleOrder: 7
order: 1
duration: 25 min
lang: ar
draft: false
---

## OBYC: فسّر الحساب قبل تغيير القاعدة

<figure class="learning-flow" style="margin:1.5rem 0">
<svg viewBox="0 0 495 183" role="img" aria-labelledby="fi-mm-integration-ar-flowtitle" width="495" height="183" style="display:block;width:min(100%, 495px);height:auto;font-family:system-ui,sans-serif" xmlns="http://www.w3.org/2000/svg"><title id="fi-mm-integration-ar-flowtitle">OBYC: فسّر الحساب قبل تغيير القاعدة: سياق بند الشراء، الحركة والتقييم، الـ Transaction key، الـ G/L account</title><defs><marker id="fi-mm-integration-ar-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth"><path d="M0 0L7 3.5L0 7z" fill="#28596a"/></marker></defs><path d="M260 45H235" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#fi-mm-integration-ar-arrow)"/><path d="M122 77V105" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#fi-mm-integration-ar-arrow)"/><path d="M232 138H260" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#fi-mm-integration-ar-arrow)"/><g><rect x="263" y="15" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="51" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">سياق بند الشراء</text><circle cx="279" cy="27" r="8" fill="#28596a"/><text x="279" y="31" fill="#fff" font-size="10" text-anchor="middle">1</text></g><g><rect x="15" y="15" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="51" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">الحركة والتقييم</text><circle cx="31" cy="27" r="8" fill="#28596a"/><text x="31" y="31" fill="#fff" font-size="10" text-anchor="middle">2</text></g><g><rect x="15" y="108" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="144" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">Transaction key</text><circle cx="31" cy="120" r="8" fill="#28596a"/><text x="31" y="124" fill="#fff" font-size="10" text-anchor="middle">3</text></g><g><rect x="263" y="108" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="144" fill="#123548" font-size="16" text-anchor="middle" direction="rtl">G/L account</text><circle cx="279" cy="120" r="8" fill="#28596a"/><text x="279" y="124" fill="#fff" font-size="10" text-anchor="middle">4</text></g></svg>
<figcaption>1. سياق بند الشراء · 2. الحركة والتقييم · 3. الـ Transaction key · 4. الـ G/L account</figcaption>
</figure>

ابدأ من بند الـ Purchase order عشان تعرف المادة والمصنع والـ Account assignment. الـ Movement type بيحدد الحدث، وبعد كده الـ Chart of accounts وتجميع التقييم وباقي المعايير حسب المفتاح بتضيّق الاختيار. ممكن BSX للمخزون وWRX لـGR/IR يظهروا في نفس الاستلام؛ GBB حساب مقابل لحركات معينة مش اسم تاني لتكلفة المبيعات، وPRD بيظهر لو السيناريو فعلاً نتج عنه فرق سعر. قارن المتوقع بالفعلّي في محاكاة تدريبية بدل تعديل صف مشترك.

| العرض | الدليل اللي تراجعه الأول |
| --- | --- |
| استلام كمية من غير قيد FI | اتأكد هل الاستلام مُقيّم؛ راجع الـ Movement type والـ Account assignment. |
| حساب استهلاك غير متوقع | قارن مُعدّل الحركة ومعايير الـ Account determination قبل تغيير الـ G/L account. |
| رصيد GR/IR باقي بعد الفاتورة | طابق الاستلامات والفواتير على مستوى بند الأمر والكمية والقيمة؛ فرّق بين التوقيت وعدم المطابقة. |

**سؤال مقابلة:** ليه استلامين لنفس المادة ممكن يطلع لهم قيود مختلفة؟ تخصيص بند الـ Purchase order وسياق التقييم والحركة ممكن يختلفوا؛ المادة لوحدها مش بتحدد كل السطور.

## اتتبّع حدث الشراء قبل ما تحكم على القيد

**الهدف:** تتبع بند الـ Purchase order من استلام مُقيّم لفاتورة المورد، وتفرّق بين التخزين والاستهلاك، وتفسر اختيار الحسابات. راجع [تصميم الـ G/L accounts](/ar/learn/sap-fi-foundations/creating-gl-accounts/) و[فواتير الموردين](/ar/learn/sap-fi-subledgers-and-closing/vendor-invoices/).

<div aria-label="ترتيب الشراء والدفع والأدلة">
<ol>
<li><strong>الـ Purchase order:</strong> بيسجل الالتزام والتخصيص؛ مفيش قيد FI في سيناريو المخزون ده. احتفظ برقم البند.</li>
<li><strong>الاستلام المُقيّم:</strong> بيزيد المخزون وGR/IR دائن. قارن مستند المواد بسطور القيد.</li>
<li><strong>الـ Invoice receipt:</strong> GR/IR مدين والمورد دائن لما الكمية والسعر يطابقوا. راجع سجل الـ Purchase order والـ Open item للمورد.</li>
<li><strong>الدفع وكشف البنك:</strong> سدّد المورد وراجع تسوية البنك كخطوتين منفصلتين؛ مطابقة الفاتورة مش دليل على الدفع.</li>
</ol>
</div>

### مثال تدريبي لشركة NIS الوهمية، بالجنيه ومن غير ضريبة

| الحدث | مدين | دائن |
| --- | --- | --- |
| Purchase order 20 قطعة بسعر 250 | لا قيد | لا قيد |
| استلام مُقيّم بنفس التكلفة | المخزون 5,000 | GR/IR 5,000 |
| فاتورة مطابقة | GR/IR 5,000 | المورد 5,000 |
| دفع معتمد عن طريق حساب وسيط | المورد 5,000 | البنك الوسيط 5,000 |
| مطابقة الخصم بكشف الحساب | البنك الوسيط 5,000 | البنك 5,000 |

لو استلمت 12 قطعة بس قبل الإقفال، يبقى GR/IR دائن 3,000 في المثال. راجع الفرق على مستوى بند الأمر، وما تقفلش بنود مالهاش علاقة. لو الشراء للاستهلاك، المدين ممكن يكون مصروف بدل المخزون حسب التخصيص. الاستلام غير المُقيّم مش بالضرورة يعمل القيد ده.

### الإعداد والدليل

1. **MM:** راجع ربط المصنع بالشركة والـ Valuation area، والـ Valuation class والتحكم في السعر والتخصيص في الـ Purchase order.
2. **FI وMM:** راجع الدليل وتجميع التقييم والـ Transaction key. OBYC مرجع في GUI لبيئة تدريب 1809/2023 حسب الصلاحية: BSX للمخزون، WRX لـGR/IR، GBB لحسابات مقابلة لبعض حركات المواد، وPRD لفروق السعر عند انطباقها. مدخلات اختيار الحساب بتختلف حسب المفتاح؛ إعداد Public Edition مختلف.
3. **CO:** للمصروف اللي يحتاج تخصيص راجع الـ Cost center أو الأمر وتاريخ صلاحيته. القيمة الافتراضية في OKB9 قرار تصميم، مش وسيلة نخفي بيها تخصيص ناقص أو غلط.
4. **التحقق:** طابق سجل الـ Purchase order ومستند المواد وقيد FI وGR/IR والـ Open item للمورد، وراجع بعد التكلفة لو ينطبق. حظر الفاتورة بسبب السماح غير غياب قيد FI. راجع المستندات قبل ما تكرر أي ترحيل.

### جرّب بنفسك

- في تدريب معزول أو على ورقة، قارن المطابقة الكاملة والاستلام الجزئي وفرق السعر. سجّل المتوقع، والفعلّي فقط عند التنفيذ.
- لو الـ Standard price 225 وسعر الشراء 250 للقطعة والإعداد بيثبت الفرق عند الاستلام: مدين مخزون 4,500 + مدين فرق سعر 500 = دائن GR/IR بقيمة 5,000. المتوسط المتحرك ممكن يختلف خصوصًا لو تغطية المخزون غير كافية، وMaterial Ledger مش هو إعداد التحكم في السعر.
- استلام ظاهر من غير قيد FI: اتأكد الأول من تقييم الاستلام والـ Movement type وسياق المستند؛ ما تفترضش الفشل وما تكررش الاستلام.

**تطبيق مرجعي (ST00 / 2023، مش حالة NIS أو تنفيذ شخصي):** [FI-P17-010](/ar/build/fi/p17/#FI-P17-010)، [FI-P18-004](/ar/build/fi/p18/#FI-P18-004)، [FI-P18-005](/ar/build/fi/p18/#FI-P18-005)، [FI-P18-006](/ar/build/fi/p18/#FI-P18-006)، [FI-P18-007](/ar/build/fi/p18/#FI-P18-007). لو عديت فحص التقييم، ممكن القيد يتسجل لكن على مخزون أو Cost object غير المطلوب.

[SAP Learning: الـ General Ledger والعمليات المتكاملة](https://learning.sap.com/courses/applying-business-processes-in-accounting-and-financial-close/understanding-the-general-ledger-in-the-context-of-integrated-business-processes_c9463129-6cb7-4a7b-b592-81841ed1cc97)، مرجع للمفهوم وليس لشاشات GUI المذكورة.
