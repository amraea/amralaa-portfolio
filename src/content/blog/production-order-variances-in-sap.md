---
title: "Production order variances in SAP: what each category tells you"
description: >-
  How SAP splits a production order's variance into input and output
  categories such as price, quantity, resource-usage and lot size, and how to
  read them at month-end.
date: 2026-12-17
category: Cost & Industrial Accounting
tags:
  - Product costing
  - Standard costing
  - SAP CO
  - Variances
lang: en
draft: false
cover: "/images/blog/edition-03/production-order-variances-in-sap-cover.jpg"
coverAlt: "A gear beside plan and actual cost bars with the gap marked"
---

In a manufacturing company that uses standard costs, every production order closes the month with a balance: the actual cost charged to it minus the standard value of what it delivered to stock. SAP calls this the variance, and the useful part is not the total but its breakdown.

## Target costs and the total variance

SAP compares the actual costs on the order with target costs. In the standard target cost version 0, the target is the standard cost estimate for the quantity delivered. SAP Learning explains that the total variance in version 0 equals the order balance, and because material is valued in Financial Accounting at standard, this variance must be settled to Financial Accounting. Other target cost versions are for information only.

## Input-side variances

These explain differences in what went **into** the order:

- **Input price variance:** materials or activities were charged at a different price than planned.
- **Input quantity variance:** more or less material or machine time was used than the plan for that quantity.
- **Resource-usage variance:** a different material or activity was used than the one in the plan.
- **Scrap variance:** the cost of planned scrap.
- **Remaining input variance:** whatever cannot be assigned to the categories above.

## Output-side variances

These explain differences on the **output** side:

- **Lot size variance:** fixed costs (such as setup time) spread over a different quantity than the costing lot size.
- **Mixed price variance:** valuation with a mixed cost estimate instead of the standard.
- **Output price variance:** the delivered quantity was valued at a price other than the standard price, for example with moving average price.
- **Remaining variance:** differences that cannot be explained by the other categories.

## How to read them at month-end

1. **Start with the largest category, not the largest order.** A pattern of quantity variances on one product line points to a bill of materials or routing that no longer matches the shop floor.
2. **Separate price from usage.** Price variances usually belong to purchasing or activity rates; quantity and resource-usage variances belong to production.
3. **Check lot size before blaming production.** A small order with high setup time will always show a lot size variance.
4. **Settle only after review.** Once settled, the variance leaves the order and appears in financial and profitability reports, where the detail is harder to explain.

## Sources

- [SAP Learning: Performing variance calculation (Cost Object Controlling in SAP S/4HANA)](https://learning.sap.com/courses/cost-object-controlling-in-sap-s-4hana/performing-variance-calculation)
