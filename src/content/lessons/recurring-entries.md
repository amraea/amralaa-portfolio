---
title: "Recurring entries and accruals"
description: "Setting up postings that repeat every month, such as rent, and how accruals are handled in S/4HANA."
course: sap-fi-foundations
module: Daily postings
moduleOrder: 5
order: 4
duration: 15 min
tcodes:
  - FBD1
  - F.14
  - FBD3
lang: en
cover: "/images/blog/lesson-recurring-entries-cover.jpg"
coverAlt: "Cover image for the lesson: Recurring entries and accruals"
draft: false
---

## Why it matters

Fixed monthly postings such as rent or insurance should not be typed by hand every month. A recurring document posts them on schedule with the same accounts and amounts.

## Key ideas

- **Recurring entry document.** A template with a first run date, last run date and interval in months. It does not post anything by itself.
- **Running the program.** F.14 creates the real postings for the period, usually as part of the month-end checklist.
- **Accrual and deferral documents.** For one-off accruals, post with a reversal date so SAP can reverse them automatically at the start of the next period (F.81 for mass reversal of accruals).
- **Accrual engine.** S/4HANA also offers an accrual engine for complex cases such as purchase order accruals. Learn the basic tools first.

## In the system


![Steps and transaction codes in this lesson: Recurring entries and accruals](/images/blog/lesson-recurring-entries-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Create the template | FBD1 | Run schedule, header and lines |
| Display templates | FBD3 | Check what is scheduled |
| Post for the period | F.14 | Run for the settlement period |

## Common mistakes

- Forgetting to update the template when the rent changes.

## Practice

Create a monthly rent template for twelve months, run F.14 for this month and find the posted document.
