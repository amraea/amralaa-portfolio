---
title: "Joule Studio وSAP AI Agent Hub"
description: "Joule Studio هو مكان بناء الـ Skills والـ Agents الخاصة بالعميل، وSAP AI Agent Hub هو مكان حصر كل الـ Agents في الشركة وحوكمتها. اعرف دور كل منهما."
course: sap-joule-ai
module: البناء والحوكمة
moduleOrder: 4
order: 1
duration: 20 min
lang: ar
draft: false
---

## لماذا يهم

سيطلب العملاء Agent لا تسلمه SAP، مثل متابعة مصادقات الأرصدة وفق إجرائهم. وتحتاج أن تعرف أين يُبنى هذا الـ Agent وكيف تتابعه الشركة.

## الأفكار الأساسية

- **Joule Studio.** تصفه SAP بأنه حل يبدأ بالذكاء الاصطناعي لبناء Agents وتطبيقات وسير عمل ذكي للمؤسسات، بخيارات no-code وpro-code على بنية تديرها SAP. ذُكر الـ agent builder بحالة GA في يناير 2026، وكان Joule Studio ككل في Early Adopter Care في يوليو 2026، ثم في GA على مراحل من أكتوبر 2026. وأضافت SAP محرر أكواد وCLI في Q1 2026.
- **Skill builder مقابل agent builder.** ذكرت SAP في أكتوبر 2026 أن الـ skill builder ميزة Base AI، وأن الـ agent builder مجاني حتى ديسمبر 2026 ثم يصبح ميزة Premium AI.
- **الـ Skills.** الـ Skill قدرة محددة يستدعيها Joule، مثل قراءة مستند أو استدعاء API. وذكرت SAP أكثر من 2,500 Joule Skill في Q1 2026.
- **SAP AI Agent Hub.** ذُكر بحالة GA ضمن SAP LeanIX في يناير 2026. وتصفه SAP بأنه مركز قيادة مستقل عن المورّد لاكتشاف وحوكمة الـ AI Agents والنماذج اللغوية وخوادم MCP، ويضم AI registry وسير عمل للتقييم والتحقق وتقييم المخاطر والمراقبة.
- **لماذا الاثنان.** Studio يبني، وAgent Hub يحفظ الحصر والفحوص والمراقبة لكل Agents الشركة من SAP وغيرها.

## في النظام

| السؤال | الأداة |
| --- | --- |
| نحتاج Agent خاصًا بنا لمهمة مالية | Joule Studio |
| أي Agents تعمل في شركتنا ومن مالكها؟ | سجل SAP AI Agent Hub |
| هل اعتُمد هذا الـ Agent للإنتاج؟ | التقييم والتحقق في Agent Hub |
| هل يتصرف الـ Agent كما صُمم؟ | مراقبة Agent Hub وSAP Signavio agent mining |

## أخطاء شائعة

- بناء Agent مخصص بينما يحل الاحتياج Agent مسلّم أو تقرير قياسي.
- اعتبار الـ agent builder مجانيًا للأبد. ذكرت SAP تاريخ انتهاء.
- تشغيل Agents بدون تسجيلها للحوكمة.

## تطبيق

1. عميل يريد Agent يذكّر العملاء بمصادقة أرصدتهم في نهاية السنة. اذكر ما تحسمه قبل بنائه في Joule Studio.
2. اكتب ثلاثة حقول تريدها في سجل الـ Agent.

## المصادر

- [SAP Business AI: Release Highlights Q4 2025, SAP News, 14 يناير 2026](https://news.sap.com/2026/01/sap-business-ai-release-highlights-q4-2025/)
- [SAP Business AI: Release Highlights Q1 2026, SAP News, أبريل 2026](https://news.sap.com/2026/04/sap-business-ai-release-highlights-q1-2026/)
- [SAP Unveils the Autonomous Enterprise, SAP News, 12 مايو 2026](https://news.sap.com/2026/05/sap-sapphire-sap-unveils-autonomous-enterprise/)
- [AI Release Highlights Q3 2026, SAP News, 26 أكتوبر 2026](https://news.sap.com/2026/10/ai-release-highlights-q3-2026/)
- [SAP AI Agent Hub product page, sap.com](https://www.sap.com/products/artificial-intelligence/ai-agent-hub.html)
