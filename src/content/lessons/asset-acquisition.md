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
