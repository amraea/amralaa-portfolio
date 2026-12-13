---
title: "Product costing and the standard cost estimate"
description: "Calculate what a product should cost from its bill of materials and routing, and release it as the standard price."
course: sap-co-controlling
module: Product costing
moduleOrder: 4
order: 1
duration: 30 min
tcodes:
  - OKKN
  - CK11N
  - CK24
  - CK40N
lang: en
draft: false
---

## Why it matters

A manufacturer needs a standard cost for each product: to value inventory, to plan prices and to measure production efficiency. SAP builds it from the same data production uses.

## Key ideas

- **Inputs.** The bill of materials (BOM) gives the components and quantities. The routing gives the operations, work centers and times. Material prices and activity prices value them.
- **Costing variant.** Controls the valuation strategy (which price to use for materials and activities), the dates and the quantity structure. PPC1 is the standard example.
- **Overhead.** A costing sheet adds overhead, for example a percentage of material cost.
- **Cost component split.** Breaks the result into material, labor, machine and overhead, used in reporting and the COGS split.
- **Mark and release.** CK24 marks the estimate for the next period and releases it, which updates the standard price in the material master.

## In the system

| Step | Where | What you do |
| --- | --- | --- |
| Check the costing variant | OKKN | Valuation, dates, quantity structure |
| Cost one material | CK11N | Read the itemization and cost components |
| Cost many materials | CK40N | Costing run with selection, costing, analysis, marking, release |
| Mark and release | CK24 | Update the standard price |

## Common mistakes

- Releasing estimates with errors in the log, such as a missing activity price.
- Changing the BOM after release and expecting the price to change by itself.

## Practice

Create a cost estimate for a finished product, find the line that comes from the routing, then release it and check the new standard price.
