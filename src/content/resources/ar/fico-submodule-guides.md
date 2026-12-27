---
title: "أدلة موديولات SAP FICO"
description: "خريطة لكل موديولات FICO: ماذا يفعل كل موديول، والأسئلة التي يجيب عنها للإدارة، وأين تدرسه على هذا الموقع."
kind: guide
order: 4
updated: 2026-12-13
lang: ar
draft: false
---

كل قسم هنا يشرح موديولًا واحدًا بكلمات بسيطة، ثم يرسلك إلى الدروس التي تشرحه خطوة بخطوة. كل الدروس مجانية.

## الـ General Ledger (FI-GL)

قلب المحاسبة المالية. يحتوي على الـ Chart of accounts وكل قيود اليومية والدفاتر وميزان المراجعة. في S/4HANA يصل كل سطر إلى الـ Universal Journal.

- الأسئلة التي يجيب عنها: ما ميزانيتنا اليوم؟ وأي حساب رُحّل عليه، ومن رحّله، ومتى؟
- ادرسه: [ما هو SAP FI وأين يقع](/ar/learn/sap-fi-foundations/what-is-sap-fi/)، [الـ Chart of accounts](/ar/learn/sap-fi-foundations/chart-of-accounts/)، [إنشاء الـ G/L accounts](/ar/learn/sap-fi-foundations/creating-gl-accounts/)، [الـ Ledgers والـ Universal Journal](/ar/learn/sap-fi-foundations/ledgers-and-universal-journal/)، [الـ Document types والـ Number ranges](/ar/learn/sap-fi-foundations/document-types-and-number-ranges/)، [الـ Posting keys](/ar/learn/sap-fi-foundations/posting-keys/)، [الـ Field status: أي الحقول تظهر في القيد](/ar/learn/sap-fi-foundations/field-status/)، [أول قيد يومية لك](/ar/learn/sap-fi-foundations/first-journal-entry/)

## الموردون (FI-AP)

كل ما تدين به الشركة لمورديها: الفواتير والإشعارات الدائنة والدفعات المقدمة والمدفوعات.

- الأسئلة التي يجيب عنها: كم ندين ولمن؟ وما المستحق هذا الأسبوع؟ وهل دفعنا مرتين؟
- ادرسه: [الـ Business partners: العملاء والموردون في S/4HANA](/ar/learn/sap-fi-subledgers-and-closing/business-partner/)، [فواتير الموردين](/ar/learn/sap-fi-subledgers-and-closing/vendor-invoices/)، [الدفعات المقدمة للموردين](/ar/learn/sap-fi-subledgers-and-closing/vendor-down-payments/)، [المدفوعات الصادرة والـ Payment run](/ar/learn/sap-fi-subledgers-and-closing/outgoing-payments/)

## العملاء (FI-AR)

كل ما يدين به العملاء للشركة: الفواتير والتحصيل والـ Dunning والائتمان.

- الأسئلة التي يجيب عنها: من لم يدفع؟ وما عمر الدين؟ ومن يحتاج خطاب تذكير؟
- ادرسه: [فواتير العملاء](/ar/learn/sap-fi-subledgers-and-closing/customer-invoices/)، [المقبوضات وفروق السداد](/ar/learn/sap-fi-subledgers-and-closing/incoming-payments/)، [الـ Dunning: تذكير العملاء](/ar/learn/sap-fi-subledgers-and-closing/dunning/)

## محاسبة البنوك (FI-BL)

الـ House banks والحسابات البنكية وكشوف الحساب الإلكترونية ومقاصة المدفوعات.

- الأسئلة التي يجيب عنها: هل رصيد البنك يطابق الدفاتر؟ وأي مدفوعات ما زالت في الطريق؟
- ادرسه: [الـ House banks والحسابات البنكية](/ar/learn/sap-fi-subledgers-and-closing/house-banks/)، [كشوف الحساب البنكية والتسوية](/ar/learn/sap-fi-subledgers-and-closing/bank-statements/)

## الـ Asset Accounting (FI-AA)

دورة حياة الأصل الثابت: الاقتناء والرسملة والإهلاك والتحويل والبيع والتكهين، بكل تقييم يطلبه القانون.

