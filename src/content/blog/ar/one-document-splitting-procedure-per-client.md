---
title: "إجراء واحد للـ Document splitting لكل الـ Company codes في الـ client: قيد حقيقي؟"
description: "تؤكد SAP Learning أن كل الـ Company codes في الـ client تستخدم نفس إجراء الـ Document splitting. ماذا يعني ذلك للمجموعات ذات الاحتياجات المختلفة في كل دولة؟"
date: 2026-11-19
category: SAP FI
tags:
  - "SAP debates 2026"
  - "Document splitting"
  - "New GL"
  - "Configuration"
lang: ar
draft: false
cover: "/images/blog/edition-03/one-document-splitting-procedure-per-client-cover.jpg"
coverAlt: "تقارير كيانات تتجمع في تقرير واحد"
---

يُعد الـ Document splitting (document splitting) مرة واحدة لكل client، وفي مجموعة بشركات تابعة مختلفة جدًا يجب أن يناسبها جميعًا هذا التصميم الواحد.

## ماذا حدث

تقول SAP Learning إن "كل الـ Company codes في الـ client لا يمكنها إلا استخدام نفس إجراء الـ Document splitting". ويُفعّل التقسيم على مستوى الـ client، مع إمكانية إيقافه لـ Company codes بعينها.

## الرأي المؤيد

الإجراء الواحد يفرض تصميمًا موحدًا عبر المجموعة: نفس الخصائص (مثل الـ Profit center والـ Segment)، ونفس القواعد، وقوائم مركز مالي قابلة للمقارنة. وهذا الاتساق مفيد لتقارير المجموعة والخدمات المشتركة.

## الرأي المعارض

تجده المجموعات ذات الاحتياجات المحلية المختلفة مقيدًا. فالدولة التي تحتاج التقسيم بخاصية لا يستخدمها الآخرون إما أن تفرضها على الجميع أو تعمل بدونها، والتغييرات المتأخرة في الإجراء صعبة.

## ماذا يعني ذلك لفرق المالية

صمّم التقسيم على مستوى المجموعة مبكرًا بمشاركة كل دولة رئيسية. اتفقوا على الخصائص التي سيحملها كل Company code، وحددوا الـ Company codes التي سيُوقف فيها التقسيم إن وُجدت. واختبروا السيناريوهات المعقدة مثل الدفعات المقدمة والضرائب قبل التشغيل.

## سؤال للنقاش

هل يناسب تصميم واحد للـ Document splitting كل الشركات في مجموعتك؟

## المصادر

- [SAP Learning: Analyzing document splitting (page as of Dec 2026)](https://learning.sap.com/courses/customizing-core-settings-in-financial-accounting-in-sap-s4hana/analyzing-document-splitting)
