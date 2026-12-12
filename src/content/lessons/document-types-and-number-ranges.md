---
title: "Document types and number ranges"
description: "What the two letters at the top of every FI document mean and how SAP numbers documents per company code and year."
course: sap-fi-foundations
module: General ledger settings
moduleOrder: 3
order: 2
duration: 15 min
tcodes:
  - OBA7
  - FBN1
lang: en
cover: "/images/blog/lesson-document-types-and-number-ranges-cover.jpg"
coverAlt: "Cover image for the lesson: Document types and number ranges"
draft: false
---

## Why it matters

The document type tells you, and the auditors, what kind of business event created a posting. It also controls which accounts can be posted and which number range the document gets.

## Key ideas

- **Common document types.** SA is a G/L posting, KR a vendor invoice, KZ a vendor payment, DR a customer invoice, DZ a customer payment, AA an asset posting. WE and RE come from logistics (goods receipt and invoice receipt).
- **Allowed account types.** Each document type allows some account types: A assets, D customers, K vendors, M materials, S G/L accounts. KR does not allow customer lines.
- **Number ranges.** Each document type points to a number range key. Ranges are defined per company code and per fiscal year, so year-end needs new intervals or a range valid for all years (year 9999).
- **Internal versus external numbering.** Internal means SAP assigns the number. External means the user types it, used mainly for documents coming from outside systems.

## In the system


![Steps and transaction codes in this lesson: Document types and number ranges](/images/blog/lesson-document-types-and-number-ranges-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Review document types | OBA7 | Check number range key and allowed account types |
| Maintain number ranges | FBN1 | Intervals per company code and year |

## Common mistakes

- Forgetting to create number ranges for the new year, so the first posting in January fails.
- Using SA for everything. Reports by document type then become useless.

## Practice

In FBN1, check that your company code has intervals for the current year for the ranges behind SA, KR and DR.
