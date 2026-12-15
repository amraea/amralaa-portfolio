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

## Asset Accounting: follow the configuration chain

<figure class="learning-flow" style="margin:1.5rem 0">
<svg viewBox="0 0 495 183" role="img" aria-labelledby="asset-accounting-setup-en-flowtitle" width="495" height="183" style="display:block;width:min(100%, 495px);height:auto;font-family:system-ui,sans-serif" xmlns="http://www.w3.org/2000/svg"><title id="asset-accounting-setup-en-flowtitle">Asset Accounting: follow the configuration chain: Company code، Depreciation chart، Areas + terms، Class → account key</title><defs><marker id="asset-accounting-setup-en-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth"><path d="M0 0L7 3.5L0 7z" fill="#28596a"/></marker></defs><path d="M232 45H260" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#asset-accounting-setup-en-arrow)"/><path d="M370 77V105" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#asset-accounting-setup-en-arrow)"/><path d="M260 138H235" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#asset-accounting-setup-en-arrow)"/><g><rect x="15" y="15" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="51" fill="#123548" font-size="16" text-anchor="middle" >Company code</text><circle cx="31" cy="27" r="8" fill="#28596a"/><text x="31" y="31" fill="#fff" font-size="10" text-anchor="middle">1</text></g><g><rect x="263" y="15" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="51" fill="#123548" font-size="16" text-anchor="middle" >Depreciation chart</text><circle cx="279" cy="27" r="8" fill="#28596a"/><text x="279" y="31" fill="#fff" font-size="10" text-anchor="middle">2</text></g><g><rect x="263" y="108" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="144" fill="#123548" font-size="16" text-anchor="middle" >Areas + terms</text><circle cx="279" cy="120" r="8" fill="#28596a"/><text x="279" y="124" fill="#fff" font-size="10" text-anchor="middle">3</text></g><g><rect x="15" y="108" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="144" fill="#123548" font-size="16" text-anchor="middle" >Class → account key</text><circle cx="31" cy="120" r="8" fill="#28596a"/><text x="31" y="124" fill="#fff" font-size="10" text-anchor="middle">4</text></g></svg>
<figcaption>1. Company code · 2. Depreciation chart · 3. Areas + terms · 4. Class → account key</figcaption>
</figure>

The company code selects the depreciation chart; areas model valuation views. An asset class supplies initial master-data controls and an account determination key; area-relevant rules and the key then help select G/L accounts. Account determination does not calculate useful life. Inspect the depreciation key and useful life separately from acquisition/depreciation G/L mappings.

| Observed issue | Trace |
| --- | --- |
| Master defaults wrong | Class → depreciation area → key and useful life on the asset. |
| Acquisition cannot derive account | Asset class key → relevant valuation/account rule → actual G/L availability. |
| Values absent from one valuation | Check area applicability, value-transfer rules and posting relevance; do not assume all areas post. |

**Interview checkpoint:** Show which checks distinguish a valuation-view problem from a missing G/L mapping. Reference: [asset chart and areas](/build/fi/p15/#FI-P15-003) and [G/L assignment](/build/fi/p15/#FI-P15-011).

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
