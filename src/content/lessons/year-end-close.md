---
title: "Year-end close and financial statements"
description: "Carrying balances forward, defining the financial statement version, and the order of year-end steps."
course: sap-fi-subledgers-and-closing
module: Closing
moduleOrder: 7
order: 2
duration: 20 min
tcodes:
  - FAGLGVTR
  - OB58
  - F.07
lang: en
cover: "/images/blog/lesson-year-end-close-cover.jpg"
coverAlt: "Cover image for the lesson: Year-end close and financial statements"
draft: false
---

## Why it matters

Year end turns twelve months of postings into a balance sheet and an income statement, and prepares the new year to start with the right opening balances.

## Key ideas

- **Balance carryforward (FAGLGVTR).** Moves balance sheet account balances to the new year and settles P&L accounts into the retained earnings account you set in OB53. Run it once and again after any late postings.
- **AP/AR carryforward (F.07).** Carries customer and vendor balances forward.
- **Special periods.** Audit adjustments go to periods 13 to 16 so December stays clean.
- **Financial statement version (OB58).** Defines the layout of the balance sheet and income statement: nodes, account ranges and the sign rules for accounts that switch sides.

## In the system


![Steps and transaction codes in this lesson: Year-end close and financial statements](/images/blog/lesson-year-end-close-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Carry forward G/L | FAGLGVTR | Ledger, company code, new year |
| Carry forward customers and vendors | F.07 | Company code, new year |
| Build the statement layout | OB58 | Nodes and account ranges |
| Asset year | AJRW / AJAB | As in the asset lesson |

## Common mistakes

- Forgetting accounts in OB58, so the balance sheet does not balance. Check the "not assigned" node every year.

## Practice

Build a simple financial statement version for your chart of accounts, run the carryforward in test mode and compare the retained earnings figure with your P&L.
