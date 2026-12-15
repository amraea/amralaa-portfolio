---
title: "Creating and acquiring assets"
description: "Creating the asset master and capitalizing it, with or without a vendor."
course: sap-fi-subledgers-and-closing
module: Asset accounting
moduleOrder: 5
order: 2
duration: 20 min
tcodes:
  - AS01
  - F-90
  - ABZON
  - AW01N
lang: en
cover: "/images/blog/lesson-asset-acquisition-cover.jpg"
coverAlt: "Cover image for the lesson: Creating and acquiring assets"
draft: false
---

## Asset lifecycle: direct acquisition versus construction

<figure class="learning-flow" style="margin:1.5rem 0">
<svg viewBox="0 0 495 183" role="img" aria-labelledby="asset-acquisition-en-flowtitle" width="495" height="183" style="display:block;width:min(100%, 495px);height:auto;font-family:system-ui,sans-serif" xmlns="http://www.w3.org/2000/svg"><title id="asset-acquisition-en-flowtitle">Asset lifecycle: direct acquisition versus construction: Business approval، Acquire / build، Ready for use، Depreciate → retire</title><defs><marker id="asset-acquisition-en-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth"><path d="M0 0L7 3.5L0 7z" fill="#28596a"/></marker></defs><path d="M232 45H260" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#asset-acquisition-en-arrow)"/><path d="M370 77V105" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#asset-acquisition-en-arrow)"/><path d="M260 138H235" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#asset-acquisition-en-arrow)"/><g><rect x="15" y="15" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="51" fill="#123548" font-size="16" text-anchor="middle" >Business approval</text><circle cx="31" cy="27" r="8" fill="#28596a"/><text x="31" y="31" fill="#fff" font-size="10" text-anchor="middle">1</text></g><g><rect x="263" y="15" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="51" fill="#123548" font-size="16" text-anchor="middle" >Acquire / build</text><circle cx="279" cy="27" r="8" fill="#28596a"/><text x="279" y="31" fill="#fff" font-size="10" text-anchor="middle">2</text></g><g><rect x="263" y="108" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="144" fill="#123548" font-size="16" text-anchor="middle" >Ready for use</text><circle cx="279" cy="120" r="8" fill="#28596a"/><text x="279" y="124" fill="#fff" font-size="10" text-anchor="middle">3</text></g><g><rect x="15" y="108" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="144" fill="#123548" font-size="16" text-anchor="middle" >Depreciate → retire</text><circle cx="31" cy="120" r="8" fill="#28596a"/><text x="31" y="124" fill="#fff" font-size="10" text-anchor="middle">4</text></g></svg>
<figcaption>1. Business approval · 2. Acquire / build · 3. Ready for use · 4. Depreciate → retire</figcaption>
</figure>

For a ready-to-use unit, approved acquisition records the asset without an AuC stage. For constructed equipment, eligible costs collect on an AuC, then qualifying costs settle to the completed asset per the approved rule. Retirement or transfer is a later distinct event. The capitalization date, depreciation start, and posting date can differ under the applicable policy and configuration.

| Example: no tax, simplified | Debit EGP | Credit EGP |
| --- | ---: | ---: |
| Eligible build cost | AuC 24,000 | Approved offset 24,000 |
| Settle full cost when ready | Completed asset 24,000 | AuC 24,000 |
| First applicable period, illustration | Depreciation expense 400 | Accumulated depreciation 400 |

**Diagnostic:** If the AuC retains EGP 4,000, compare settlement sender, receiver, percentage and settlement log; don't assume the whole amount is eligible. **Exercise:** Name the evidence to distinguish uncompleted build cost from a failed settlement. [Reference settlement](/build/fi/p16/#FI-P16-006).

## Why it matters

An asset only starts depreciating once it is capitalized. The acquisition posting sets the capitalization date and the value.

## Key ideas

- **Asset master (AS01).** Class, description, cost center, and depreciation key and useful life per area.
- **Acquisition with vendor (F-90).** Posts the asset debit and the vendor credit in one step, for purchases without a purchase order.
- **Acquisition against an offsetting account (ABZON).** For capitalizing from a clearing account or from a purchase already posted elsewhere.
- **Purchase order route.** In many companies assets are bought with a PO and capitalized at goods receipt or invoice receipt through MM.
- **Asset Explorer (AW01N).** Shows planned and posted values for every area and year.

## In the system


![Steps and transaction codes in this lesson: Creating and acquiring assets](/images/blog/lesson-asset-acquisition-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Create asset | AS01 | Class, cost center, useful life |
| Buy from vendor | F-90 | Vendor line, asset line with transaction type 100 |
| Capitalize from clearing | ABZON | Asset, value, offsetting account |
| Check values | AW01N | Planned depreciation per area |

## Common mistakes

- Wrong capitalization date, which shifts depreciation by months.

## Practice

Create a laptop asset, acquire it with F-90 and check its planned depreciation in AW01N.
