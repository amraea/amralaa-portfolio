---
title: "Dunning: reminding customers"
description: "How the dunning program finds overdue items and sends reminder letters with increasing levels."
course: sap-fi-subledgers-and-closing
module: Accounts receivable
moduleOrder: 3
order: 3
duration: 15 min
tcodes:
  - FBMP
  - F150
lang: en
cover: "/images/blog/lesson-dunning-cover.jpg"
coverAlt: "Cover image for the lesson: Dunning: reminding customers"
draft: false
---

## Why it matters

Dunning is the automatic version of "please pay us". It saves collectors time and keeps reminders consistent.

## Key ideas

- **Dunning procedure.** Defines the interval between runs, the grace days, the number of levels and the text per level. Assigned on the customer's company code data.
- **Dunning levels.** Level 1 might be a friendly reminder, level 3 a final notice. Charges and interest can be added per level.
- **Dunning run.** Like the payment run: parameters, proposal, edit, print.
- **Dunning block.** Stops a customer or item from being dunned, for example during a dispute.

## In the system


![Steps and transaction codes in this lesson: Dunning: reminding customers](/images/blog/lesson-dunning-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Define the procedure | FBMP | Levels, days, charges, forms |
| Run dunning | F150 | Parameters, proposal, print |

## Common mistakes

- Forgetting to assign the procedure to the customer, so overdue items never appear.

## Practice

Assign a dunning procedure to your test customer, back-date an invoice so it is overdue, and run F150.
