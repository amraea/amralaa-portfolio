---
title: "فواتير الموردين"
description: "ترحيل فاتورة مباشرة في FI بالمعاملة FB60، وكيف تختلف عن فاتورة الـ Purchase order في MIRO، وكيف تحدد الـ Payment terms تاريخ الاستحقاق."
course: sap-fi-subledgers-and-closing
module: الحسابات الدائنة
moduleOrder: 2
order: 1
duration: 20 min
tcodes:
  - FB60
  - MIRO
  - FBL1N
lang: ar
cover: "/images/blog/ar-lesson-vendor-invoices-cover.jpg"
coverAlt: "غلاف درس: فواتير الموردين"
draft: false
---

## لماذا يهم

فواتير الموردين تنشئ الالتزامات التي ستسددها لاحقًا. وطريقة إدخالها تحدد تاريخ الاستحقاق والضريبة والحسابات المتأثرة.

## الأفكار الأساسية

- **FB60.** للفواتير التي ليس لها Purchase order، مثل المرافق أو الأتعاب المهنية. وأنت تختار حساب المصروف بنفسك.
- **MIRO.** للفواتير المرتبطة بـ Purchase order. الـ Logistics invoice verification يطابق الكميات والأسعار مع الـ Purchase order والـ Goods receipt، ويرحّل مقابل GR/IR.
- **الـ Payment terms.** تُضبط على المورد وتُنسخ إلى الفاتورة. وتحسب تاريخ الأساس وتاريخ الاستحقاق وأي خصم نقدي.
- **الـ Tax code.** يحدد حساب الضريبة ونسبتها. ومع "Calculate tax" يضيف SAP سطر الضريبة تلقائيًا.
- **الـ Document type.** FB60 يستخدم KR، وMIRO يستخدم RE بشكل افتراضي.

## في النظام


![خطوات الدرس والـ T-codes: فواتير الموردين](/images/blog/ar-lesson-vendor-invoices-figure.webp)
| الخطوة | المعاملة | ماذا تفعل |
| --- | --- | --- |
| أدخل فاتورة بلا Purchase order | FB60 | المورد وتاريخ الفاتورة والمبلغ والضريبة وسطر المصروف |
| أدخل فاتورة بـ Purchase order | MIRO | مرجع الـ Purchase order، وراجع الرصيد |
| اعرض الـ Open items | FBL1N | الفواتير المفتوحة لكل مورد بتواريخ استحقاقها |

## أخطاء شائعة

- استخدام FB60 لفاتورة لها Purchase order، مما يترك حساب GR/IR مفتوحًا للأبد.

## تدريب

رحّل فاتورة مرافق في FB60 مع الضريبة، ثم ابحث عنها كـ Open item في FBL1N وراجع تاريخ استحقاقها.
