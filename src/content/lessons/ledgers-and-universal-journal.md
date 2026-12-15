---
title: "Ledgers and the Universal Journal"
description: "How ACDOCA integrates FI and CO actuals, and how leading, non-leading and extension ledgers differ."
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

ACDOCA integrates actual FI and CO line items with relevant actuals from Asset Accounting, Margin Analysis and Material Ledger. This is not one row per business transaction: entry-view data and ledger-specific line items serve different needs.

## Key ideas

- **ACDOCA.** Actual journal line items hold currency amounts and account assignments. A transaction may generate multiple lines and ledger-specific records. `BKPF` holds document headers; `BSEG` remains for operational entry-view items where applicable.
- **Leading ledger (0L).** The ledger that holds the books for the group accounting principle, often IFRS. Every company code is assigned to it automatically.
- **Non-leading standard ledgers.** These support parallel accounting. Shared postings normally reach assigned standard ledgers; postings for a specific accounting principle can target a ledger group.
- **Extension ledgers.** They store their own adjustment lines on top of an underlying ledger. Reports for an extension ledger include the underlying ledger’s data and the extension’s own lines. The GUI/IMG configuration steps below apply to the relevant on-premises or Private Edition training setup.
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

## Related reading and official references

- [Universal Journal and worked supplier-invoice example](/blog/universal-journal-acdoca/)
- [SAP Help: Universal Journal FAQ](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/3eb1567cf97543c08087efb0936964e6/8b8e5695c4dc4749a706f9fa2f6bda92.html)
- [SAP Learning: Basic G/L and ledger settings](https://learning.sap.com/courses/customizing-core-settings-in-financial-accounting-in-sap-s4hana/checking-the-basic-settings-in-general-ledger-g-l-accounting)
