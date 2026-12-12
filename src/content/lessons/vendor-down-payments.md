---
title: "Down payments to vendors"
description: "How advance payments are tracked separately with special G/L transactions and cleared against the final invoice."
course: sap-fi-subledgers-and-closing
module: Accounts payable
moduleOrder: 2
order: 3
duration: 15 min
tcodes:
  - F-47
  - F-48
  - F-54
lang: en
cover: "/images/blog/lesson-vendor-down-payments-cover.jpg"
coverAlt: "Cover image for the lesson: Down payments to vendors"
draft: false
---

## Why it matters

When a company pays before receiving the invoice, the payment is an asset (an advance), not a reduction of payables. SAP keeps it apart with a special G/L indicator.

## Key ideas

- **Special G/L indicator A.** Marks a down payment. It posts to an alternative reconciliation account defined for the normal payables account.
- **Request versus payment.** A down payment request (F-47) is a noted item that does not post a balance but can be paid by F110. The down payment itself (F-48) posts the money.
- **Clearing.** After the final invoice arrives, F-54 transfers the down payment against the invoice so only the remaining balance stays open.

## In the system


![Steps and transaction codes in this lesson: Down payments to vendors](/images/blog/lesson-vendor-down-payments-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Request | F-47 | Optional, for approval and payment run |
| Pay | F-48 | Bank, vendor, special G/L indicator A |
| Clear against invoice | F-54 | Select the invoice and the down payment |

## Common mistakes

- Paying the advance as a normal payment, which shows the vendor with a debit balance in payables.

## Practice

Post a down payment, then the final invoice, then clear them with F-54 and check the vendor balance.
