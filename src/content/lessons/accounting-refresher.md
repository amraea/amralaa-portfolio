---
title: The accounting you need before SAP
description: Debits, credits, the five account types and the journal entry, the only accounting this course assumes you already know.
course: sap-fi-foundations
module: Getting started
moduleOrder: 1
order: 3
duration: 15 min
tcodes: []
lang: en
cover: "/images/blog/lesson-accounting-refresher-cover.jpg"
coverAlt: "Cover image for the lesson: The accounting you need before SAP"
draft: false
---

## Why it matters

SAP will not teach you accounting. It assumes you know it. Most students who struggle with FI are really struggling with the journal entry behind the screen.

## Key ideas

![Key ideas in this lesson: The accounting you need before SAP](/images/blog/lesson-accounting-refresher-figure.webp)

- **Five account types.** Assets, liabilities and equity sit on the balance sheet. Revenue and expenses sit on the income statement.
- **Debit and credit.** Assets and expenses increase with a debit. Liabilities, equity and revenue increase with a credit.
- **Every entry balances.** Total debits equal total credits. SAP will not post a document that does not balance.
- **Balance sheet accounts carry forward.** Their closing balance becomes next year's opening balance. Income statement accounts close into retained earnings.

## Five entries to know by heart

| Event | Debit | Credit |
| --- | --- | --- |
| Owner pays in capital | Bank | Paid-in capital |
| Buy goods on credit | Inventory or expense | Vendor |
| Pay the vendor | Vendor | Bank |
| Sell on credit | Customer | Revenue |
| Customer pays | Bank | Customer |

Each of these becomes a posting in a later lesson of this course.

## In SAP terms

In SAP a vendor and a customer are not G/L accounts. They are sub-ledger accounts. Each one is linked to a **reconciliation account** in the general ledger, which receives the total automatically. You will meet this in the G/L master data module.

## Practice

Before every posting exercise in this course, write the entry on paper first. Then make the system agree with you.
