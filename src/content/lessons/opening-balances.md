---
title: "Opening balances and data migration"
description: "How the starting balances of a new company code are loaded, and the clearing accounts that keep them clean."
course: sap-fi-subledgers-and-closing
module: Advanced general ledger
moduleOrder: 6
order: 2
duration: 20 min
tcodes:
  - FB01
  - F-02
  - FAGLB03
lang: en
cover: "/images/blog/lesson-opening-balances-cover.jpg"
coverAlt: "Cover image for the lesson: Opening balances and data migration"
draft: false
---

## Why it matters

A new system starts with the balances of the old one. If opening balances are wrong, every report after go-live is wrong.

## Key ideas

- **Migration clearing accounts.** Each load posts against a temporary clearing account, one per object (G/L, vendors, customers, assets). When all loads are done, each clearing account must be zero.
- **Open items, not totals.** Vendors and customers are loaded as individual open invoices so they can be paid and cleared later.
- **Assets.** Loaded with acquisition value and accumulated depreciation per area, then reconciled to the G/L.
- **Tools.** In real projects the SAP S/4HANA Migration Cockpit loads the data. In training, manual postings with F-02 or FB01 show the logic clearly.

## In the system


![Steps and transaction codes in this lesson: Opening balances and data migration](/images/blog/lesson-opening-balances-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Post a G/L balance | F-02 | Balance sheet account against the migration clearing account |
| Check clearing accounts | FAGLB03 | Each must be zero at the end |

## Common mistakes

- Loading P&L balances into a balance sheet migration. Mid-year go-lives need a clear decision on how P&L history is brought in.

## Practice

Load a small trial balance with vendor and customer open items, then confirm every migration clearing account nets to zero.
