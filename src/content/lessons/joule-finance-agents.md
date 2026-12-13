---
title: "The finance agents and assistants"
description: "Which finance agents SAP has announced, how they are grouped into assistants, and the accounting work behind the Accounting Accruals, Financial Closing Orchestration and Dispute Resolution agents."
course: sap-joule-ai
module: Joule in finance
moduleOrder: 2
order: 2
duration: 25 min
lang: en
draft: false
---

## Why it matters

Agents are named after accounting work you already know: accruals, clearing, disputes, cash positioning. If you understand the process, you can judge where an agent fits, what data it needs, and where a person must still decide. That judgment is the consultant's value.

## Key ideas

- **Assistants group agents.** In the Q3 2026 highlights SAP listed finance assistants and the agents inside each one. The Financial Closing Assistant, for example, holds the Journal Entry, Accounting Accruals, Receivables and Payables Clearing, Analytical Business Insights, Asset Accounting Anomaly Detection, Financial Consistency Analysis and Financial Closing Orchestration agents.
- **Accounting Accruals Agent.** Targets the month-end accrual: expenses incurred but not yet invoiced. The accounting is the same as always. Debit the expense, credit an accrual or liability account, reverse next period. What changes is who prepares the proposal. SAP listed this agent as beta in January 2026 and inside the Financial Closing Assistant in October 2026.
- **Financial Closing Orchestration Agent.** An orchestration agent coordinates the other agents of its assistant. Think of the closing cockpit task list, with an agent tracking which steps are done and which need attention.
- **Dispute Resolution Agent.** Sits in accounts receivable, where a customer disputes an invoice: wrong price, short delivery, missing credit. SAP listed it as beta for S/4HANA Cloud Public Edition in April 2026 and inside the Accounts Receivable Assistant, whose phased GA started in October 2026.
- **Other finance assistants.** Accounts Payable, Cash and Treasury, Financial Consolidation, Invoicing and Billing were listed with phased GA underway in October 2026. Tax Compliance and Recurring Receivables were in Early Adopter Care.

## In the system

| Assistant (Q3 2026) | Agents SAP listed | Accounting area |
| --- | --- | --- |
| Financial Closing | Journal Entry, Accounting Accruals, Receivables and Payables Clearing, Analytical Business Insights, Asset Accounting Anomaly Detection, Financial Consistency Analysis, Financial Closing Orchestration | Month-end and year-end close |
| Accounts Receivable | Collection Account Preparation, Dispute Resolution, Dunning Insights, Collections Email Outreach, Dispute Creation, Receivable Account Analysis, Accounts Receivable Orchestration | Collections, disputes, dunning |
| Accounts Payable | Accounts Payable Orchestration, Payment Inquiry Handling, Receivables and Payables Clearing | Vendor invoices and payments |
| Cash and Treasury | Cash Positioning, Bank Relationship, Cash and Treasury Orchestration | Liquidity and banks |
| Financial Consolidation | Data Submission, Consolidation Orchestration | Group reporting |

The exact steps each agent performs, its inputs and its delivered roles are in SAP's agent documentation on SAP Help for your release. Read them for the release your client runs, not from a slide.

## Common mistakes

- Assuming an agent replaces the accrual policy. The agent works inside your rules, accounts and approval steps.
- Forgetting master data. A clearing or dispute agent is only as good as customer, vendor and reference data.
- Mixing up the assistant and the agent when you quote status. SAP gave status at the assistant level in October 2026.

## Practice

1. Write the journal entry an accrual proposal would lead to for an unbilled consulting service of 50,000, and the reversal in the next period.
2. List three data items a dispute agent would need to propose a resolution for a short-delivery dispute.

## Sources

- [SAP Business AI: Release Highlights Q4 2025, SAP News, January 14, 2026](https://news.sap.com/2026/01/sap-business-ai-release-highlights-q4-2025/)
- [SAP Business AI: Release Highlights Q1 2026, SAP News, April 2026](https://news.sap.com/2026/04/sap-business-ai-release-highlights-q1-2026/)
- [AI Release Highlights Q3 2026, SAP News, October 26, 2026](https://news.sap.com/2026/10/ai-release-highlights-q3-2026/)
