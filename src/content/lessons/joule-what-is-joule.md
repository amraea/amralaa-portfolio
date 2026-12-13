---
title: "What Joule is"
description: "Joule is SAP's AI copilot across its cloud applications. Learn the difference between Joule, Joule Assistants, Joule Agents and embedded AI features, in plain words."
course: sap-joule-ai
module: Foundations
moduleOrder: 1
order: 1
duration: 15 min
lang: en
draft: false
---

> Status note: SAP releases AI features every quarter. Everything in this course was checked against SAP's own dated announcements as of December 2026. Before you quote a status to a client, check the newest release highlights.

## Why it matters

Finance teams now hear "Joule" in every SAP meeting. If you cannot explain in two minutes what it is and what it is not, you lose the room. A finance consultant does not need to build models. You need to know which finance task an AI capability touches, what it changes in the process, and who stays accountable.

## Key ideas

- **Joule.** SAP's conversational AI copilot. You type or speak a request and Joule finds information, opens the right app, explains something on screen, or starts a task. SAP prices this conversational layer as "Joule Base" and includes it with SAP cloud subscriptions.
- **Embedded AI features.** AI that sits inside a normal app, without a chat. Example: an explanation of why an allocation run produced its result. SAP calls these "AI-assisted" features in its release notes.
- **Joule Agents.** Software that does a multi-step piece of work toward a goal, such as preparing accrual proposals. An agent plans steps, calls system services, and returns a result for a person to review.
- **Joule Assistants.** Introduced at SAP Sapphire in May 2026. An assistant is the domain layer above agents. SAP described more than 50 assistants, each "orchestrating a subset of over 200 specialized agents". In finance, for example, the Financial Closing Assistant groups the closing agents.
- **Joule Work.** The experience where a user describes a business outcome and Joule coordinates workflows, data and agents. SAP announced it at Sapphire 2026 and reported its general availability as underway in a phased approach in October 2026.

## In the system

| Layer | What the user sees | Finance example |
| --- | --- | --- |
| Joule Base | A chat panel in the SAP Fiori launchpad | "Show me open items for customer X" |
| Embedded AI feature | A button or explanation inside an app | AI-assisted allocation run results |
| Joule Agent | A proposal or worklist prepared for review | Accrual proposals from the Accounting Accruals Agent |
| Joule Assistant | One entry point for a whole area | Financial Closing Assistant |

## Common mistakes

- Calling every AI capability an "agent". A text explanation inside an app is a feature, not an agent.
- Assuming Joule changes the accounting rules. The postings, document types and period controls are still your configuration.
- Treating announcements as delivered software. A keynote vision and a generally available release are different things.

## Practice

1. Explain to a finance manager, in three sentences, the difference between Joule Base and a Joule Agent.
2. Pick one month-end task you know well. Write which layer from the table above could help with it, and what a person still has to check.

## Sources

- [SAP Unveils the Autonomous Enterprise, SAP News, May 12, 2026](https://news.sap.com/2026/05/sap-sapphire-sap-unveils-autonomous-enterprise/)
- [AI Release Highlights Q3 2026, SAP News, October 26, 2026](https://news.sap.com/2026/10/ai-release-highlights-q3-2026/)
- [SAP Business AI software packages and pricing, sap.com](https://www.sap.com/products/artificial-intelligence/pricing.html)
