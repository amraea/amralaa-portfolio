---
title: "Outgoing payments and the payment run"
description: "Paying vendors one at a time with F-53, and paying many at once with the automatic payment program F110."
course: sap-fi-subledgers-and-closing
module: Accounts payable
moduleOrder: 2
order: 2
duration: 25 min
tcodes:
  - F-53
  - F110
  - FBZP
lang: en
cover: "/images/blog/lesson-outgoing-payments-cover.jpg"
coverAlt: "Cover image for the lesson: Outgoing payments and the payment run"
draft: false
---

## Why it matters

Paying the right vendor the right amount on the right day is one of the most visible jobs in finance. The payment run does it at scale with controls.

## Key ideas

- **Manual payment (F-53).** Choose the bank account, the vendor and the open items to clear. Good for one-off payments.
- **Automatic payment program (F110).** Selects due items by run date, company code, payment method and vendor, proposes payments, lets you edit the proposal, then posts and creates payment media.
- **Setup in FBZP.** All company codes, paying company codes, payment methods per country and per company code, bank determination (house bank ranking and available amounts).
- **Proposal before run.** Always review the proposal and its exception list. Blocked or incomplete items appear there with the reason.

## In the system


![Steps and transaction codes in this lesson: Outgoing payments and the payment run](/images/blog/lesson-outgoing-payments-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Configure | FBZP | Payment methods, bank determination |
| Pay one vendor | F-53 | Bank, amount, select open items |
| Run payments | F110 | Parameters, proposal, edit, payment run, print/DME |

## Common mistakes

- Missing payment method on the vendor or the invoice, so the item never appears in the proposal.
- Not enough available amount in bank determination.

## Practice

Run F110 for your test vendor: create parameters, run the proposal, read the log and then run the payment.
