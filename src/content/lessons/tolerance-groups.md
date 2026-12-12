---
title: "Tolerance groups and posting limits"
description: "How SAP limits the amount a user can post and the payment differences it accepts automatically."
course: sap-fi-foundations
module: General ledger settings
moduleOrder: 3
order: 5
duration: 15 min
tcodes:
  - OBA4
  - OB57
  - OBA3
lang: en
cover: "/images/blog/lesson-tolerance-groups-cover.jpg"
coverAlt: "Cover image for the lesson: Tolerance groups and posting limits"
draft: false
---

## Why it matters

Tolerances protect the company from large mistakes and save time on small differences. If no tolerance group exists for a company code, users cannot post at all.

## Key ideas

- **Employee tolerance group.** Sets the maximum amount per document and per open item a user may post, and the payment differences they may write off.
- **Blank group.** A group with no key applies to every user not assigned elsewhere. Create it first for each company code.
- **Customer and vendor tolerances.** Separate groups that control how much difference is accepted when clearing payments against invoices.
- **Percent and absolute limits.** SAP uses the lower of the two.

## In the system


![Steps and transaction codes in this lesson: Tolerance groups and posting limits](/images/blog/lesson-tolerance-groups-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Define employee tolerance groups | OBA4 | Blank group plus groups for seniors |
| Assign users | OB57 | User ID to group |
| Customer/vendor tolerances | OBA3 | Payment difference rules |

## Common mistakes

- Missing the blank group, then getting an error on the very first posting in a new company code.

## Practice

Create a blank tolerance group with a small limit, post above it and read the message. Then raise it.
