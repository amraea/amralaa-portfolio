---
title: "Account groups and retained earnings"
description: "How account groups organize G/L accounts by number range and screen layout, and why the retained earnings account must exist before the first year end."
course: sap-fi-foundations
module: G/L master data
moduleOrder: 4
order: 1
duration: 15 min
tcodes:
  - OBD4
  - OB53
lang: en
cover: "/images/blog/lesson-gl-account-groups-cover.jpg"
coverAlt: "Cover image for the lesson: Account groups and retained earnings"
draft: false
---

## Why it matters

Before you create G/L accounts you need account groups. They decide the number range an account must fall in and which fields are shown when the account is created.

## Key ideas

- **Account group.** Defined per chart of accounts. Typical groups are assets, liabilities, equity, revenue, expenses and bank accounts, each with a from/to number interval.
- **Field selection.** Each group can make master data fields required, optional or hidden in FS00.
- **P&L statement account type.** Every income statement account carries a type that points to a retained earnings account. At year end, SAP carries the net P&L balance forward into that account.
- **Retained earnings account.** Defined in OB53. Without it you cannot save a P&L account.

## In the system


![Steps and transaction codes in this lesson: Account groups and retained earnings](/images/blog/lesson-gl-account-groups-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Define account groups | OBD4 | Groups and number intervals per chart of accounts |
| Define retained earnings | OB53 | P&L statement account type X to an equity account |

## Common mistakes

- Overlapping intervals between groups, which lets an expense account be created as an asset.

## Practice

Create account groups for your chart of accounts with clear, non-overlapping ranges, and set the retained earnings account.
