---
title: "Reversing a document"
description: "The correct way to undo a posting, the reversal reasons, and when a reversal is not allowed."
course: sap-fi-foundations
module: Daily postings
moduleOrder: 5
order: 3
duration: 10 min
tcodes:
  - FB08
  - F.80
lang: en
cover: "/images/blog/lesson-reversals-cover.jpg"
coverAlt: "Cover image for the lesson: Reversing a document"
draft: false
---

## Why it matters

In SAP you do not delete or edit amounts on a posted document. You reverse it, so the audit trail shows both the mistake and the correction.

## Key ideas

- **Reversal reason.** Required. It decides whether the reversal may use a different posting date and whether it is a negative posting.
- **Negative posting.** Reverses by reducing the original side instead of posting the opposite side, so account totals look as if the original never happened. It must be allowed for the company code.
- **What blocks a reversal.** Cleared items must be reset first, and documents from other modules (such as an invoice from MIRO) must be reversed in their own module.

## In the system


![Steps and transaction codes in this lesson: Reversing a document](/images/blog/lesson-reversals-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Reverse one document | FB08 | Document number, year, reason |
| Mass reversal | F.80 | Several documents at once |

## Common mistakes

- Trying to reverse a cleared payment without resetting the clearing first (FBRA).

## Practice

Reverse the entry from your first journal entry lesson with reason 01, then display both documents and find the link between them.
