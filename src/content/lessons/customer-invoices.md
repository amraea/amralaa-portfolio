---
title: "Customer invoices"
description: "Posting a customer invoice in FI with FB70, and how invoices from sales (SD) reach accounting."
course: sap-fi-subledgers-and-closing
module: Accounts receivable
moduleOrder: 3
order: 1
duration: 15 min
tcodes:
  - FB70
  - FBL5N
lang: en
cover: "/images/blog/lesson-customer-invoices-cover.jpg"
coverAlt: "Cover image for the lesson: Customer invoices"
draft: false
---

## Why it matters

Customer invoices create receivables and revenue. Most come from SD billing, but finance still posts invoices for services or one-off charges.

## Key ideas

- **FB70.** Direct FI invoice: customer, amount, tax and revenue account. Uses document type DR.
- **SD billing.** VF01 billing documents post to FI automatically, with revenue accounts found by account determination.
- **Payment terms and dunning.** The due date and the dunning procedure on the customer decide when collection starts.

## In the system


![Steps and transaction codes in this lesson: Customer invoices](/images/blog/lesson-customer-invoices-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Enter an invoice | FB70 | Customer, invoice date, amount, tax, revenue line |
| See open items | FBL5N | Open receivables with due dates |

## Common mistakes

- Using a revenue account of type primary costs or revenue without the profitability segment or profit center the business expects.

## Practice

Post a service invoice in FB70 and find it in FBL5N with its due date.
