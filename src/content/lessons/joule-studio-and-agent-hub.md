---
title: "Joule Studio and SAP AI Agent Hub"
description: "Joule Studio is where customers build their own skills and agents. SAP AI Agent Hub is where a company inventories and governs all its agents. Know what each is for."
course: sap-joule-ai
module: Building and governing
moduleOrder: 4
order: 1
duration: 20 min
lang: en
draft: false
---

## Why it matters

Clients will ask for an agent SAP does not deliver, for example a balance confirmation follow-up for their own process. You need to know where such an agent is built and how the company keeps track of it.

## Key ideas

- **Joule Studio.** SAP describes it as an "AI-first solution for building enterprise agents, applications and agentic workflows", with no-code and pro-code options on SAP-managed infrastructure. The agent builder was listed as GA in January 2026; Joule Studio as a whole was in Early Adopter Care in July 2026 and in phased GA from October 2026. SAP added a code editor and CLI in Q1 2026.
- **Skill builder versus agent builder.** In October 2026 SAP stated that the skill builder is a base AI feature, while the agent builder is free until December 2026 and then becomes a premium AI feature.
- **Skills.** A skill is a defined capability Joule can call, such as reading a document or calling an API. SAP reported more than 2,500 Joule Skills in its Q1 2026 highlights.
- **SAP AI Agent Hub.** Listed as GA under SAP LeanIX in January 2026. SAP calls it a "vendor-agnostic command center" for discovering and governing AI agents, LLMs and MCP servers, with an AI registry, evaluation and verification workflows, risk ratings and AI observability.
- **Why both.** Studio builds. Agent Hub keeps the inventory, the checks and the monitoring across SAP and non-SAP agents.

## In the system

| Question | Tool |
| --- | --- |
| We need our own agent for a finance task | Joule Studio |
| Which agents run in our company and who owns them? | SAP AI Agent Hub registry |
| Is this agent approved for production? | Agent Hub evaluation and verification |
| Is the agent behaving as designed? | Agent Hub observability, SAP Signavio agent mining |

## Common mistakes

- Building a custom agent where a delivered agent or a standard report already solves the need.
- Treating the agent builder price as permanent "free". SAP gave an end date.
- Launching agents without registering them for governance.

## Practice

1. A client wants an agent that reminds customers to confirm balances at year end. List what you would decide before building it in Joule Studio.
2. Write three fields you would want in an agent registry entry.

## Sources

- [SAP Business AI: Release Highlights Q4 2025, SAP News, January 14, 2026](https://news.sap.com/2026/01/sap-business-ai-release-highlights-q4-2025/)
- [SAP Business AI: Release Highlights Q1 2026, SAP News, April 2026](https://news.sap.com/2026/04/sap-business-ai-release-highlights-q1-2026/)
- [SAP Unveils the Autonomous Enterprise, SAP News, May 12, 2026](https://news.sap.com/2026/05/sap-sapphire-sap-unveils-autonomous-enterprise/)
- [AI Release Highlights Q3 2026, SAP News, October 26, 2026](https://news.sap.com/2026/10/ai-release-highlights-q3-2026/)
- [SAP AI Agent Hub product page, sap.com](https://www.sap.com/products/artificial-intelligence/ai-agent-hub.html)
