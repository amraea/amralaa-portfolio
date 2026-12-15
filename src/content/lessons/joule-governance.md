---
title: "Governance: keeping agents under control"
description: "Human approval, inventory, runtime controls, observability and audit. How finance keeps responsibility for the books when agents do the preparation."
course: sap-joule-ai
module: Building and governing
moduleOrder: 4
order: 2
duration: 20 min
lang: en
draft: false
---

## Why it matters

Auditors and regulators will ask who approved a posting, what data an agent used, and how the company knows the agent behaved. Finance owns those answers. Governance is not an IT topic you can hand off.

## Key ideas

- **People stay accountable.** An agent prepares; a person with the right role reviews and approves. Keep segregation of duties exactly as you would for a human preparer.
- **Inventory first.** At SAP TechEd in October 2026 SAP said the Agent Hub's discovery features "are essential to comprehensive AI governance". You cannot govern an agent you do not know exists.
- **Runtime enforcement.** SAP emphasized "runtime enforcement of governance policies" through an Enterprise AI Gateway that enables "continuous monitoring, usage tracking, and auditing" across MCPs, APIs, agent-to-agent connections and LLMs.
- **Human approval in the tooling.** SAP described a knowledge intake agent that must "submit all data for human approval" before agents use it, and an AI Governance Assistant whose outputs appear as drafts for legal and compliance review, supporting EU AI Act assessments.
- **Behavior monitoring.** SAP Signavio agent mining checks whether agents follow their intended process paths.
- **Cost control.** AI Unit consumption is visible in SAP for Me, and agents can be deactivated.

## In the system

| Control | Finance question it answers |
| --- | --- |
| Agent registry | Which agents touch our ledger? |
| Role and authorization design | What may each agent read and propose? |
| Approval step | Who signed off each posting? |
| Monitoring and audit trail | What did the agent do, and when? |
| Consumption tracking | What did it cost this month? |

## Common mistakes

- Letting an agent's proposals post automatically without an agreed tolerance and approver.
- Testing accuracy once and never again after a release upgrade.
- Leaving governance to IT while finance signs the statements.

## Practice

1. Write a one-page control matrix for an accrual agent: risk, control, owner, evidence.
2. Explain to an auditor how you would show that a person approved each agent proposal.

## Sources

- [SAP Shows How to Lead with AI Governance at SAP TechEd, SAP News, October 30, 2026](https://news.sap.com/2026/10/sap-teched-shows-how-to-lead-with-ai-governance/)
- [SAP AI Agent Hub product page, sap.com](https://www.sap.com/products/artificial-intelligence/ai-agent-hub.html)
- [SAP Business AI software packages and pricing, sap.com](https://www.sap.com/products/artificial-intelligence/pricing.html)

## Separate a proposed finance action from execution

An assistant identifies a possible duplicate invoice. Showing the analyst its existing authorized reference is a read. Blocking payment is consequential and uses the defined workflow. It does not inherit approval from the earlier read.

<figure class="fi-teaching-diagram" data-diagram="ai-authority"><a href="/images/fi-diagrams/ai-authority-en.svg" aria-label="Open full-size diagram"><img src="/images/fi-diagrams/ai-authority-en.svg" width="520" height="342" alt="Read permitted evidence; if no authorized decision, stop without state change. If approved, use the workflow and verify its actual result." loading="lazy" decoding="async"></a><figcaption>Read permitted evidence; if no authorized decision, stop without state change. If approved, use the workflow and verify its actual result.</figcaption></figure>


<figure><figcaption>Decision gates for a suspected duplicate</figcaption><ol><li>Read only the fields the operator is allowed to see.</li><li>Show why it may be a duplicate and identify missing evidence.</li><li>Route the proposed block to the authorized reviewer; no review or no access means no state change.</li><li>Record status and verify the actual result before reporting execution.</li></ol></figure>

Practice: mark a suggestion “not executed” when there is no workflow confirmation. Do not infer a particular Joule SKU, action or licensing capability from this generic governance example.
