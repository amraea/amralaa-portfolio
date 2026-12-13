---
title: "Activity types, statistical key figures and planning"
description: "Measure what a cost center produces, plan its costs and quantities, and calculate the price used for internal charging."
course: sap-co-controlling
module: Overhead management
moduleOrder: 2
order: 2
duration: 25 min
tcodes:
  - KL01
  - KK01
  - KP06
  - KP26
  - KSPI
lang: en
draft: false
---

## Why it matters

Some cost centers deliver a measurable service: machine hours, labor hours, IT tickets. Charging receivers by what they consume is fairer than a fixed percentage, and it is how production orders get their labor and machine costs.

## Key ideas

- **Activity type.** The unit of output of a cost center, such as machine hours. It has a secondary cost element used when the activity is charged.
- **Statistical key figure (SKF).** A quantity used as a basis for allocations, such as headcount or square meters. It carries no cost.
- **Cost planning.** Planned costs per cost center and cost element (KP06), plus planned activity quantity (KP26).
- **Plan price.** KSPI divides planned costs by planned activity to get a price per hour, or you enter a price manually. Actual prices can be calculated at period end.
- **Activity allocation.** When a receiver uses the activity, it is debited and the sending cost center is credited with the secondary cost element.

## In the system

| Step | Where | What you do |
| --- | --- | --- |
| Create an activity type | KL01 | Unit, allocation cost element, price indicator |
| Create a statistical key figure | KK01 | Unit, fixed value or totals value |
| Plan costs and quantities | KP06 and KP26, or the planning apps | Version 0, the year, values per period |
| Calculate the plan price | KSPI | Price per unit from the plan |
| Post an allocation | KB21N | Sender, activity, receiver and quantity |

## Common mistakes

- Planning activity quantity without planning costs, which gives a zero price.
- Using statistical key figures that nobody updates, so allocations follow old numbers.

## Practice

Plan costs and machine hours for a production cost center, run KSPI, then allocate 10 hours to another cost center and check both sides.
