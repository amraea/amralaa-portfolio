---
title: Company and company code
description: The two organizational units every FI posting belongs to, how to create them and which global settings to check before anything else.
course: sap-fi-foundations
module: Enterprise structure
moduleOrder: 2
order: 1
duration: 20 min
tcodes:
  - OX15
  - OX02
  - OX16
  - OBY6
lang: en
cover: "/images/blog/lesson-fi-enterprise-structure-cover.jpg"
coverAlt: "Cover image for the lesson: Company and company code"
draft: false
---

## Why it matters

Every FI document is posted in a **company code**. Before a single G/L account, vendor or posting exists, the system needs to know which legal entity owns the books.

## Key ideas

- **Company code** is the legal entity that produces its own balance sheet and income statement. It has a four-character key, a currency, a country and a language.
- **Company** is the group-level unit used for consolidation. Several company codes can belong to one company.
- **Global parameters** (OBY6) are company-code settings that control postings: chart of accounts, fiscal year variant, field status variant, posting period variant, and whether the company code is productive.
- **Order matters.** Create the company code first, then the chart of accounts and fiscal year variant, then assign them. The assignments only appear in OBY6 once they exist.

## In the system


![Steps and transaction codes in this lesson: Company and company code](/images/blog/lesson-fi-enterprise-structure-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Define the company | OX15 | Key, name, country, currency |
| Define the company code | OX02 | Copy from a reference company code or create new, then enter address |
| Assign company code to company | OX16 | Link the two |
| Review global parameters | OBY6 | Check each field after the later lessons are done |

Copying from a reference company code (in the IMG under Enterprise Structure) brings G/L account settings and many assignments with it. It saves time but also copies settings you may not want, so review OBY6 afterwards.

## Common mistakes

- Picking a key that already exists in a shared training client.
- Leaving the company code marked as productive in a test client, which blocks some deletions and resets.

## Practice

Create a training company code with your own key, assign it to a company, and open OBY6. Note which fields are still empty; you will fill them over the next three lessons.
