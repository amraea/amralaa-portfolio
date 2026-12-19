---
title: "Actual costing in S/4HANA: switch it on or not?"
description: "Actual costing is optional in the Material Ledger. It revalues inventory and consumption at actual prices, but adds period-end processing. When is it worth it?"
date: 2026-10-08
category: Cost & Industrial Accounting
tags:
  - "SAP debates 2026"
  - "Actual costing"
  - "Material Ledger"
  - "Inventory valuation"
lang: en
draft: false
cover: "/images/blog/edition-03/actual-costing-switch-on-or-not-cover.jpg"
coverAlt: "A gear beside plan and actual cost bars"
---

Standard cost is simple. Actual cost is closer to reality. In S/4HANA, the choice is about the Material Ledger's optional actual costing.

## What happened

SAP PRESS explains that "actual costing is an optional feature that can be activated as part of the Material Ledger." At period end it calculates a periodic unit price from actual procurement costs, which can revalue ending inventory and consumption. It also "requires additional transaction processing to calculate and revalue inventory based on actual costs."

## The case for

For companies with volatile input prices, many purchase price variances or legal requirements for actual cost valuation, actual costing gives more accurate inventory and cost of goods sold, and spreads variances to the products that caused them.

## The case against

It adds a period-end costing run that must finish before the close, with errors to analyse each month. For companies with stable prices, the extra effort may not change decisions.

## What it means for finance teams

Ask what decision actual costing would change. If management needs product margins at actual cost, or local rules require actual valuation, test the costing run with real volumes and fit it into your close calendar. If not, standard costing with good variance analysis may be enough.

## A question to discuss

Would actual costing change any decision in your company, or only the numbers?

## Sources

- [SAP PRESS blog (undated): The Material Ledger and actual costing with SAP S/4HANA](https://blog.sap-press.com/the-material-ledger-and-actual-costing-with-sap-s4hana)
