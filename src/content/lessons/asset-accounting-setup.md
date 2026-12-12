---
title: "Asset accounting setup"
description: "Chart of depreciation, depreciation areas and asset classes, the pieces you configure before the first asset."
course: sap-fi-subledgers-and-closing
module: Asset accounting
moduleOrder: 5
order: 1
duration: 25 min
tcodes:
  - EC08
  - OAOB
  - OAOA
  - AO90
lang: en
cover: "/images/blog/lesson-asset-accounting-setup-cover.jpg"
coverAlt: "Cover image for the lesson: Asset accounting setup"
draft: false
---

## Why it matters

Asset accounting is where many projects lose time, because a small setting in the chart of depreciation affects every asset. Get it right before migration.

## Key ideas

- **Chart of depreciation.** A country-specific list of depreciation areas, usually copied from SAP's reference chart with EC08 and assigned to the company code.
- **Depreciation areas.** Area 01 for book depreciation, plus areas for tax, group or other principles. In S/4HANA each area is linked to an accounting principle and ledger group, so postings reach the right ledger.
- **Asset classes.** Buildings, machinery, vehicles, IT. Each class sets the account determination, screen layout, number range and default useful life.
- **Account determination.** Links the asset class to the balance sheet account, accumulated depreciation and depreciation expense accounts.

## In the system


![Steps and transaction codes in this lesson: Asset accounting setup](/images/blog/lesson-asset-accounting-setup-figure.webp)
| Step | Where | What you do |
| --- | --- | --- |
| Copy chart of depreciation | EC08 | From the country reference |
| Assign to company code | OAOB | One chart per company code |
| Define asset classes | OAOA | Class, account determination, number range |
| Accounts | AO90 | G/L accounts per account determination |

## Common mistakes

- Using one asset class for everything, which makes the fixed asset register useless.

## Practice

Copy a chart of depreciation, assign it to your company code, and create classes for buildings, vehicles and IT equipment.
