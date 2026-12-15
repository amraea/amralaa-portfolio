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

## Closing controls: investigate before sign-off

<figure class="learning-flow" style="margin:1.5rem 0">
<svg viewBox="0 0 495 183" role="img" aria-labelledby="month-end-close-en-flowtitle" width="495" height="183" style="display:block;width:min(100%, 495px);height:auto;font-family:system-ui,sans-serif" xmlns="http://www.w3.org/2000/svg"><title id="month-end-close-en-flowtitle">Closing controls: investigate before sign-off: Scope and cutoff، Reconcile، Authorized adjustments، Recheck → sign-off</title><defs><marker id="month-end-close-en-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth"><path d="M0 0L7 3.5L0 7z" fill="#28596a"/></marker></defs><path d="M232 45H260" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#month-end-close-en-arrow)"/><path d="M370 77V105" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#month-end-close-en-arrow)"/><path d="M260 138H235" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#month-end-close-en-arrow)"/><g><rect x="15" y="15" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="51" fill="#123548" font-size="16" text-anchor="middle" >Scope and cutoff</text><circle cx="31" cy="27" r="8" fill="#28596a"/><text x="31" y="31" fill="#fff" font-size="10" text-anchor="middle">1</text></g><g><rect x="263" y="15" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="51" fill="#123548" font-size="16" text-anchor="middle" >Reconcile</text><circle cx="279" cy="27" r="8" fill="#28596a"/><text x="279" y="31" fill="#fff" font-size="10" text-anchor="middle">2</text></g><g><rect x="263" y="108" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="144" fill="#123548" font-size="16" text-anchor="middle" >Authorized adjustments</text><circle cx="279" cy="120" r="8" fill="#28596a"/><text x="279" y="124" fill="#fff" font-size="10" text-anchor="middle">3</text></g><g><rect x="15" y="108" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="144" fill="#123548" font-size="16" text-anchor="middle" >Recheck → sign-off</text><circle cx="31" cy="120" r="8" fill="#28596a"/><text x="31" y="124" fill="#fff" font-size="10" text-anchor="middle">4</text></g></svg>
<figcaption>1. Scope and cutoff · 2. Reconcile · 3. Authorized adjustments · 4. Recheck → sign-off</figcaption>
</figure>

Closing is a dependency chain, not a universal button sequence. Agree scope and cutoff, reconcile subledgers, assets, bank and GR/IR, process authorized adjustments, then rerun reports for the same ledger/period/currency. Local policy and configuration govern accruals, valuation, depreciation, carryforward and period closure; an unresolved material variance stays open for review.

| Cutoff issue | Control and retained evidence |
| --- | --- |
| Received goods not invoiced | Compare PO item history to GR/IR and document timing and age. |
| EGP 3,000 utility cost incurred, invoice absent | If approved, Dr utility expense 3,000 / Cr accrued liabilities 3,000; capture the entry and approved reversal treatment. |
| Asset report and G/L differ | Compare valuation area, ledger and period, then trace depreciation and movements. |
| Trial balance balances but statement row is missing | Check financial-statement-version mapping and possibly unassigned accounts. |

**Capstone check:** Build a sign-off sheet with claim, report parameters, expected value, actual value (only if observed), variance, supporting document and reviewer. As an interview exercise, explain why agreeing debits to credits cannot certify correct account classification or cutoff. [Accrual example](/build/fi/p19/#FI-P19-003) · [review the final reconciliation](/build/fi/p20/#FI-P20-010).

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
