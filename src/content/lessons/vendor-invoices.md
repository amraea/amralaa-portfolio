---
title: "Vendor invoices"
description: "Posting an invoice directly in FI with FB60, how it differs from a purchase order invoice in MIRO, and how payment terms set the due date."
course: sap-fi-subledgers-and-closing
module: Accounts payable
moduleOrder: 2
order: 1
duration: 20 min
tcodes:
  - FB60
  - MIRO
  - FBL1N
lang: en
cover: "/images/blog/lesson-vendor-invoices-cover.jpg"
coverAlt: "Cover image for the lesson: Vendor invoices"
draft: false
---

## Why it matters

Vendor invoices create the liabilities you will pay later. The way they are entered decides the due date, the tax and the accounts hit.

## Key ideas

- **FB60.** For invoices without a purchase order, such as utilities or professional fees. You choose the expense account yourself.
- **MIRO.** For invoices against a purchase order. Logistics invoice verification matches quantities and prices with the order and goods receipt, and posts against GR/IR.
- **Payment terms.** Set on the vendor and copied to the invoice. They calculate the baseline date, due date and any cash discount.
- **Tax code.** Decides the tax account and rate. With "calculate tax" SAP adds the tax line automatically.
- **Document type.** FB60 uses KR, MIRO uses RE by default.

## In the system


![Steps and transaction codes in this lesson: Vendor invoices](/images/blog/lesson-vendor-invoices-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Enter a non-PO invoice | FB60 | Vendor, invoice date, amount, tax, expense line |
| Enter a PO invoice | MIRO | Purchase order reference, check the balance |
| See open items | FBL1N | Open invoices per vendor with due dates |

## Common mistakes

- Using FB60 for an invoice that has a purchase order, which leaves the GR/IR account open forever.

## Practice

Post a utility invoice in FB60 with tax, then find it as an open item in FBL1N and check its due date.
