---
title: "Production orders, WIP, variances and the Material Ledger"
description: "Follow actual costs on a production order, calculate work in process and variances, settle them, and see what the Material Ledger adds."
course: sap-co-controlling
module: Product costing
moduleOrder: 4
order: 2
duration: 30 min
tcodes:
  - KKAX
  - KKS2
  - KO88
  - CKMLCP
lang: en
draft: false
---

## Why it matters

Standards are a plan. Production orders show what really happened: extra material, longer machine time, scrap. Finance must value unfinished work correctly and explain the variances.

## Key ideas

- **Actual costs on the order.** Goods issues of components, confirmations of activities (machine and labor hours) and overhead are debited. Goods receipt of the finished product credits the order at standard.
- **Work in process (WIP).** For orders not yet delivered or completed, the balance is calculated as WIP and moved to the balance sheet at settlement.
- **Variances.** For delivered or technically completed orders, actual costs are compared with target costs. Categories include price, quantity, resource usage, input, lot size, mixed price and remaining variance.
- **Settlement.** Sends WIP to the balance sheet and variances to the P&L and Margin Analysis.
- **Material Ledger.** Mandatory for valuation in S/4HANA and can hold inventory in up to three currencies or valuations. With Actual Costing, the period closing (CKMLCP or the closing cockpit) revalues inventory and cost of goods sold at actual cost.

## In the system

| Step | Where | What you do |
| --- | --- | --- |
| Calculate WIP | KKAX, or KKAO for many | Orders not yet finished |
| Calculate variances | KKS2, or KKS1 for many | Delivered or technically completed orders |
| Settle | KO88, or CO88 for many | WIP and variances to their accounts |
| Actual costing run | CKMLCP | Only if Actual Costing is active |

## Common mistakes

- Settling before calculating WIP and variances, so nothing meaningful is posted.
- Leaving orders open for months, which keeps old balances in WIP.

## Practice

Release a production order, confirm more hours than planned, deliver the product, then calculate variances and read the quantity variance.