- الأسئلة التي يجيب عنها: ما صافي القيمة الدفترية لأصولنا؟ وما الإهلاك الذي يدخل هذا الشهر؟
- ادرسه: [إعداد الـ Asset Accounting](/ar/learn/sap-fi-subledgers-and-closing/asset-accounting-setup/)، [إنشاء الأصول واقتناؤها](/ar/learn/sap-fi-subledgers-and-closing/asset-acquisition/)، [الـ Depreciation run وإقفال سنة الأصول](/ar/learn/sap-fi-subledgers-and-closing/depreciation-and-asset-year-end/)

## الإقفال (FI-GL مع CO)

إقفال الشهر والسنة: الاستحقاقات وإعادة التقييم وإعادة التبويب والتسوية والـ Balance carryforward وفتح الفترة الجديدة.

- ادرسه: [الـ Fiscal year variant والـ Posting periods](/ar/learn/sap-fi-foundations/fiscal-year-and-posting-periods/)، [إقفال نهاية الشهر في FI](/ar/learn/sap-fi-subledgers-and-closing/month-end-close/)، [إقفال نهاية السنة والقوائم المالية](/ar/learn/sap-fi-subledgers-and-closing/year-end-close/)، [الأرصدة الافتتاحية ونقل البيانات](/ar/learn/sap-fi-subledgers-and-closing/opening-balances/)

## الـ Cost Center Accounting (CO-OM-CCA)

أين توجد التكاليف غير المباشرة ومن المسؤول عنها: التخطيط والفعلي والتوزيعات وأسعار الأنشطة.

- ادرسه: [ما هو CO وعلاقته بـ FI](/ar/learn/sap-co-controlling/co-controlling-basics/)، [الـ Cost elements والـ Cost centers](/ar/learn/sap-co-controlling/co-cost-elements-and-cost-centers/)، [الـ Activity types والـ Statistical Key Figures والتخطيط](/ar/learn/sap-co-controlling/co-activity-types-and-planning/)، [الـ Assessment والـ Distribution والتوزيعات الدورية](/ar/learn/sap-co-controlling/co-allocations/)

## الـ Internal orders (CO-OM-OPA)

تجميع تكاليف مهمة قصيرة أو فعالية أو مشروع صغير، ثم تسويتها إلى المستقبل النهائي.

- ادرسه: [الـ Internal orders والتسوية](/ar/learn/sap-co-controlling/co-internal-orders/)

## تكلفة المنتج (CO-PC)

تكلفة ما تصنعه الشركة: تقديرات التكلفة القياسية والـ Production orders والـ WIP والانحرافات والـ Material Ledger.

- ادرسه: [تكاليف المنتج والـ Standard cost estimate](/ar/learn/sap-co-controlling/co-product-costing/)، [الـ Production orders والـ WIP والانحرافات والـ Material Ledger](/ar/learn/sap-co-controlling/co-production-orders-and-ml/)

## الـ Profit Center Accounting والـ Margin Analysis (EC-PCA وCO-PA)

النتائج حسب قطاع العمل والمنتج والعميل والمنطقة.

- ادرسه: [الـ Profit centers والـ Segments](/ar/learn/sap-co-controlling/co-profit-centers-and-segments/)، [الـ Margin Analysis](/ar/learn/sap-co-controlling/co-margin-analysis/)، [إقفال CO الشهري والتقارير](/ar/learn/sap-co-controlling/co-month-end-and-reports/)

## SAP Joule ووكلاء الذكاء الاصطناعي في المالية

طبقة الذكاء الاصطناعي التي تضيفها الآن S/4HANA Cloud وSAP Business Suite فوق هذه الموديولات.

- ادرسه: [كورس SAP Joule ووكلاء الذكاء الاصطناعي في المالية](/ar/learn/sap-joule-ai/) كاملًا

## ثم اختبر نفسك

- الامتحانات المؤقتة والمحاكي في [التدريب](/ar/practice/) بعد تسجيل الدخول.
- أسئلة المقابلات لكل المستويات في [قسم المقابلات](/ar/interview/).
