---
title: The SAP FI enterprise structure
description: Company, company code, chart of accounts and fiscal year variant, and the order you set them up in.
course: sap-fi-foundations
module: Enterprise structure
moduleOrder: 1
order: 1
duration: 20 min
tcodes:
  - OX15
  - OX02
  - OB13
  - OB62
  - OB29
  - OB37
  - OBY6
lang: en
draft: true
---

> Sample lesson to show the layout. Replace it with your own lecture notes before publishing.

## Why it comes first

Every FI document is posted in a **company code**. Before any G/L account, vendor or posting exists, the system needs to know which legal entity owns the books, which chart of accounts it uses and how its fiscal year is split into periods.

## The objects and their transaction codes

| Object | What it represents | T-code |
| --- | --- | --- |
| Company | The group-level entity used for consolidation | OX15 |
| Company code | The legal entity that produces its own financial statements | OX02 |
| Chart of accounts | The list of G/L accounts a company code uses | OB13 |
| Assign company code to chart of accounts | Links the two | OB62 |
| Fiscal year variant | Number of posting and special periods | OB29 |
| Assign company code to fiscal year variant | Links the two | OB37 |
| Global parameters | Company code settings that control postings | OBY6 |

## Exercise

Create a training company code, assign it a chart of accounts and a fiscal year variant, then review its global parameters in OBY6.
