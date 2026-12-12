---
title: The chart of accounts
description: Operating, group and country charts of accounts, what lives at chart level versus company code level, and how to assign a chart to a company code.
course: sap-fi-foundations
module: Enterprise structure
moduleOrder: 2
order: 2
duration: 15 min
tcodes:
  - OB13
  - OB62
lang: en
cover: "/images/blog/lesson-chart-of-accounts-cover.jpg"
coverAlt: "Cover image for the lesson: The chart of accounts"
draft: false
---

## Why it matters

The chart of accounts is the list of G/L accounts a company code can post to. When several companies share one chart, their reports line up without mapping.

## Key ideas

- **Operating chart of accounts.** The chart used for daily postings. Each company code is assigned exactly one.
- **Group chart of accounts.** An optional second chart used for consolidation. Each operating account can point to a group account.
- **Country chart of accounts.** An optional chart for local legal reporting when it differs from the operating chart.
- **Two levels of a G/L account.** The chart-of-accounts part (number, name, account type) is shared by every company code that uses the chart. The company-code part (currency, open item management, field status group, reconciliation type) is maintained per company code.
- **Length of account numbers.** Set once in OB13. Changing it later is painful, so agree on it with the business first.

## In the system


![Steps and transaction codes in this lesson: The chart of accounts](/images/blog/lesson-chart-of-accounts-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Define the chart | OB13 | Key, description, language, account number length |
| Assign it to the company code | OB62 | Operating chart, and group or country chart if used |

## Common mistakes

- Creating one chart per company "to keep things simple". Group reporting then needs mapping forever.
- Mixing up the chart level and the company-code level of an account when a posting fails.

## Practice

Create a chart of accounts for your training company code and assign it in OB62. Then check that it appears in OBY6.
