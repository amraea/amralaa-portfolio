---
title: "Creating G/L accounts"
description: "Walking through FS00: the chart-of-accounts data, the company code data, and the settings that matter most."
course: sap-fi-foundations
module: G/L master data
moduleOrder: 4
order: 2
duration: 25 min
tcodes:
  - FS00
  - FSS0
  - FSP0
lang: en
cover: "/images/blog/lesson-creating-gl-accounts-cover.jpg"
coverAlt: "Cover image for the lesson: Creating G/L accounts"
draft: false
---

## Why it matters

G/L accounts are the backbone of every report. A wrong setting on an account shows up later as a posting error or a reconciliation problem.

## Key ideas

- **Type/description tab (chart level).** Account group, G/L account type (balance sheet, nonoperating expense or income, primary costs or revenue, secondary costs, cash account), and the texts.
- **Primary costs or revenue.** In S/4HANA cost elements are G/L accounts. Choosing this type makes the account a CO cost element, so postings need a cost object such as a cost center.
- **Control data tab (company code level).** Account currency, only balances in local currency, open item management, line item display, sort key, tax category.
- **Create/bank/interest tab.** Field status group, and for bank accounts the house bank and account ID.
- **Reconciliation account for account type.** Set on AR and AP control accounts so they can only be posted through customers or vendors.

## In the system


![Steps and transaction codes in this lesson: Creating G/L accounts](/images/blog/lesson-creating-gl-accounts-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Create centrally | FS00 | Chart and company code data in one screen |
| Company code data only | FSS0 | Extend an existing account to a new company code |
| Chart data only | FSP0 | Maintain the shared part |

## Common mistakes

- Leaving "only balances in local currency" off on accounts that should never be revalued, or on for accounts that need foreign currency valuation.
- Forgetting open item management on clearing accounts such as GR/IR or bank clearing.

## Practice

Create one balance sheet account, one expense account (primary costs) and one bank account, then compare their tabs.
