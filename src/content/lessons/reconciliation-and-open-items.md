---
title: "Reconciliation accounts and open items"
description: "How subledgers stay in sync with the general ledger, and how open item accounts let you match postings that belong together."
course: sap-fi-foundations
module: G/L master data
moduleOrder: 4
order: 3
duration: 20 min
tcodes:
  - FS00
  - FAGLL03H
  - FAGLB03
  - F-03
lang: en
cover: "/images/blog/lesson-reconciliation-and-open-items-cover.jpg"
coverAlt: "Cover image for the lesson: Reconciliation accounts and open items"
draft: false
---

## Why it matters

The trial balance must always equal the subledgers. SAP guarantees this with reconciliation accounts. Open item management is how you prove a clearing account is clean at month end.

## Key ideas

- **Reconciliation account.** A G/L account linked to customers, vendors or assets. Every subledger posting updates it at the same moment, so there is nothing to reconcile by hand.
- **Normal versus special G/L.** Normal reconciliation accounts hold invoices and payments. Special G/L transactions, such as down payments or guarantees, post to alternative reconciliation accounts so they show separately on the balance sheet.
- **Open item management.** An account where each line stays open until it is cleared against another line. Used for bank clearing, GR/IR, salary payable and similar accounts.
- **Line item display.** Lets you see individual lines in reports. In S/4HANA line items are always available in ACDOCA, but the setting still affects some reports.

## In the system


![Steps and transaction codes in this lesson: Reconciliation accounts and open items](/images/blog/lesson-reconciliation-and-open-items-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Set the account up | FS00 | Reconciliation account type or open item management |
| See balances | FAGLB03 | Period balances per account |
| See line items | FAGLL03H | Open and cleared items |
| Clear manually | F-03 | Match debit and credit open items on a G/L account |

## Common mistakes

- Switching open item management on after postings exist. It needs a special program, so set it from day one.

## Practice

Post a debit and a credit to an open item clearing account, check both are open in the line item report, then clear them with F-03.
