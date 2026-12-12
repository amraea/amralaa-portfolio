---
title: "Field status: which fields appear on a posting"
description: "How field status variants and groups make fields required, optional or hidden on G/L lines."
course: sap-fi-foundations
module: General ledger settings
moduleOrder: 3
order: 4
duration: 15 min
tcodes:
  - OBC4
  - OBC5
lang: en
cover: "/images/blog/lesson-field-status-cover.jpg"
coverAlt: "Cover image for the lesson: Field status: which fields appear on a posting"
draft: false
---

## Why it matters

When a posting says "cost center is a required field" or a field you need is missing, field status is usually the reason. It is set in two places and the stricter one wins.

## Key ideas

- **Field status variant.** A container of field status groups, assigned to the company code.
- **Field status group.** Set on each G/L account (company code level). It lists fields such as cost center, assignment, text and business area as required, optional or suppressed.
- **Posting key field status.** Each posting key also has field status. SAP combines both. Required beats optional, and suppressed plus required gives an error.
- **Typical groups.** G001 general, G004 cost accounts, G005 bank accounts, G067 reconciliation accounts. Names vary by system, so check yours.

## In the system


![Steps and transaction codes in this lesson: Field status: which fields appear on a posting](/images/blog/lesson-field-status-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Define or copy the variant | OBC4 | Usually copy 0001 to your own variant |
| Assign it to the company code | OBC5 | One variant per company code |
| Set the group on the account | FS00 | Create/bank/interest tab |

## Common mistakes

- Editing the standard variant 0001 used by other company codes.
- Making text required everywhere, which slows every posting.

## Practice

Make the assignment field required on one expense account's field status group and try posting without it.
