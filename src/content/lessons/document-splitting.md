---
title: "Document splitting"
description: "How SAP splits every line of a document by profit center or segment so you can produce a balance sheet per segment."
course: sap-fi-subledgers-and-closing
module: Advanced general ledger
moduleOrder: 6
order: 1
duration: 30 min
tcodes:
  - FB03
  - FAGLL03H
lang: en
cover: "/images/blog/lesson-document-splitting-cover.jpg"
coverAlt: "Cover image for the lesson: Document splitting"
draft: false
---

## Why it matters

Companies that report by segment or profit center need a full balance sheet for each one, including payables, receivables and tax. Document splitting makes every document balance per profit center or segment.

## Key ideas

- **Splitting characteristics.** The fields you want balanced, usually profit center and segment. Mark "zero balance" so each document balances per value.
- **Item categories.** Every G/L account gets a category that tells the splitting logic what it is. Examples: 01000 balance sheet account, 02000 customer, 03000 vendor, 04000 cash, 20000 expense, 30000 revenue, 05100 taxes on sales and purchases.
- **Business transactions and variants.** Each document type is assigned to a business transaction (invoice, payment, transfer) that defines which item categories are allowed and which are split.
- **Inheritance and default.** Lines without a profit center can inherit it from other lines, or use a default value as a last resort.

## In the system


![Steps and transaction codes in this lesson: Document splitting](/images/blog/lesson-document-splitting-figure.webp)
| Step | Where | What you do |
| --- | --- | --- |
| Activate and set characteristics | SPRO > Financial Accounting > General Ledger Accounting > Business Transactions > Document Splitting | Splitting method, characteristics, zero balance |
| Classify accounts | Same area > Classify G/L Accounts for Document Splitting | Item category per account range |
| Classify document types | Same area > Classify Document Types | Business transaction and variant |
| Check the result | FB03 > General ledger view | See the split lines |

A classic training error is GLT2076, which says an item category is not allowed for the business transaction. It usually means an account has the wrong item category or is not classified at all. Fix the classification, not the posting.

## Common mistakes

- Activating splitting late in a live system. It is best decided before go-live because existing open items lack split information.
- Leaving accounts unclassified, which fails postings in surprising places.

## Practice

Classify your accounts, post a vendor invoice with two expense lines on two profit centers, and check in the general ledger view that the payable is split too.
