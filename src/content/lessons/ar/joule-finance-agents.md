---
title: "الـ Agents والـ Assistants المالية"
description: "أي Agents مالية أعلنتها SAP، وكيف تُجمع في Assistants، والعمل المحاسبي وراء Accounting Accruals وFinancial Closing Orchestration وDispute Resolution."
course: sap-joule-ai
module: Joule في المالية
moduleOrder: 2
order: 2
duration: 25 min
lang: ar
draft: false
---

## لماذا يهم

تحمل الـ Agents أسماء أعمال محاسبية تعرفها: الاستحقاقات والمقاصة والنزاعات ومركز النقدية. وإذا فهمت الإجراء استطعت أن تحكم أين يناسب الـ Agent، وما البيانات التي يحتاجها، وأين يجب أن يقرر شخص. وهذا الحكم هو قيمة الاستشاري.

## الأفكار الأساسية

- **الـ Assistants تجمع الـ Agents.** في Q3 2026 ذكرت SAP الـ Assistants المالية والـ Agents داخل كل منها. فمثلًا يضم Financial Closing Assistant الـ Agents: Journal Entry وAccounting Accruals وReceivables and Payables Clearing وAnalytical Business Insights وAsset Accounting Anomaly Detection وFinancial Consistency Analysis وFinancial Closing Orchestration.
- **Accounting Accruals Agent.** يستهدف استحقاقات نهاية الشهر: مصروفات حدثت ولم تصل فاتورتها بعد. والمحاسبة كما هي: مدين المصروف ودائن حساب الاستحقاق أو الالتزام، ثم عكس القيد في الفترة التالية. والذي يتغير هو من يعد المقترح. ذكرته SAP في مرحلة Beta في يناير 2026، ثم داخل Financial Closing Assistant في أكتوبر 2026.
- **Financial Closing Orchestration Agent.** الـ Orchestration Agent ينسق باقي Agents الـ Assistant. تخيل قائمة مهام الإقفال، ومعها Agent يتابع ما انتهى وما يحتاج انتباهًا.
- **Dispute Resolution Agent.** في الحسابات المدينة، حين يعترض العميل على فاتورة: سعر خاطئ أو نقص في التوريد أو إشعار دائن لم يصدر. ذكرته SAP في مرحلة Beta لـ S/4HANA Cloud Public Edition في أبريل 2026، ثم داخل Accounts Receivable Assistant الذي بدأت إتاحته العامة على مراحل في أكتوبر 2026.
- **Assistants مالية أخرى.** Accounts Payable وCash and Treasury وFinancial Consolidation وInvoicing وBilling ذُكرت بإتاحة عامة جارية على مراحل في أكتوبر 2026. أما Tax Compliance وRecurring Receivables ففي Early Adopter Care.

## في النظام

| الـ Assistant (Q3 2026) | الـ Agents التي ذكرتها SAP | المجال المحاسبي |
| --- | --- | --- |
| Financial Closing | Journal Entry، Accounting Accruals، Receivables and Payables Clearing، Analytical Business Insights، Asset Accounting Anomaly Detection، Financial Consistency Analysis، Financial Closing Orchestration | الإقفال الشهري والسنوي |
| Accounts Receivable | Collection Account Preparation، Dispute Resolution، Dunning Insights، Collections Email Outreach، Dispute Creation، Receivable Account Analysis، Accounts Receivable Orchestration | التحصيل والنزاعات والمطالبات |
| Accounts Payable | Accounts Payable Orchestration، Payment Inquiry Handling، Receivables and Payables Clearing | فواتير ومدفوعات الموردين |
| Cash and Treasury | Cash Positioning، Bank Relationship، Cash and Treasury Orchestration | السيولة والبنوك |
| Financial Consolidation | Data Submission، Consolidation Orchestration | تقارير المجموعة |

الخطوات الدقيقة لكل Agent ومدخلاته والـ Roles المسلمة معه موجودة في توثيق SAP على SAP Help للإصدار الذي يستخدمه العميل، فاقرأها من هناك لا من عرض تقديمي.

## أخطاء شائعة

- افتراض أن الـ Agent يحل محل سياسة الاستحقاقات. الـ Agent يعمل داخل قواعدك وحساباتك وخطوات الاعتماد.
- نسيان البيانات الرئيسية. Agent المقاصة أو النزاعات جيد بقدر جودة بيانات العملاء والموردين والمراجع.
- الخلط بين الـ Assistant والـ Agent عند ذكر الحالة. ذكرت SAP الحالة على مستوى الـ Assistant في أكتوبر 2026.

## تطبيق

1. اكتب القيد الذي ينتج عن مقترح استحقاق لخدمة استشارية لم تُفوتر بقيمة 50,000، وقيد العكس في الفترة التالية.
2. اذكر ثلاث بيانات يحتاجها Agent النزاعات ليقترح حلًا لنزاع نقص توريد.

## المصادر

- [SAP Business AI: Release Highlights Q4 2025, SAP News, 14 يناير 2026](https://news.sap.com/2026/01/sap-business-ai-release-highlights-q4-2025/)
- [SAP Business AI: Release Highlights Q1 2026, SAP News, أبريل 2026](https://news.sap.com/2026/04/sap-business-ai-release-highlights-q1-2026/)
- [AI Release Highlights Q3 2026, SAP News, 26 أكتوبر 2026](https://news.sap.com/2026/10/ai-release-highlights-q3-2026/)
