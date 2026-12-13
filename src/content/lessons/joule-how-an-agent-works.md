---
title: "How an agent works"
description: "Goal, plan, actions, tools and a human review. Understand an agent's working cycle in business terms, and why SAP counts actions."
course: sap-joule-ai
module: Running agents
moduleOrder: 3
order: 1
duration: 20 min
lang: en
draft: false
---

## Why it matters

When a controller asks "what exactly will the agent do with my ledger?", a vague answer kills trust. You need a simple, correct model of the cycle so you can explain controls, cost and failure points.

## Key ideas

- **Goal.** An agent starts from a goal, for example "prepare this month's accrual proposals for company code 1010".
- **Plan and actions.** It breaks the goal into steps. SAP's pricing defines an action as "a single step, such as calling a service or generating a response", and notes that one task can involve several actions.
- **Tools.** Agents act through system services and APIs, not by clicking screens. In S/4HANA that means released APIs and the business rules behind them.
- **Business context.** At Sapphire 2026 SAP put the SAP Knowledge Graph at the core of its Business AI Platform, giving agents "a structured map of business entities, processes, and relationships". Context is what turns a generic model into a finance-aware one.
- **Orchestration.** Orchestration agents and assistants hand work between specialized agents, and SAP has announced support for agent-to-agent communication.
- **Human review.** The output is a proposal, a worklist or a draft for a person to check and post or approve. Responsibility for the books stays with the accountant and the controller.

## In the system

| Stage | Business question | What to check as a consultant |
| --- | --- | --- |
| Trigger | Who or what starts the agent? | Schedule, user request, or event |
| Data | What does it read? | Master data quality, authorizations |
| Actions | Which services does it call? | Released APIs, posting rules, tolerances |
| Output | What does a person receive? | Proposal format, explanation, audit trail |
| Decision | Who approves and posts? | Role design, segregation of duties |

## Common mistakes

- Describing an agent as a black box. Walk through the five stages above instead.
- Ignoring authorizations. An agent should not see or post more than the business role allows.
- Forgetting cost. Each action consumes AI Units, so a badly scoped agent costs more.

## Practice

1. Draw the five stages for an accrual agent in your own words.
2. Name two controls you would ask for before an agent's proposals can be posted.

## Sources

- [SAP Unveils the Autonomous Enterprise, SAP News, May 12, 2026](https://news.sap.com/2026/05/sap-sapphire-sap-unveils-autonomous-enterprise/)
- [SAP Business AI: Release Highlights Q1 2026, SAP News, April 2026](https://news.sap.com/2026/04/sap-business-ai-release-highlights-q1-2026/)
- [SAP Business AI software packages and pricing, sap.com](https://www.sap.com/products/artificial-intelligence/pricing.html)
