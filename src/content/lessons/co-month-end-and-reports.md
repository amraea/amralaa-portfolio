---
title: "CO month-end and reporting"
description: "The usual order of CO closing steps, the period lock, and the reports managers read."
course: sap-co-controlling
module: Closing and reporting
moduleOrder: 5
order: 1
duration: 25 min
tcodes:
  - OKP1
  - KSU5
  - KO8G
  - CO88
  - S_ALR_87013611
lang: en
draft: false
---

## Why it matters

CO closes after most FI and logistics postings are in. The order matters: allocate too early and costs arrive after the cycle has run. A clean CO close is what makes management reports trustworthy.

## Key ideas

- **Typical order.** Accruals and depreciation in FI, then activity allocations and assessments or distributions, then actual price calculation if used, then overhead on orders, WIP and variances, then settlement of internal and production orders, then Material Ledger closing if Actual Costing is active, and finally the period lock.
- **Period lock.** OKP1 locks business transactions per period in the controlling area, so nothing changes after reporting.
- **Reports.** Cost centers plan versus actual, internal orders actual versus budget, product cost analysis, and margin by customer and product. Many have Fiori versions with drill-down to the journal entry.
- **Close tools.** SAP Advanced Financial Closing or the closing cockpit can schedule and track these tasks with owners and dependencies.

## In the system

| Step | Where | What you do |
| --- | --- | --- |
| Allocations | KSU5, KSV5 or Manage Allocations | Test, then post |
| Settle internal orders | KO8G | Collective settlement |
| Settle production orders | CO88 | After WIP and variances |
| Lock the period | OKP1 | Lock transactions for the period |
| Review | S_ALR_87013611 or Cost Centers: Plan/Actual | Explain variances |

## Common mistakes

- Running allocations twice in a period without reversing the first run.
- Locking the period before all settlements have run.

## Practice

Write your own CO closing checklist for one month with the transaction for each step, then run it in a practice system.
