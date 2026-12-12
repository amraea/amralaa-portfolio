---
title: "Your first journal entry"
description: "Posting a G/L document with FB50, simulating it, and reading the result in FB03."
course: sap-fi-foundations
module: Daily postings
moduleOrder: 5
order: 1
duration: 20 min
tcodes:
  - FB50
  - FB03
lang: en
cover: "/images/blog/lesson-first-journal-entry-cover.jpg"
coverAlt: "Cover image for the lesson: Your first journal entry"
draft: false
---

## Why it matters

Once settings and accounts are in place, a simple journal entry tests all of them at once. If FB50 posts cleanly, the foundations are right.

## Key ideas

- **Header.** Document date (date on the source document), posting date (decides the period), company code, document type and currency.
- **Items.** Account, debit or credit, amount, and any required fields such as cost center or text.
- **Simulate before posting.** Simulation shows the full document, including automatic lines such as tax, without saving it.
- **The balance must be zero.** The traffic light turns green only when debits equal credits.

## In the system


![Steps and transaction codes in this lesson: Your first journal entry](/images/blog/lesson-first-journal-entry-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Enter the entry | FB50 | Header, then the debit and credit lines |
| Simulate | FB50 > Simulate | Check accounts and amounts |
| Post and display | FB03 | Open the document number you received |

In FB03 use the general ledger view to see the entry by ledger, and the entry view to see it as the user entered it.

## Common mistakes

- Confusing document date and posting date, which puts the entry in the wrong period.
- Ignoring the warning messages that appear before posting.

## Practice

Post an expense paid in cash with a cost center, then display it in FB03 and find the ACDOCA fields such as profit center that were filled automatically.
