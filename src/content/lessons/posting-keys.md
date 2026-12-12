---
title: "Posting keys"
description: "The two-digit codes that decide debit or credit and the account type on each line of an FI document."
course: sap-fi-foundations
module: General ledger settings
moduleOrder: 3
order: 3
duration: 10 min
tcodes:
  - OB41
lang: en
cover: "/images/blog/lesson-posting-keys-cover.jpg"
coverAlt: "Cover image for the lesson: Posting keys"
draft: false
---

## Why it matters

In classic SAP GUI posting screens such as F-02 you enter a posting key on every line. Even in Enjoy screens like FB50 and FB60 the system picks one behind the scenes, and you will see it in FB03.

## Key ideas

- **What a posting key sets.** Debit or credit, the account type, and which fields appear on the line.
- **Keys you will use most.**
  - 40 debit G/L account, 50 credit G/L account
  - 01 customer invoice (debit), 15 incoming payment (credit customer)
  - 31 vendor invoice (credit), 25 outgoing payment (debit vendor)
  - 70 debit asset, 75 credit asset
- **Special G/L transactions** such as down payments use their own keys (for example 29 and 39 with a special G/L indicator).
- **Rarely changed.** Posting keys are delivered by SAP and shared across clients. Know them, but leave them alone.

## In the system


![Steps and transaction codes in this lesson: Posting keys](/images/blog/lesson-posting-keys-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Display posting keys | OB41 | Look at 40, 50, 01, 31 to see debit/credit and field status |

## Common mistakes

- Using 40/50 on a reconciliation account. SAP blocks it, because those accounts can only be posted through the customer or vendor.

## Practice

Post a simple G/L entry in F-02 with keys 40 and 50, then display it in FB03 and match each line to its key.
