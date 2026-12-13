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
