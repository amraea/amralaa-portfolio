---
title: "الـ Universal Journal (ACDOCA) بكلام بسيط"
description: "كيف يدمج ACDOCA بنود FI وCO الفعلية، وما دور BKPF وBSEG، وكيف تقرأ القيود بحسب الـ Ledger."
date: 2026-12-12
category: S/4HANA Finance
tags:
  - ACDOCA
  - Universal Journal
  - S/4HANA
  - Reporting
lang: ar
cover: "/images/blog/ar-universal-journal-acdoca-cover.jpg"
coverAlt: "شبكة بنود موحّدة لدفتر اليومية العام"
draft: false
---

في SAP S/4HANA، يُعد ACDOCA الجدول الرئيسي للبنود الفعلية في الـ Universal Journal. ويجمع بنود المحاسبة المالية (FI) والرقابة الإدارية (CO) مع البيانات الفعلية ذات الصلة من الـ Asset Accounting والـ Margin Analysis والـ Material Ledger. ويزيل الحاجة التقليدية لمطابقة مخزنين منفصلين لبيانات FI وCO لهذه البنود، لا كل أعمال المطابقة عند الإقفال.

## ما هو

قد تنتج المعاملة الواحدة عدة بنود، وقد ينشئ الترحيل في دفاتر متوازية سجلات لكل دفتر معني. قد يتضمن البند الـ Ledger (`RLDNR`) والـ Company code (`RBUKRS`) والـ G/L account (`RACCT`) والـ Cost center (`RCNTR`) والـ Profit center (`PRCTR`) ومبالغ بالعملات المطبقة.

![خريطة موضوعات المقال: الـ Universal Journal (ACDOCA) بكلام بسيط](/images/blog/ar-universal-journal-acdoca-figure.webp)

## ماذا يحل محله

- دُمج كثير من هياكل البنود الفعلية والأرصدة القديمة، ولم تختفِ كل جداول المحاسبة أو عناصر التوافق.
- يحتفظ `BKPF` بالـ Document header، ويُستخدم `BSEG` لبنود الـ Entry view عند انطباقه. أما الـ General Ledger view فيتبع الدفتر، وقد تظهر فيه بنود مشتقة أو مقسمة إضافية.
- تستمر ضوابط مطابقة البنوك والـ Open items والأرصدة بين الشركات والأصول والأرصدة الافتتاحية حيث تنطبق؛ فهي تعالج مخاطر مختلفة.

الـ Cost elements أصبحت الآن G/L accounts من نوع تكاليف أولية أو ثانوية. وهذا يفاجئ كثيرًا من مستخدمي CO في البداية.

## ماذا يعني في العمل اليومي

- **راجع الـ Ledger والعملة.** انتقل إلى البنود عندما يتيح التقرير ذلك، ولا تجمع نسخ المعاملة نفسها من دفاتر أستاذ متوازية.
- **راجع تعيينات الحساب.** إذا غاب Cost center أو ربح متوقع، تحقق من قواعد اشتقاقه ومن انطباق الحقل على البند.
- **الـ Ledgers موجودة في الجدول نفسه.** القيد على الـ Leading ledger وعلى Ledger غير رئيسي صفوف بقيم Ledger مختلفة.

## الخلاصة

عند توفر SAP GUI ومعاملة `FB03`، قارن الـ Entry view بالـ General Ledger view للدفتر المختار. وفي الإصدارات الأخرى، استخدم تطبيق قيود اليومية المتاح. تحقق من الدفتر والعملة قبل مطابقة الأرصدة.

## مثال عملي ومراجع

في فاتورة صيانة افتراضية بقيمة ١٠٠٠ جنيه، اجعل مصروف الصيانة مدينًا مع إسناده إلى الـ Cost center MAINT، واجعل حساب المورد دائنًا. تُظهر FI المصروف والالتزام، ويمكن لـCO عرض تكلفة مركز الصيانة من بند المصروف المدمج. استخدم الدفتر والعملة نفسيهما في التقريرين.

- [درس الـ Ledgers والـ Universal Journal](/ar/learn/sap-fi-foundations/ledgers-and-universal-journal/)
- [كورس أساسيات SAP FI](/ar/learn/sap-fi-foundations/)
- [SAP Help: الأسئلة الشائعة عن الـ Universal Journal](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/3eb1567cf97543c08087efb0936964e6/8b8e5695c4dc4749a706f9fa2f6bda92.html)
- [SAP Learning: الـ General Ledger والعمليات المتكاملة](https://learning.sap.com/courses/applying-business-processes-in-accounting-and-financial-close/understanding-the-general-ledger-in-the-context-of-integrated-business-processes_c9463129-6cb7-4a7b-b592-81841ed1cc97)
