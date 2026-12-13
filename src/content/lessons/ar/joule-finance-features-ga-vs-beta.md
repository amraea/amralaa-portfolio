---
title: "ميزات الذكاء الاصطناعي المالية: GA وBeta وEarly Adopter"
description: "اقرأ تصنيفات الإصدار من SAP قراءة صحيحة، واعرف أي ميزات مالية صدرت، ولأي إصدار من النظام، وبأي حالة."
course: sap-joule-ai
module: Joule في المالية
moduleOrder: 2
order: 1
duration: 20 min
lang: ar
draft: false
---

## لماذا يهم

أكثر خطأ يضر بالمصداقية في نقاشات الذكاء الاصطناعي هو الوعد بقدرة في مرحلة Beta كأنها قياسية. فالعميل يخطط موعد التشغيل على كلامك. ومعرفة تصنيف الإصدار والإصدار الذي ينطبق عليه تحميكما معًا.

## الأفكار الأساسية

- **General availability (GA).** متاحة للاستخدام الإنتاجي للعملاء المستوفين للمتطلبات.
- **Beta.** متاحة للتجربة وفق شروط Beta، فلا تبنِ عليها إجراءً إنتاجيًا.
- **SAP Early Adopter Care (EAC).** برنامج محدود يستخدم فيه عملاء مختارون القدرة بدعم قريب من SAP، وقد يُغلق التسجيل فيه.
- **GA على مراحل.** كتبت SAP في Q3 2026 أن الإتاحة العامة لعدة Assistants مالية "جارية على مراحل"، فقد تصل لعملاء في أوقات مختلفة.
- **الإصدار مهم.** كثير من الميزات تذكر S/4HANA Cloud Public Edition أو Private Edition. والميزة الخاصة بأحدهما ليست تلقائيًا في الآخر، والـ on premise حديث مختلف.

## في النظام

البنود المالية من Release Highlights الفصلية من SAP بالحالة التي ذكرتها:

| الربع (تاريخ النشر) | البند | الإصدار أو المنتج | الحالة |
| --- | --- | --- | --- |
| Q4 2025 (14 يناير 2026) | AI-assisted allocation run results | S/4HANA Cloud Public | GA |
| Q4 2025 (14 يناير 2026) | AI-assisted depreciation key explanation | S/4HANA Cloud Private | GA |
| Q4 2025 (14 يناير 2026) | Accounting Accruals Agent | SAP Business AI for finance | Beta |
| Q4 2025 (14 يناير 2026) | Cash Management Agent | S/4HANA Cloud Public وPrivate | Beta |
| Q1 2026 (أبريل 2026) | Error explanation | S/4HANA Cloud Public | GA |
| Q1 2026 (أبريل 2026) | معالجة Payment advices بـ SAP Document AI | S/4HANA Cloud Public | GA |
| Q1 2026 (أبريل 2026) | Fixed asset key figures explanation | S/4HANA Cloud Private | GA |
| Q1 2026 (أبريل 2026) | Settlement rule proposal for asset capitalization | S/4HANA Cloud Private | GA |
| Q1 2026 (أبريل 2026) | Dispute Resolution Agent | S/4HANA Cloud Public | Beta |
| Q2 2026 (20 يوليو 2026) | Project Billing Price Verification Agent | S/4HANA Cloud Public | Beta |
| Q3 2026 (26 أكتوبر 2026) | AI-assisted aging work in progress analytics | S/4HANA Cloud Public | GA |
| Q3 2026 (26 أكتوبر 2026) | AI-assisted incoming bill of exchange posting | S/4HANA Cloud Public | GA |
| Q3 2026 (26 أكتوبر 2026) | Assistants: Financial Closing وAccounts Receivable وAccounts Payable وCash and Treasury وFinancial Consolidation وInvoicing | المالية | GA جارية على مراحل |
| Q3 2026 (26 أكتوبر 2026) | Assistants: Tax Compliance وRecurring Receivables | المالية | Early Adopter Care |

لاحظ المسار: ظهر Accounting Accruals Agent في مرحلة Beta في يناير 2026، ثم داخل Financial Closing Assistant الذي بدأت إتاحته العامة في أكتوبر 2026. الحالات تتغير، فاذكر التاريخ دائمًا مع الحالة.

## أخطاء شائعة

- ذكر الحالة بدون التاريخ والإصدار.
- نقل ميزة Private Edition إلى مشروع Public Edition أو العكس.
- فهم "GA جارية على مراحل" على أنها "موجودة عند كل عميل". راجع الـ tenant وSAP for Me.

## تطبيق

1. عميل على S/4HANA Cloud Private Edition يطلب depreciation key explanation. ماذا تراجع قبل أن تقول نعم؟
2. أعد صياغة هذه الجملة لتكون دقيقة: "عند SAP Agent للنزاعات، سنستخدمه عند التشغيل."

## المصادر

- [SAP Business AI: Release Highlights Q4 2025, SAP News, 14 يناير 2026](https://news.sap.com/2026/01/sap-business-ai-release-highlights-q4-2025/)
- [SAP Business AI: Release Highlights Q1 2026, SAP News, أبريل 2026](https://news.sap.com/2026/04/sap-business-ai-release-highlights-q1-2026/)
- [SAP Business AI: Release Highlights Q2 2026, SAP News, 20 يوليو 2026](https://news.sap.com/2026/07/sap-business-ai-release-highlights-q2-2026/)
- [AI Release Highlights Q3 2026, SAP News, 26 أكتوبر 2026](https://news.sap.com/2026/10/ai-release-highlights-q3-2026/)
