---
title: "الـ Ledgers والـ Universal Journal"
description: "كيف يدمج ACDOCA البنود الفعلية لـFI وCO، وما الفرق بين الـ Leading ledgers والـ Non-leading ledgers والـ Extension ledgers."
course: sap-fi-foundations
module: إعدادات الـ General Ledger
moduleOrder: 3
order: 1
duration: 20 min
tcodes:
  - FINSC_LEDGER
lang: ar
cover: "/images/blog/ar-lesson-ledgers-and-universal-journal-cover.jpg"
coverAlt: "غلاف درس: الـ Ledgers والـ Universal Journal"
draft: false
---

## لماذا يهم

يدمج ACDOCA بنود FI وCO الفعلية مع بيانات فعلية ذات صلة من الـ Asset Accounting والـ Margin Analysis والـ Material Ledger. ولا يعني ذلك وجود صف واحد لكل معاملة، فالـ Entry view والبنود الخاصة بكل دفتر يخدمان أغراضًا مختلفة.

## الأفكار الأساسية

- **ACDOCA.** قد يحمل البند الفعلي مبالغ بالعملات وتعيينات الحساب. وقد تنتج المعاملة عدة بنود، منها بنود لدفاتر مختلفة. يحتفظ `BKPF` بالـ Document header، ويظل `BSEG` مستخدمًا لبنود الـ Entry view عند انطباقه.
- **الـ Leading ledger (0L).** الـ Ledger الذي يحمل الدفاتر وفق المبدأ المحاسبي للمجموعة، وغالبًا IFRS. وكل Company code يرتبط به تلقائيًا.
- **الـ Ledgers القياسية غير الرئيسية.** تدعم المحاسبة المتوازية. تصل القيود المشتركة عادة إلى الدفاتر القياسية المعيّنة، ويمكن حصر القيد الخاص بمبدأ محاسبي محدد باستخدام الـ Ledger group.
- **الـ Extension ledgers.** تخزّن قيود تسويتها الخاصة فوق دفتر أساس. يتضمن تقرير الـ Extension ledger بيانات الـ Underlying ledger وقيود الامتداد نفسه. تنطبق خطوات إعداد GUI وIMG أدناه على بيئة التدريب المناسبة في الـ On-premise أو Cloud Private Edition.
- **العملات لكل Ledger.** كل تركيبة من Ledger وCompany code تحدد عملاتها، مثل عملة الـ Company code والـ Group currency.

## في النظام


![خطوات الدرس والـ T-codes: الـ Ledgers والـ Universal Journal](/images/blog/ar-lesson-ledgers-and-universal-journal-figure.webp)
| الخطوة | المكان | ماذا تفعل |
| --- | --- | --- |
| راجع الـ Ledgers | FINSC_LEDGER | تأكد أن 0L هو الرئيسي وأضف غيره عند الحاجة |
| اضبط إعدادات الـ Company code | SPRO > Financial Accounting > Financial Accounting Global Settings > Ledgers > Ledger > Define Settings for Ledgers and Currency Types | العملات والـ Fiscal year variant لكل Company code |
| المبادئ المحاسبية | المنطقة نفسها في الـ IMG > Define Accounting Principles واربطها بمجموعات الـ Ledgers | IFRS والمعايير المحلية |

إذا كانت إعدادات الـ Company code في الـ Ledger غير مكتملة، تفشل القيود برسالة تقول إن إعدادات الـ Ledger ناقصة للـ Company code. وفي أنظمة التدريب يظهر هذا غالبًا كالخطأ FINS_ACDOC_CUST201. والحل هو استكمال ربط الـ Company code في إعدادات الـ Ledger، لا تغيير القيد.

## أخطاء شائعة

- إنشاء Ledger غير رئيسي "للاحتياط". كل Ledger يضيف عملًا في الإقفال الشهري.
- تغيير إعدادات العملات بعد وجود قيود. خطط للعملات قبل أول مستند.

## تدريب

افتح إعدادات الـ Ledger للـ Company code الخاص بك، واكتب الـ Leading ledger والعملات والـ Fiscal year variant الذي يستخدمه.

## قراءة مرتبطة ومراجع رسمية

- [الـ Universal Journal مع مثال فاتورة مورد](/ar/blog/universal-journal-acdoca/)
- [SAP Help: الأسئلة الشائعة عن الـ Universal Journal](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/3eb1567cf97543c08087efb0936964e6/8b8e5695c4dc4749a706f9fa2f6bda92.html)
- [SAP Learning: إعدادات الـ General Ledger والدفاتر](https://learning.sap.com/courses/customizing-core-settings-in-financial-accounting-in-sap-s4hana/checking-the-basic-settings-in-general-ledger-g-l-accounting)
