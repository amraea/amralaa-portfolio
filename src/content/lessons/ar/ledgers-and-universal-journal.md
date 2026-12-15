---
title: "الـ Ledgers والـ Universal Journal"
description: "كيف يدمج ACDOCA البنود الفعلية لـFI وCO، وما الفرق بين دفاتر الأستاذ الرئيسية وغير الرئيسية ودفاتر الامتداد."
course: sap-fi-foundations
module: إعدادات دفتر الأستاذ العام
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

يدمج ACDOCA بنود FI وCO الفعلية مع بيانات فعلية ذات صلة من محاسبة الأصول وتحليل الهامش ودفتر المواد. ولا يعني ذلك وجود صف واحد لكل معاملة، فعرض الإدخال والبنود الخاصة بكل دفتر يخدمان أغراضًا مختلفة.

## الأفكار الأساسية

- **ACDOCA.** قد يحمل البند الفعلي مبالغ بالعملات وتعيينات الحساب. وقد تنتج المعاملة عدة بنود، منها بنود لدفاتر مختلفة. يحتفظ `BKPF` برأس المستند، ويظل `BSEG` مستخدمًا لبنود عرض الإدخال عند انطباقه.
- **الـ Ledger الرئيسي (0L).** الـ Ledger الذي يحمل الدفاتر وفق المبدأ المحاسبي للمجموعة، وغالبًا IFRS. وكل Company code يرتبط به تلقائيًا.
- **دفاتر الأستاذ القياسية غير الرئيسية.** تدعم المحاسبة المتوازية. تصل القيود المشتركة عادة إلى الدفاتر القياسية المعيّنة، ويمكن حصر القيد الخاص بمبدأ محاسبي محدد باستخدام مجموعة الدفاتر.
- **دفاتر الامتداد (Extension ledgers).** تخزّن قيود تسويتها الخاصة فوق دفتر أساس. يتضمن تقرير دفتر الامتداد بيانات الدفتر الأساسي وقيود الامتداد نفسه. تنطبق خطوات إعداد GUI وIMG أدناه على بيئة التدريب المناسبة في الإصدار المحلي أو Cloud Private Edition.
- **العملات لكل Ledger.** كل تركيبة من Ledger وCompany code تحدد عملاتها، مثل عملة الـ Company code وعملة المجموعة.

## في النظام


![خطوات الدرس وأكواد المعاملات: الـ Ledgers والـ Universal Journal](/images/blog/ar-lesson-ledgers-and-universal-journal-figure.webp)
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

افتح إعدادات الـ Ledger للـ Company code الخاص بك، واكتب الـ Ledger الرئيسي والعملات والـ Fiscal year variant الذي يستخدمه.

## قراءة مرتبطة ومراجع رسمية

- [دفتر اليومية الموحّد مع مثال فاتورة مورد](/ar/blog/universal-journal-acdoca/)
- [SAP Help: الأسئلة الشائعة عن دفتر اليومية الموحّد](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/3eb1567cf97543c08087efb0936964e6/8b8e5695c4dc4749a706f9fa2f6bda92.html)
- [SAP Learning: إعدادات الأستاذ العام والدفاتر](https://learning.sap.com/courses/customizing-core-settings-in-financial-accounting-in-sap-s4hana/checking-the-basic-settings-in-general-ledger-g-l-accounting)
