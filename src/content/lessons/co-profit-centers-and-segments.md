---
title: "Profit centers and segments"
description: "Measure profitability by business unit, and see how profit centers and segments flow into every document in S/4HANA."
course: sap-co-controlling
module: Profitability
moduleOrder: 3
order: 1
duration: 20 min
tcodes:
  - KE51
  - KCH1
  - 3KEH
lang: en
draft: false
---

## Why it matters

Profit centers split the company into units that management holds responsible for revenue and profit, such as product lines or regions. Segments support IFRS 8 segment reporting. Both answer "which part of the business earns the money".

## Key ideas

- **Profit center.** Master data with a validity period, person responsible, hierarchy node and the company codes it is active in. In S/4HANA its data sits in the Universal Journal; there is no separate EC-PCA ledger.
- **Derivation.** Cost centers, materials (per plant), sales orders and internal orders carry a profit center, so most postings get one automatically.
- **Balance sheet items.** Payables, receivables and tax get a profit center through document splitting. Other balance sheet accounts can use default assignments (3KEH) or substitution.
- **Segment.** Assigned in the profit center master and derived from it.
- **Dummy profit center.** Catches postings with no profit center so nothing is lost, but it should stay near zero.

## In the system

| Step | Where | What you do |
| --- | --- | --- |
| Create profit centers | KE51 or Manage Profit Centers | Hierarchy node, company codes, segment |
| Maintain the hierarchy | KCH1 or Manage Global Hierarchies | Regions or product lines |
| Default accounts | 3KEH | Profit center for balance sheet accounts |
| Report | Profit center reports and the Trial Balance app | P&L and balance sheet by profit center |

## Common mistakes

- Creating one profit center per cost center, which gives no useful management view.
- Ignoring the dummy profit center until year end.

## Practice

Create two profit centers in different segments, assign them to cost centers, and post expenses. Check the trial balance by profit center.
