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

## Planned versus posted: verify both records

<figure class="learning-flow" style="margin:1.5rem 0">
<svg viewBox="0 0 495 183" role="img" aria-labelledby="depreciation-and-asset-year-end-en-flowtitle" width="495" height="183" style="display:block;width:min(100%, 495px);height:auto;font-family:system-ui,sans-serif" xmlns="http://www.w3.org/2000/svg"><title id="depreciation-and-asset-year-end-en-flowtitle">Planned versus posted: verify both records: Master data + date، Planned value، Approved run، Posted value + G/L</title><defs><marker id="depreciation-and-asset-year-end-en-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth"><path d="M0 0L7 3.5L0 7z" fill="#28596a"/></marker></defs><path d="M232 45H260" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#depreciation-and-asset-year-end-en-arrow)"/><path d="M370 77V105" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#depreciation-and-asset-year-end-en-arrow)"/><path d="M260 138H235" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#depreciation-and-asset-year-end-en-arrow)"/><g><rect x="15" y="15" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="51" fill="#123548" font-size="16" text-anchor="middle" >Master data + date</text><circle cx="31" cy="27" r="8" fill="#28596a"/><text x="31" y="31" fill="#fff" font-size="10" text-anchor="middle">1</text></g><g><rect x="263" y="15" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="51" fill="#123548" font-size="16" text-anchor="middle" >Planned value</text><circle cx="279" cy="27" r="8" fill="#28596a"/><text x="279" y="31" fill="#fff" font-size="10" text-anchor="middle">2</text></g><g><rect x="263" y="108" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="144" fill="#123548" font-size="16" text-anchor="middle" >Approved run</text><circle cx="279" cy="120" r="8" fill="#28596a"/><text x="279" y="124" fill="#fff" font-size="10" text-anchor="middle">3</text></g><g><rect x="15" y="108" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="144" fill="#123548" font-size="16" text-anchor="middle" >Posted value + G/L</text><circle cx="31" cy="120" r="8" fill="#28596a"/><text x="31" y="124" fill="#fff" font-size="10" text-anchor="middle">4</text></g></svg>
<figcaption>1. Master data + date · 2. Planned value · 3. Approved run · 4. Posted value + G/L</figcaption>
</figure>

An asset can have planned EGP 400 depreciation for a month while FI actuals remain zero before the run. If the approved run posts the amount, debit depreciation expense EGP 400 and credit accumulated depreciation EGP 400; verify both asset posted values and the G/L document. This is not cash spending. The asset's key, dates and area produce the plan; the authorized run and posting status explain the actuals.

| Plan versus actual | Next check |
| --- | --- |
| No plan | Compare key, useful life, capitalization and area. |
| Plan exists, actual missing | Inspect log, period, and whether the area posts to FI. |
| Actual posted but differs from monthly estimate | Compare cumulative values, changes, dates and correction or catch-up lines on the same area. |

**Interview checkpoint:** How do you prove depreciation made it into closing reports? Reconcile the run log, asset periods and G/L actuals; a planned value alone is not proof. [Reference run](/build/fi/p19/#FI-P19-001).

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
