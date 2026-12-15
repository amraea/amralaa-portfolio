---
title: "Assessment, distribution and periodic allocations"
description: "Move overhead from service cost centers to the cost centers that use them, using allocation cycles."
course: sap-co-controlling
module: Overhead management
moduleOrder: 2
order: 3
duration: 25 min
tcodes:
  - KSU1
  - KSU5
  - KSV1
  - KSV5
lang: en
draft: false
---

## Why it matters

Rent, IT and HR costs are first collected where they are managed, but each department should see its share. Allocation cycles move those costs at period end with clear, repeatable rules.

## Key ideas

- **Cycle and segments.** A cycle holds one or more segments. Each segment has senders, receivers, a sender rule (posted amounts, fixed amounts) and a receiver rule (fixed percentages, fixed portions, statistical key figures, posted quantities).
- **Distribution.** Keeps the original primary cost element, so receivers see "rent" as rent. It can only move primary costs.
- **Assessment.** Uses a secondary assessment cost element (category 42), so detail is summarized. It can move primary and secondary costs.
- **Iterative and test runs.** Always run in test mode first and read the sender and receiver list before the update run.
- **In S/4HANA.** Fiori apps such as Manage Allocations run the same logic and can also allocate to profitability segments.

## In the system

| Step | Where | What you do |
| --- | --- | --- |
| Create an assessment cycle | KSU1 | Segment with senders, receivers, rules |
| Run the assessment | KSU5 | Test run, then update run for the period |
| Create a distribution cycle | KSV1 | Same structure, keeps primary cost elements |
| Run the distribution | KSV5 | Test run, then update run |

## Common mistakes

- Running allocations before all postings of the period are in, so senders are not empty afterwards.
- Choosing assessment when managers need to see the original cost type on receivers.

## Practice

Create a distribution cycle that spreads an IT cost center to three departments by headcount, run it in test mode, then post it.

## Diagnose a receiver that shows more than expected

A utilities cost center starts with EGP 12,000, and the approved driver is metered usage: Warehouse 75%, Workshop 25%. The allocation is EGP 9,000 and EGP 3,000. Distribution keeps the original utility cost element; an assessment uses its designated assessment element. Neither changes the company’s total external electricity expense in this simplified case.

<figure class="fi-teaching-diagram" data-diagram="co-receivers"><a href="/images/fi-diagrams/co-receivers-en.svg" aria-label="Open full-size diagram"><img src="/images/fi-diagrams/co-receivers-en.svg" width="520" height="280" alt="12,000 utility cost allocated 75% to warehouse (9,000) and 25% to workshop (3,000); no change to total external expense." loading="lazy" decoding="async"></a><figcaption>12,000 utility cost allocated 75% to warehouse (9,000) and 25% to workshop (3,000); no change to total external expense.</figcaption></figure>


<figure><figcaption>Follow an allocation error back to evidence</figcaption><ol><li>Check the source cost center’s actual balance and period.</li><li>Check the driver totals and eligible receiver set.</li><li>Run a test for the approved cycle; compare sender credit and two receiver debits.</li><li>If the result was already posted, inspect the run log and reference before requesting a rerun or reversal.</li></ol></figure>

Try replacing the weights with 60/40. You should see 7,200 and 4,800, still totaling 12,000. If the balance doubles, investigate duplicate processing rather than changing the driver.
