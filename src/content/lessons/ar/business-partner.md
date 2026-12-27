---
title: "الـ Business partners: العملاء والموردون في S/4HANA"
description: "لماذا يُنشأ العملاء والموردون من خلال BP، وما هي الأدوار (Roles)، وكيف تُملأ بيانات FI."
course: sap-fi-subledgers-and-closing
module: الـ Business partners
moduleOrder: 1
order: 1
duration: 20 min
tcodes:
  - BP
lang: ar
cover: "/images/blog/ar-lesson-business-partner-cover.jpg"
coverAlt: "غلاف درس: الـ Business partners: العملاء والموردون في S/4HANA"
draft: false
---

## لماذا يهم

في SAP S/4HANA تُدار بيانات العملاء والموردين من خلال الـ Business partner. يستخدم المثال معاملة `BP` في SAP GUI للـ On-premise أو Cloud Private Edition. أما في Public Edition، فاستخدم تطبيق Fiori المناسب والدور المخصص لك.

## الأفكار الأساسية

- **شريك واحد وأدوار كثيرة.** يُستخدم `FLVN00` للمحاسبة المالية للمورد (FI/AP)، و`FLVN01` للمشتريات (MM)، و`FLCU00` للمحاسبة المالية للعميل (FI/AR)، و`FLCU01` للمبيعات (SD). تشمل أدوار FI بيانات الـ Company code، ويشمل دورا المشتريات والمبيعات بيانات منظمة المشتريات والـ Sales area على الترتيب.
- **Customer Vendor Integration (CVI).** في الخلفية ما زال SAP ينشئ سجلات العملاء والموردين الكلاسيكية ويحافظ على تطابقها مع BP.
- **التجميع والـ Number ranges.** يحدد تجميع الـ Business partner نطاق رقمه. وفي اتجاه الإنشاء من الـ Business partner إلى العميل أو المورد، يربط CVI التجميع بالـ Account group. إذا فُعّل خيار Same Number، فلا بد أن تقبل المجموعة الترقيم الخارجي وأن يقع رقم الـ Business partner ضمن نطاقها. وإذا لم يُفعّل، يتبع رقم العميل أو المورد إعداد الترقيم الخاص به وقد يختلف عن رقم الشريك.
- **بيانات الـ Company code.** في دور FI تمدّ الشريك إلى Company code مع الـ Reconciliation account والـ Payment terms والـ Payment methods والـ Sort key.

## في النظام


![خطوات الدرس والـ T-codes: الـ Business partners: العملاء والموردون في S/4HANA](/images/blog/ar-lesson-business-partner-figure.webp)
| الخطوة | المكان | ماذا تفعل |
| --- | --- | --- |
| أنشئ الشريك | BP | اختر منظمة أو شخصًا، والتجميع |
| أضف دور FI | BP > Change role | FLVN00 للموردين أو FLCU00 للعملاء |
| مدّه إلى Company code | BP > زر Company Code | الـ Reconciliation account والـ Payment terms |
| إعدادات CVI | SPRO > Cross-Application Components > Master Data Synchronization | ربط الـ Number ranges والتجميع |

## أخطاء شائعة

- إنشاء الشريك من غير بيانات الـ Company code، ثم فشل ترحيل الفاتورة برسالة "vendor not defined in company code".
- افتراض أن اختلاف الأرقام يعني وجود خطأ. إذا كان مطلوبًا توحيد الرقم، فتحقق من خيار Same Number وربط CVI والنطاق الخارجي للـ Account group.

## تدريب

أنشئ موردًا واحدًا وعميلًا واحدًا في BP للـ Company code الخاص بك، مع الـ Reconciliation accounts والـ Payment terms.

## التحقق والمراجع

سجّل رقم الـ Business partner ورقم العميل أو المورد المقابل. راجع إعداد الترقيم قبل اعتبار اختلافهما خطأً، ثم تحقق من دور FI والـ Company code والـ Reconciliation account والـ Payment terms.

- [SAP Learning: إدارة الـ Business partners](https://learning.sap.com/courses/customizing-core-settings-in-financial-accounting-in-sap-s4hana/managing-business-partners)
- [SAP Learning: بيانات الـ Business partners في Public Edition](https://learning.sap.com/courses/implementing-sap-s-4hana-cloud-public-edition-sourcing-and-procurement/maintaining-business-partner-master-data_b4f2836d-945e-4ee9-a1b4-312f32d42c6f)
- [تمرين P09: إعداد الـ Business partner](/ar/build/fi/p09/).
