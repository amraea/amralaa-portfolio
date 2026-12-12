---
title: "Month-end close in FI"
description: "The standard FI steps at month end, in the order most teams run them."
course: sap-fi-subledgers-and-closing
module: Closing
moduleOrder: 7
order: 1
duration: 25 min
tcodes:
  - OB52
  - F.14
  - FAGL_FCV
  - FAGLB03
lang: en
cover: "/images/blog/lesson-month-end-close-cover.jpg"
coverAlt: "Cover image for the lesson: Month-end close in FI"
draft: false
---

## Why it matters

A clean month end is the result of everything earlier in this course. This lesson puts the steps in order so you can build your own checklist.

## Key ideas

1. **Post recurring entries and accruals** (F.14, accrual documents with reversal dates).
2. **Clear GR/IR and other clearing accounts.** Investigate items that stay open and adjust with MR11 in materials management where needed.
3. **Post depreciation** (AFAB).
4. **Foreign currency valuation** (FAGL_FCV). Revalues open items and balances in foreign currency at the closing rate.
5. **Reconcile bank accounts** (FEBAN empty, clearing accounts at zero).
6. **Check balances** (FAGLB03, trial balance) and fix anything unusual.
7. **Close the period** (OB52) for each account type once its team is done.

## In the system


![Steps and transaction codes in this lesson: Month-end close in FI](/images/blog/lesson-month-end-close-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Recurring entries | F.14 | Post for the period |
| Valuation | FAGL_FCV | Key date, valuation area, test run first |
| Balances | FAGLB03 | Review key accounts |
| Close periods | OB52 | Close the old period, open the next |

The Fiori app Manage Financial Close (or Financial Closing cockpit in older releases) can schedule these steps and track who did what.

## Common mistakes

- Closing the period before logistics finishes goods movements, which blocks their postings.

## Practice

Write your own month-end checklist with owners and run it on your training company code.
