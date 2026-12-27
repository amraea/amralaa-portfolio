---
title: "الـ Reconciliation accounts والـ Open items"
description: "كيف تظل الـ Subledgers متطابقة مع الـ General Ledger، وكيف تتيح لك حسابات الـ Open items مطابقة القيود المرتبطة ببعضها."
course: sap-fi-foundations
module: الـ Master data للـ General Ledger
moduleOrder: 4
order: 3
duration: 20 min
tcodes:
  - FS00
  - FAGLL03H
  - FAGLB03
  - F-03
lang: ar
cover: "/images/blog/ar-lesson-reconciliation-and-open-items-cover.jpg"
coverAlt: "غلاف درس: الـ Reconciliation accounts والـ Open items"
draft: false
---

## لماذا يهم

ميزان المراجعة يجب أن يساوي الـ Subledgers دائمًا. ويضمن SAP ذلك من خلال الـ Reconciliation accounts. أما إدارة الـ Open items فهي طريقتك لإثبات أن الـ Reconciliation account نظيف في نهاية الشهر.

## الأفكار الأساسية

- **الـ Reconciliation account.** G/L account مرتبط بالعملاء أو الموردين أو الأصول. كل قيد في الـ Subledger يحدّثه في اللحظة نفسها، فلا يوجد شيء تطابقه يدويًا.
- **العادي مقابل الـ Special G/L.** الـ Reconciliation accounts العادية تحمل الفواتير والمدفوعات. أما عمليات الـ Special G/L مثل الدفعات المقدمة أو خطابات الضمان فتُرحَّل إلى Reconciliation accounts بديلة حتى تظهر منفصلة في الميزانية.
- **إدارة الـ Open items.** حساب يظل فيه كل سطر مفتوحًا حتى يُسوّى مع سطر آخر. ويُستخدم للتسوية البنكية وGR/IR والرواتب المستحقة وحسابات مشابهة.
- **الـ Line item display.** يتيح لك رؤية السطور منفردة في التقارير. في S/4HANA البنود متاحة دائمًا في ACDOCA، لكن الإعداد ما زال يؤثر في بعض التقارير.

## في النظام


![خطوات الدرس والـ T-codes: الـ Reconciliation accounts والـ Open items](/images/blog/ar-lesson-reconciliation-and-open-items-figure.webp)
| الخطوة | المعاملة | ماذا تفعل |
| --- | --- | --- |
| اضبط الحساب | FS00 | نوع الـ Reconciliation account أو إدارة الـ Open items |
| اعرض الأرصدة | FAGLB03 | أرصدة الفترات لكل حساب |
| اعرض البنود | FAGLL03H | الـ Open items والمسوّاة |
| سوِّ يدويًا | F-03 | طابق الـ Open items المدينة والدائنة على G/L account |

## أخطاء شائعة

- تفعيل إدارة الـ Open items بعد وجود قيود. فهذا يحتاج إلى برنامج خاص، فاضبطها من أول يوم.

## تدريب

رحّل مبلغًا مدينًا وآخر دائنًا على حساب تسوية بالـ Open items، وتأكد أن الاثنين مفتوحان في تقرير البنود، ثم سوِّهما بالمعاملة F-03.
