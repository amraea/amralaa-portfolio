---
title: "الذكاء الاصطناعي في الـ Asset Accounting بـ SAP: شرح الإهلاك واقتراح الـ Settlement rules"
description: "ثلاث خصائص ذكاء اصطناعي في الـ Asset Accounting بـ SAP S/4HANA: شرح الـ Depreciation keys، وشرح أرقام الأصول الثابتة، واقتراح الـ Settlement rules لرسملة الأصول."
date: 2026-12-16
category: S/4HANA Finance
tags:
  - SAP Business AI
  - Daily FICO topics
  - Asset accounting
  - Depreciation
lang: ar
draft: false
cover: "/images/blog/edition-03/ai-in-sap-asset-accounting-cover.jpg"
coverAlt: "خط قيمة أصل يتناقص مع إشارة مساعد ذكي بجانبه"
---

"لماذا إهلاك هذا الأصل بهذا المبلغ؟" من أكثر الأسئلة التي يتلقاها محاسب الأصول. وقد أضافت SAP خصائص ذكاء اصطناعي تجيب عنه بلغة بسيطة.

## شرح الـ Depreciation key (الربع الرابع 2025)

يذكر ملخص الربع الرابع 2025 خاصية **AI-assisted depreciation key explanation** لـ SAP S/4HANA Cloud Private Edition، وهي متاحة بشكل عام. تشرح الـ Depreciation keys وطرق حسابها بلغة بسيطة. وتقدّر SAP انخفاض الجهد في تحديد الـ Depreciation keys أثناء التطبيق بنسبة تصل إلى 75%، وانخفاض الجهد في الرد على استفسارات الأصول بنسبة تصل إلى 90%.

## شرح أرقام الأصول الثابتة (الربع الأول 2026)

يضيف ملخص الربع الأول 2026 خاصية **AI-assisted fixed asset key figures explanation**، لنفس النسخة ومتاحة بشكل عام أيضًا. تشرح مصدر القيم المعروضة وطريقة حساب أرقام مثل الإهلاك، بما في ذلك أثر الاقتناء في منتصف السنة والـ Depreciation keys.

## اقتراح الـ Settlement rule لرسملة الأصول (الربع الأول 2026)

يذكر نفس الإصدار خاصية **AI-assisted settlement rule proposal for asset capitalization**. تقترح الـ Settlement rules لإجراءات الاستثمار: تحدد الجهات المستقبلة، وتحسب النسب، وتقترح قواعد قابلة للتطبيق. وتقدّر SAP انخفاض الجهد في إنشاء الـ Settlement rules الكاملة بنسبة 50%. وهنا تلتقي الـ Assets under construction بإجراء الاستثمار، فالقاعدة الخاطئة تعني تحميل التكاليف على أصل نهائي خاطئ.

## اكتشاف الحالات غير الطبيعية في الإقفال (الربع الثالث 2026)

يذكر ملخص الربع الثالث 2026 أيضًا **Asset Accounting Anomaly Detection Agent** داخل Financial Closing Assistant، للمساعدة على منع قيود الأصول غير الصحيحة.

## كيف تستفيد منها جيدًا

1. **قارن الشرح بالإعدادات:** الـ Chart of depreciation والـ Depreciation areas والمفاتيح تبقى المرجع.
2. **راجع كل Settlement rule مقترحة:** تأكد من الجهات المستقبلة والنسب قبل الرسملة.
3. **استخدم الشرح في التدريب:** يساعد الأعضاء الجدد في الفريق على فهم سلوك الإهلاك أسرع.

## المصادر

- [SAP News Center: SAP Business AI Release Highlights Q4 2025](https://news.sap.com/2026/01/sap-business-ai-release-highlights-q4-2025/)
- [SAP News Center: SAP Business AI Release Highlights Q1 2026](https://news.sap.com/2026/04/sap-business-ai-release-highlights-q1-2026/)
- [SAP News Center: AI Release Highlights Q3 2026](https://news.sap.com/2026/10/ai-release-highlights-q3-2026/)
