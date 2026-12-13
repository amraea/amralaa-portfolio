---
title: "Cost elements and cost centers"
description: "How costs are classified with cost elements, now G/L accounts, and collected on cost centers organized in a standard hierarchy."
course: sap-co-controlling
module: Overhead management
moduleOrder: 2
order: 1
duration: 25 min
tcodes:
  - FS00
  - KS01
  - OKEON
  - KSB1
lang: en
draft: false
---

## Why it matters

Every expense that reaches CO needs two answers: what kind of cost it is, and who is responsible for it. Cost elements answer the first, cost centers answer the second.

## Key ideas

- **Cost elements are G/L accounts.** In S/4HANA you create them in FS00. A P&L account with type "Primary costs or revenue" and a cost element category becomes a primary cost element. Accounts of type "Secondary costs" exist only for internal allocations.
- **Cost element categories.** 1 for primary costs, 11 and 12 for revenues and sales deductions, 21 for internal settlement, 42 for assessment, 43 for internal activity allocation.
- **Cost center.** An area of responsibility such as HR, IT, maintenance or a production line. It has a manager, a validity period, a profit center and a category.
- **Standard hierarchy.** Every cost center belongs to one node of the standard hierarchy, which mirrors the organization for reporting and allocations.

## In the system

| Step | Where | What you do |
| --- | --- | --- |
| Create a primary cost element | FS00 | P&L account, type primary costs, category 1 |
| Build the hierarchy | OKEON or Manage Global Hierarchies | Nodes for each division and department |
| Create cost centers | KS01 or Manage Cost Centers | Name, manager, hierarchy node, profit center |
| Review postings | KSB1 or Cost Centers: Actuals | Line items per cost center and cost element |

## Common mistakes

- Creating a P&L account without a cost element category, so postings cannot reach CO.
- Building cost centers that copy the general ledger instead of the people who manage the costs.

## Practice

Create two cost centers under one hierarchy node, post an expense to each, and compare them in the actuals report.
