---
title: "شركاء الأعمال: العملاء والموردون في S/4HANA"
description: "لماذا يُنشأ العملاء والموردون من خلال BP، وما هي الأدوار (Roles)، وكيف تُملأ بيانات FI."
course: sap-fi-subledgers-and-closing
module: شركاء الأعمال
moduleOrder: 1
order: 1
duration: 20 min
tcodes:
  - BP
lang: ar
cover: "/images/blog/ar-lesson-business-partner-cover.jpg"
coverAlt: "غلاف درس: شركاء الأعمال: العملاء والموردون في S/4HANA"
draft: false
---

## لماذا يهم

في SAP S/4HANA تُدار بيانات العملاء والموردين من خلال شريك الأعمال. يستخدم المثال معاملة `BP` في SAP GUI للإصدار المحلي أو Cloud Private Edition. أما في Public Edition، فاستخدم تطبيق Fiori المناسب والدور المخصص لك.

## الأفكار الأساسية

- **شريك واحد وأدوار كثيرة.** يُستخدم `FLVN00` للمحاسبة المالية للمورد (FI/AP)، و`FLVN01` للمشتريات (MM)، و`FLCU00` للمحاسبة المالية للعميل (FI/AR)، و`FLCU01` للمبيعات (SD). تشمل أدوار FI بيانات رمز الشركة، ويشمل دورا المشتريات والمبيعات بيانات منظمة المشتريات ومنطقة المبيعات على الترتيب.
- **تكامل العملاء والموردين (CVI).** في الخلفية ما زال SAP ينشئ سجلات العملاء والموردين الكلاسيكية ويحافظ على تطابقها مع BP.
- **التجميع ونطاقات الترقيم.** يحدد تجميع شريك الأعمال نطاق رقمه. وفي اتجاه الإنشاء من شريك الأعمال إلى العميل أو المورد، يربط CVI التجميع بمجموعة الحسابات. إذا فُعّل خيار Same Number، فلا بد أن تقبل المجموعة الترقيم الخارجي وأن يقع رقم شريك الأعمال ضمن نطاقها. وإذا لم يُفعّل، يتبع رقم العميل أو المورد إعداد الترقيم الخاص به وقد يختلف عن رقم الشريك.
- **بيانات الـ Company code.** في دور FI تمدّ الشريك إلى Company code مع حساب المطابقة وشروط السداد وطرق السداد ومفتاح الترتيب.

## في النظام


![خطوات الدرس وأكواد المعاملات: شركاء الأعمال: العملاء والموردون في S/4HANA](/images/blog/ar-lesson-business-partner-figure.webp)
| الخطوة | المكان | ماذا تفعل |
| --- | --- | --- |
| أنشئ الشريك | BP | اختر منظمة أو شخصًا، والتجميع |
| أضف دور FI | BP > Change role | FLVN00 للموردين أو FLCU00 للعملاء |
| مدّه إلى Company code | BP > زر Company Code | حساب المطابقة وشروط السداد |
| إعدادات CVI | SPRO > Cross-Application Components > Master Data Synchronization | ربط نطاقات الترقيم والتجميع |

## أخطاء شائعة

- إنشاء الشريك من غير بيانات الـ Company code، ثم فشل ترحيل الفاتورة برسالة "vendor not defined in company code".
- افتراض أن اختلاف الأرقام يعني وجود خطأ. إذا كان مطلوبًا توحيد الرقم، فتحقق من خيار Same Number وربط CVI والنطاق الخارجي لمجموعة الحسابات.

## تدريب

أنشئ موردًا واحدًا وعميلًا واحدًا في BP للـ Company code الخاص بك، مع حسابات المطابقة وشروط السداد.

## التحقق والمراجع

سجّل رقم شريك الأعمال ورقم العميل أو المورد المقابل. راجع إعداد الترقيم قبل اعتبار اختلافهما خطأً، ثم تحقق من دور FI ورمز الشركة وحساب المطابقة وشروط السداد.

- [SAP Learning: إدارة شركاء الأعمال](https://learning.sap.com/courses/customizing-core-settings-in-financial-accounting-in-sap-s4hana/managing-business-partners)
- [SAP Learning: بيانات شركاء الأعمال في Public Edition](https://learning.sap.com/courses/implementing-sap-s-4hana-cloud-public-edition-sourcing-and-procurement/maintaining-business-partner-master-data_b4f2836d-945e-4ee9-a1b4-312f32d42c6f)
- [تمرين P09: إعداد شريك الأعمال](/ar/build/fi/p09/).
