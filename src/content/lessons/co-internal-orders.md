---
title: "Internal orders and settlement"
description: "Collect costs for an event or project, control them with a budget, and settle them to their final receivers."
course: sap-co-controlling
module: Overhead management
moduleOrder: 2
order: 4
duration: 25 min
tcodes:
  - KOT2_OPA
  - KO01
  - KO22
  - KO88
  - KO8G
lang: en
draft: false
---

## Why it matters

A trade fair, a marketing campaign or a small investment has a start and an end. Managers want to see its total cost and compare it with a budget, then move the cost to where it belongs. Internal orders do that.

## Key ideas

- **Order type.** Controls the number range, settlement profile, budget profile, planning profile and status management.
- **Real orders.** Carry the cost and must be settled. Statistical orders only report, the cost stays on the real object.
- **Budget and availability control.** With a budget profile, postings that exceed tolerance give a warning or an error.
- **Settlement rule.** Lists receivers (cost center, G/L account, asset, profitability segment, another order) with percentages or amounts.
- **Settlement.** KO88 for one order or KO8G for many at period end. Full settlement moves everything; periodic settlement moves the period's costs.

## In the system

| Step | Where | What you do |
| --- | --- | --- |
| Define the order type | KOT2_OPA | Settlement and budget profiles, number range |
| Create the order | KO01 | Order type, company code, settlement rule |
| Enter a budget | KO22 | Overall or yearly budget |
| Post costs | FB50, MIRO or any posting with the order | The order collects costs |
| Settle | KO88 or KO8G | Test run, then update |

## Common mistakes

- Forgetting the settlement rule, so the order cannot be settled at period end.
- Closing an order that still has a balance.

## Practice

Create a marketing order with a budget, post two invoices to it, and settle it to a sales cost center.
