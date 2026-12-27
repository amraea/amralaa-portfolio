---
title: "كشوف الحساب البنكية والتسوية"
description: "ترحيل كشوف الحساب يدويًا أو إلكترونيًا، وتسوية المدفوعات التي تؤكدها."
course: sap-fi-subledgers-and-closing
module: محاسبة البنوك
moduleOrder: 4
order: 2
duration: 20 min
tcodes:
  - FF67
  - FF_5
  - FEBAN
lang: ar
cover: "/images/blog/ar-lesson-bank-statements-cover.jpg"
coverAlt: "غلاف درس: كشوف الحساب البنكية والتسوية"
draft: false
---

## لماذا يهم

التسوية البنكية تثبت أن النقدية في SAP تطابق النقدية في البنك. والمراجعون يفحصونها كل شهر.

## الأفكار الأساسية

- **الـ Manual bank statement (FF67).** أدخل كل سطر من الكشف الورقي أو ملف PDF مع كود عملية يحدد الـ Posting rule.
- **الـ Electronic bank statement (FF_5).** يستورد ملفات MT940 أو CAMT.053 أو ما يشبهها ويرحّلها تلقائيًا.
- **الـ Posting rules.** تحوّل العملية البنكية (مثل تحويل لمورد) إلى قيود: تسوية Clearing account المدفوعات، وجعل الـ Main bank account مدينًا أو دائنًا.
- **الـ Post-processing (FEBAN).** الأسطر التي لم يستطع SAP مطابقتها تُعالج هنا يدويًا.

## في النظام


![خطوات الدرس والـ T-codes: كشوف الحساب البنكية والتسوية](/images/blog/ar-lesson-bank-statements-figure.webp)
| الخطوة | المعاملة | ماذا تفعل |
| --- | --- | --- |
| إدخال يدوي | FF67 | رأس الكشف والأسطر |
| استيراد ملف | FF_5 | الصيغة والملف ومعاملات الترحيل |
| معالجة الأسطر غير المطابقة | FEBAN | حدد العميل أو المورد أو الحساب |

## أخطاء شائعة

- ترك بنود في FEBAN في نهاية الشهر، فلا تصل الـ Clearing accounts البنكية إلى صفر أبدًا.

## تدريب

أدخل كشف حساب يدويًا يؤكد سداد المورد من الـ Payment run، وتأكد أن الـ Clearing account تمت تسويته.
