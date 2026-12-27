---
title: "الـ House banks والحسابات البنكية"
description: "إعداد بنوك الشركة وحساباتها حتى يمكن ترحيل المدفوعات وكشوف الحساب البنكية."
course: sap-fi-subledgers-and-closing
module: محاسبة البنوك
moduleOrder: 4
order: 1
duration: 15 min
tcodes:
  - FI12_HBANK
  - FI01
  - FS00
lang: ar
cover: "/images/blog/ar-lesson-house-banks-cover.jpg"
coverAlt: "غلاف درس: الـ House banks والحسابات البنكية"
draft: false
---

## لماذا يهم

كل عملية سداد وكل كشف حساب بنكي يحتاج أن يعرف أي بنك وأي G/L account يستخدم. وهذا الربط هو الـ House bank.

## الأفكار الأساسية

- **الـ Bank key.** السجل الرئيسي للبنك (الاسم وSWIFT والفرع)، ويُنشأ في دليل البنوك.
- **الـ House bank.** معرّف من خمسة أحرف لبنك يستخدمه الـ Company code، مثل CIB01.
- **الـ Account ID.** كل حساب لدى هذا البنك، ومربوط بحساب بنك في الـ General Ledger.
- **الـ Master data للحساب البنكي.** في S/4HANA يُدار الحساب البنكي نفسه في تطبيق Fiori المسمى Manage Bank Accounts، ويشير حساب الـ House bank إليه.
- **الحساب الرئيسي والـ Clearing accounts.** الممارسة الجيدة هي حساب بنك رئيسي واحد في الـ General Ledger، مع Clearing accounts للمقبوضات والمدفوعات، حتى يطابق الحساب الرئيسي كشف البنك تمامًا.

## في النظام


![خطوات الدرس والـ T-codes: الـ House banks والحسابات البنكية](/images/blog/ar-lesson-house-banks-figure.webp)
| الخطوة | المكان | ماذا تفعل |
| --- | --- | --- |
| دليل البنوك | FI01 | أنشئ الـ Bank key |
| الـ G/L accounts | FS00 | الـ Main bank account والـ Clearing accounts |
| الـ House bank والـ Account ID | FI12_HBANK | اربط البنك والحساب والـ General Ledger |
| الحساب البنكي | Fiori: Manage Bank Accounts | رقم الحساب وIBAN والعملة |

## أخطاء شائعة

- ترحيل المدفوعات مباشرة إلى الـ Main bank account، فلا تستطيع معرفة أي المدفوعات خرجت فعلًا من البنك.

## تدريب

أنشئ بنكًا داخليًا بمعرّف حساب واحد، واربطه بحساب بنك رئيسي في الـ General Ledger، واستخدمه في F-53.
