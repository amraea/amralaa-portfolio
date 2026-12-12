---
title: "Ledgers and the Universal Journal"
description: "How S/4HANA stores every posting in one table, what the leading ledger is, and when you need a second ledger."
course: sap-fi-foundations
module: General ledger settings
moduleOrder: 3
order: 1
duration: 20 min
tcodes:
  - FINSC_LEDGER
lang: en
cover: "/images/blog/lesson-ledgers-and-universal-journal-cover.jpg"
coverAlt: "Cover image for the lesson: Ledgers and the Universal Journal"
draft: false
---

## Why it matters

In older SAP systems, FI, CO, asset accounting and the material ledger each kept their own tables, and month end meant reconciling them. In S/4HANA every line goes into one table, ACDOCA, called the Universal Journal. That is the biggest change for anyone coming from ECC.

## Key ideas

- **ACDOCA.** One line per posting item, with the G/L account, cost center, profit center, segment, asset, material and amounts in several currencies on the same row.
- **Leading ledger (0L).** The ledger that holds the books for the group accounting principle, often IFRS. Every company code is assigned to it automatically.
- **Non-leading ledgers.** Extra ledgers for a different accounting principle, such as local GAAP or tax. They only receive postings that differ, or a full copy, depending on the ledger type.
- **Extension ledgers.** Lightweight ledgers that store only the adjustment lines on top of a base ledger. Useful for management adjustments.
- **Currencies per ledger.** Each ledger and company code combination defines its currencies, such as company code currency and group currency.

## In the system


![Steps and transaction codes in this lesson: Ledgers and the Universal Journal](/images/blog/lesson-ledgers-and-universal-journal-figure.webp)
| Step | Where | What you do |
| --- | --- | --- |
| Review ledgers | FINSC_LEDGER | Check 0L is the leading ledger and add others if needed |
| Assign company code settings | SPRO > Financial Accounting > Financial Accounting Global Settings > Ledgers > Ledger > Define Settings for Ledgers and Currency Types | Currencies and fiscal year variant per company code |
| Accounting principles | Same IMG area > Define Accounting Principles and assign them to ledger groups | IFRS, local GAAP |

If the company code settings for the ledger are incomplete, postings fail with a message that the ledger settings are missing for the company code. In training clients this often appears as error FINS_ACDOC_CUST201. The fix is to complete the company code assignment in the ledger settings, not to change the posting.

## Common mistakes

- Creating a non-leading ledger "just in case". Every ledger adds work at month end.
- Changing currency settings after postings exist. Plan currencies before the first document.

## Practice

Open the ledger settings for your company code and write down the leading ledger, the currencies and the fiscal year variant it uses.
