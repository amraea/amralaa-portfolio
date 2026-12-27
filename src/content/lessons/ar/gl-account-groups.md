---
title: "الـ Account groups والأرباح المحتجزة"
description: "كيف تُستخدم الـ Account groups لتنظيم الـ G/L accounts حسب الـ Number range وشكل الشاشة، ولماذا يجب أن يوجد حساب الأرباح المحتجزة قبل أول نهاية سنة."
course: sap-fi-foundations
module: الـ Master data للـ General Ledger
moduleOrder: 4
order: 1
duration: 15 min
tcodes:
  - OBD4
  - OB53
lang: ar
cover: "/images/blog/ar-lesson-gl-account-groups-cover.jpg"
coverAlt: "غلاف درس: الـ Account groups والأرباح المحتجزة"
draft: false
---

## لماذا يهم

قبل أن تنشئ G/L accounts تحتاج إلى Account groups. فهي تحدد الـ Number range الذي يجب أن يقع فيه الحساب، والحقول التي تظهر عند إنشائه.

## الأفكار الأساسية

- **الـ Account group.** تُعرَّف لكل Chart of accounts. ومن المجموعات المعتادة الأصول والالتزامات وحقوق الملكية والإيرادات والمصروفات والحسابات البنكية، ولكل منها Number range من وإلى.
- **الـ Field selection.** كل مجموعة تستطيع أن تجعل حقول الـ Master data إلزامية أو اختيارية أو مخفية في FS00.
- **نوع حساب قائمة الدخل.** كل حساب في قائمة الدخل يحمل نوعًا يشير إلى حساب أرباح محتجزة. وفي نهاية السنة يرحّل SAP صافي رصيد قائمة الدخل إلى هذا الحساب.
- **حساب الأرباح المحتجزة.** يُعرَّف في OB53. ومن غيره لا تستطيع حفظ حساب في قائمة الدخل.

## في النظام


![خطوات الدرس والـ T-codes: الـ Account groups والأرباح المحتجزة](/images/blog/ar-lesson-gl-account-groups-figure.webp)
| الخطوة | المعاملة | ماذا تفعل |
| --- | --- | --- |
| عرّف الـ Account groups | OBD4 | المجموعات والـ Number ranges لكل Chart of accounts |
| عرّف الأرباح المحتجزة | OB53 | نوع حساب قائمة الدخل X إلى حساب حقوق ملكية |

## أخطاء شائعة

- تداخل النطاقات بين المجموعات، مما يسمح بإنشاء حساب مصروف على أنه أصل.

## تدريب

أنشئ Account groups لدليل حساباتك بنطاقات واضحة غير متداخلة، واضبط حساب الأرباح المحتجزة.
