---
title: What SAP FI is and where it fits
description: The job of Financial Accounting inside SAP S/4HANA, the modules it talks to, and the words you will hear from day one.
course: sap-fi-foundations
module: Getting started
moduleOrder: 1
order: 1
duration: 10 min
tcodes: []
lang: en
cover: "/images/blog/lesson-what-is-sap-fi-cover.jpg"
coverAlt: "Cover image for the lesson: What SAP FI is and where it fits"
draft: false
---

## Why it matters

SAP FI (Financial Accounting) is where a company's legal books live. Every invoice, payment, goods receipt and depreciation run ends up as a journal entry in FI. If you understand FI, you understand where the numbers on the balance sheet and the income statement come from.

## Key ideas

![Key ideas in this lesson: What SAP FI is and where it fits](/images/blog/lesson-what-is-sap-fi-figure.webp)

- **FI is external reporting.** It produces the books a company shows to auditors, tax authorities and shareholders: the general ledger, the trial balance and the financial statements.
- **CO is internal reporting.** Controlling looks at costs and profit by cost center, profit center or product. In S/4HANA, FI and CO write to the same table, so they always agree.
- **FI has sub-ledgers.** Accounts payable (vendors), accounts receivable (customers), asset accounting and bank accounting keep the detail. The general ledger keeps the totals through reconciliation accounts.
- **Other modules post into FI.** Purchasing (MM), sales (SD) and payroll create accounting documents automatically. You will often fix an FI problem by looking at the setup of another module.

## The three kinds of data

| Kind | What it is | Example |
| --- | --- | --- |
| Customizing | Settings made once by a consultant | Company code, fiscal year variant |
| Master data | Records used again and again | G/L account, vendor, asset |
| Transaction data | Day-to-day postings | A vendor invoice, a payment |

Most beginner confusion disappears once you ask, for any screen, "which of the three am I touching?"

## Common mistakes

- Learning transaction codes before the accounting behind them.
- Thinking FI works alone. Many FI errors start in MM or SD settings.

## Practice

Write down three business events from any company you know (a purchase, a sale, a salary payment). For each one, write the journal entry on paper and name the SAP module that would create it.
