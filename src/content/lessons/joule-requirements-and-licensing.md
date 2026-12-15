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
- **AI Units.** In SAP’s AI Units model, the public pricing page lists 0.02 AI Units per Standard agent action and 0.05 per Advanced agent action. These are not universal rates or a quote. Check the agent’s commercial category, applicable contract and tenant entitlements before estimating costs.
- **Tracking.** Activation and consumption are tracked in SAP for Me, where a customer can deactivate agents or features as usage approaches the purchased volume.
- **SAP BTP.** SAP lists a deployed Joule setup and an eligible BTP commercial model (BTPEA, CPEA, or PAYG). Custom agents and apps running in the productive Joule Studio runtime are priced by BTP resource consumption, not by applying the action rates above. Verify resource-based runtime terms and the dates and eligibility of any time-limited offer.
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
2. For the AI Units action model only: a pilot runs 2,000 tasks a month at 10 actions each. The 20,000 actions would consume 400 units at the Standard rate or 1,000 at the Advanced rate. This is illustrative; it is not a Joule Studio runtime estimate or a quote.

## Sources

- [AI Release Highlights Q3 2026, SAP News, October 26, 2026](https://news.sap.com/2026/10/ai-release-highlights-q3-2026/)
- [SAP: Business AI pricing and Joule Studio prerequisites](https://www.sap.com/products/artificial-intelligence/pricing.html)
