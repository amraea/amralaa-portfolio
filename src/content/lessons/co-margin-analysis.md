---
title: "Margin Analysis (account-based CO-PA)"
description: "Analyze revenue, cost of goods sold and margin by customer, product and region, inside the Universal Journal."
course: sap-co-controlling
module: Profitability
moduleOrder: 3
order: 2
duration: 30 min
tcodes:
  - KEA0
  - KEA5
  - KEDR
  - KE30
lang: en
draft: false
---

## Why it matters

The P&L says the company made a profit. Sales and finance leaders want to know which customers, products and regions made it. Margin Analysis gives that view from the same postings, so it always reconciles with FI.

## Key ideas

- **Operating concern.** The structure that holds characteristics for profitability, assigned to the controlling area.
- **Characteristics.** Dimensions such as customer, product, customer group, sales organization and region. Together they form a profitability segment.
- **Account-based.** In S/4HANA, Margin Analysis stores profitability characteristics on Universal Journal lines and uses G/L accounts instead of value fields. Costing-based CO-PA can still run in parallel on-premise but is no longer the starting point.
- **Derivation.** Rules that fill characteristics from master data or tables, for example region from the customer's country.
- **COGS split.** Cost of goods sold can be posted to separate accounts per cost component from the standard cost estimate, giving a detailed margin.
- **Top-down distribution.** Moves values posted at a high level, such as a rebate on a customer group, down to products and customers.

## In the system

| Step | Where | What you do |
| --- | --- | --- |
| Maintain the operating concern | KEA0 | Characteristics, activate account-based |
| Add a characteristic | KEA5 | New dimension and its data element |
| Derivation rules | KEDR | Fill characteristics automatically |
| Report | KE30 or the Fiori margin apps | Margin by customer, product, region |

## Common mistakes

- Adding many characteristics nobody reports on, which slows down reporting and complicates derivation.
- Posting revenue without a material or customer, so the margin report shows "not assigned".

## Practice

Bill two customers for the same product and compare their gross margin in the Margin Analysis report.
