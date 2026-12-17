---
title: "مساعد النقدية والخزينة في SAP: تحديد المركز النقدي بالوكلاء"
description: "ماذا يفعل Cash and Treasury Assistant من SAP ووكلاؤه في تحديد المركز النقدي اليومي والتحويلات البنكية، وما الذي تجهزه فرق الخزينة."
date: 2026-12-16
category: S/4HANA Finance
tags:
  - SAP Business AI
  - Daily FICO topics
  - Treasury
  - Cash management
lang: ar
draft: false
cover: "/images/blog/edition-03/sap-cash-and-treasury-assistant-cover.jpg"
coverAlt: "منحنى المركز النقدي مع عملات ومؤشر للسيولة"
---

تحديد المركز النقدي اليومي عمل متكرر: جمع الأرصدة، وإضافة التدفقات المتوقعة، وتحديد أي حساب يموّل أي حساب. ويستهدف Cash and Treasury Assistant من SAP هذا الروتين.

## من Cash Management Agent إلى المساعد

في ملخص الربع الرابع 2025، ذكرت SAP وكيلًا باسم **Cash Management Agent** كإصدار تجريبي لنسختي S/4HANA Cloud Public وPrivate. كان يتوقع أرصدة الإقفال النقدية من الأرصدة الافتتاحية والتدفقات المتوقعة، ويشير إلى العجز أو الفائض مقارنة بسياسات الخزينة، ويقترح تحويلات بنكية.

ثم وصف دليل SAP Sapphire 2026 المساعد بأنه يجمع بين رؤية فورية للنقدية وتوزيع آلي للسيولة وتنبؤ بالتدفقات.

## الوكلاء في إصدار الربع الثالث 2026

تذكر ملخصات الربع الثالث 2026 أن المساعد متاح بشكل عام ويُطرح على مراحل، ومعه ثلاثة وكلاء:

- **Cash Positioning Agent**
- **Bank Relationship Agent**
- **Cash and Treasury Orchestration Agent**

وتقول SAP إن المساعد يتابع مراكز التمويل الداخلي واحتياجاته، ويقترح تحويلات نقدية بين الحسابات البنكية.

## ما تقدّره SAP

تقدّر SAP زيادة إنتاجية العاملين في النقدية والخزينة بنسبة 50%، وانخفاض العمولات والرسوم البنكية بنسبة 10%. هذه تقديرات SAP.

## ما تجهزه

1. **بيانات الحسابات البنكية:** يجب أن يكون كل بنك وحساب معرّفًا بشكل صحيح في Bank Account Management.
2. **بنود السيولة والتدفقات:** دقة التوقعات تعتمد على تصنيف التدفقات الداخلة والخارجة.
3. **سياسات الخزينة:** اكتب الحدود الدنيا للأرصدة والحسابات المستهدفة، لأن الوكيل يقارن بها.
4. **اعتماد التحويلات:** التحويل المقترح ينقل أموالًا حقيقية، فأبقِ إجراءات اعتماد المدفوعات كما هي.

## الخلاصة

المساعد يسرّع اجتماع النقدية الصباحي، لكنه لا يغني عن سياسة الخزينة وراء كل قرار.

## المصادر

- [SAP News Center: AI Release Highlights Q3 2026](https://news.sap.com/2026/10/ai-release-highlights-q3-2026/)
- [SAP News Center: SAP Business AI Release Highlights Q4 2025](https://news.sap.com/2026/01/sap-business-ai-release-highlights-q4-2025/)
- [SAP Sapphire 2026 Innovation News Guide](https://www.sap.com/topics/events/sapphire/innovation-news-guide-2026)
