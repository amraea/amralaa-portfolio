---
title: "Depreciation runs and asset year end"
description: "Posting monthly depreciation and closing the asset year so the next one can open."
course: sap-fi-subledgers-and-closing
module: Asset accounting
moduleOrder: 5
order: 3
duration: 20 min
tcodes:
  - AFAB
  - AJRW
  - AJAB
lang: en
cover: "/images/blog/lesson-depreciation-and-asset-year-end-cover.jpg"
coverAlt: "Cover image for the lesson: Depreciation runs and asset year end"
draft: false
---

## Why it matters

Depreciation is a month-end step finance cannot skip, and the asset year must be opened and closed in order or postings stop.

## Key ideas

- **Depreciation run (AFAB).** Posts planned depreciation for the period to the G/L. Run it in test mode first and review the log.
- **Planned versus posted.** Planned values are calculated as soon as an asset changes. AFAB only moves them to the ledger.
- **Fiscal year change (AJRW).** Opens the new asset year and carries balances forward. Run it at the start of the new year.
- **Year-end closing (AJAB).** Closes the old asset year once all depreciation is posted and the auditors are done.

## In the system


![Steps and transaction codes in this lesson: Depreciation runs and asset year end](/images/blog/lesson-depreciation-and-asset-year-end-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Post depreciation | AFAB | Company code, year, period, test run first |
| Open the new year | AJRW | New fiscal year |
| Close the old year | AJAB | Closing year, test run first |

## Common mistakes

- Running AFAB in update mode with errors in the log, then wondering why some assets have no depreciation.

## Practice

Run AFAB in test mode for this period, read the log, then post it and check the expense in FAGLB03.
