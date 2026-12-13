---
title: "What a customer needs: edition, BTP, AI Units and roles"
description: "Base AI versus Premium AI, how AI Units work, why the cloud edition matters, where SAP BTP comes in, and why roles decide what an agent may do."
course: sap-joule-ai
module: Running agents
moduleOrder: 3
order: 2
duration: 20 min
lang: en
draft: false
---

## Why it matters

The first question a CFO asks after a demo is "what does it cost and what do we need?". A consultant who mixes up what is included and what is consumed loses the client's trust fast.

## Key ideas

- **Cloud subscription first.** SAP's pricing page says Base AI is included with an SAP cloud subscription. Most finance AI features in this course name S/4HANA Cloud Public or Private Edition.
- **Base AI.** Joule Base (the conversational assistant) and embedded AI features are included at no extra cost, with availability varying by solution.
- **Premium AI.** Agents that take action, plus services such as Document AI and Document Grounding. These are paid in AI Units.
- **AI Units.** One shared currency, bought annually and pooled across Premium AI capabilities. SAP states that unused units expire after 12 months, that Base AI consumes none, and that agents consume none while not running. For SAP-delivered agents in 2026 SAP lists 0.02 AI Units per agent action. Joule Assistants carry no separate charge.
- **Tracking.** Activation and consumption are tracked in SAP for Me, where a customer can deactivate agents or features as usage approaches the purchased volume.
- **SAP BTP.** Building your own agents is free. Running custom-built AI in production is billed on consumption through the SAP BTP Enterprise Agreement. SAP noted that custom agents in a productive Joule Studio runtime are free through the end of 2026.
- **Roles.** An agent works inside authorizations. Use the business roles SAP delivers for each agent as documented on SAP Help for your release, and design approval so that the person who approves is not the one who prepared.

## In the system

| Need | Where it is decided | Who usually owns it |
| --- | --- | --- |
| Edition and release | Contract and tenant | Client IT and SAP |
| AI Units | Purchase and SAP for Me | Client finance and IT |
| Activation of an agent | Tenant setup, following SAP Help | Basis or cloud admin |
| Business roles | Identity and access management | Security team with finance |
| Process fit | Workshops | Finance consultant |

## Common mistakes

- Saying "Joule is free" without separating Joule Base from agents.
- Promising a figure in AI Units for a whole process without testing. Actions per task vary.
- Skipping role design because "the agent only proposes". Proposals still expose data.

## Practice

1. Explain to a CFO in four sentences what is included and what is consumed.
2. A pilot agent runs 2,000 tasks a month at about 10 actions per task. Using SAP's 2026 rate of 0.02 AI Units per action, how many AI Units is that per month?

## Sources

- [SAP Business AI software packages and pricing, sap.com](https://www.sap.com/products/artificial-intelligence/pricing.html)
- [AI Release Highlights Q3 2026, SAP News, October 26, 2026](https://news.sap.com/2026/10/ai-release-highlights-q3-2026/)
