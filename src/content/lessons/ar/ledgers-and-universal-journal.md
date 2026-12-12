---
title: "الـ Ledgers والـ Universal Journal"
description: "كيف يخزن S/4HANA كل قيد في جدول واحد، وما هو الـ Ledger الرئيسي، ومتى تحتاج إلى Ledger ثانٍ."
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

في أنظمة SAP القديمة، كان لكل من FI وCO ومحاسبة الأصول ودفتر المواد جداوله الخاصة، وكان الإقفال الشهري يعني مطابقتها. في S/4HANA يدخل كل سطر في جدول واحد، ACDOCA، اسمه الـ Universal Journal. وهذا أكبر تغيير لأي شخص قادم من ECC.

## الأفكار الأساسية

- **ACDOCA.** سطر واحد لكل بند في القيد، فيه حساب الأستاذ العام ومركز التكلفة ومركز الربح والقطاع والأصل والمادة والمبالغ بعدة عملات في الصف نفسه.
- **الـ Ledger الرئيسي (0L).** الـ Ledger الذي يحمل الدفاتر وفق المبدأ المحاسبي للمجموعة، وغالبًا IFRS. وكل Company code يرتبط به تلقائيًا.
- **الـ Ledgers غير الرئيسية.** Ledgers إضافية لمبدأ محاسبي مختلف، مثل المعايير المحلية أو الضرائب. تستقبل القيود المختلفة فقط، أو نسخة كاملة، حسب نوع الـ Ledger.
- **الـ Extension ledgers.** Ledgers خفيفة تخزن سطور التسوية فقط فوق Ledger أساسي. ومفيدة لتسويات الإدارة.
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
