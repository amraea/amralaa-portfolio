---
title: "Incoming payments and payment differences"
description: "Clearing customer invoices when money arrives, including partial payments and small differences."
course: sap-fi-subledgers-and-closing
module: Accounts receivable
moduleOrder: 3
order: 2
duration: 20 min
tcodes:
  - F-28
  - F-32
  - FBRA
lang: en
cover: "/images/blog/lesson-incoming-payments-cover.jpg"
coverAlt: "Cover image for the lesson: Incoming payments and payment differences"
draft: false
---

## Why it matters

Matching cash to invoices keeps receivables accurate and tells collections who still owes money.

## Key ideas

- **F-28.** Enter the bank account and amount received, select the customer's open items, and post. SAP clears what matches.
- **Partial payment.** Leaves the invoice open and adds a payment line linked to it.
- **Residual item.** Clears the invoice and creates a new open item for the remaining amount.
- **Payment difference within tolerance.** Written off automatically to a cash discount or difference account, based on the tolerance groups you set earlier.
- **Resetting clearing.** FBRA undoes a clearing, for example before reversing a wrong payment.

## In the system


![Steps and transaction codes in this lesson: Incoming payments and payment differences](/images/blog/lesson-incoming-payments-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Post the payment | F-28 | Bank, amount, customer, process open items |
| Clear existing items | F-32 | Match a payment already posted with invoices |
| Undo a clearing | FBRA | Reset, then reverse if needed |

## Common mistakes

- Posting the payment without clearing, so both the invoice and the payment stay open.

## Practice

Receive a payment slightly below the invoice amount, once within tolerance and once above it, and compare the results.
