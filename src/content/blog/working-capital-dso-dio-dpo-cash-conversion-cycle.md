---
title: "Working capital in practice: DSO, DIO, DPO and the cash conversion cycle"
description: >-
  How to calculate DSO, DIO, DPO and the cash conversion cycle, what each one
  tells management, and how SAP measures days sales outstanding.
date: 2026-12-17
category: Financial Analysis
tags:
  - Working capital
  - DSO
  - Cash conversion cycle
  - Financial analysis
lang: en
draft: false
cover: "/images/blog/edition-03/working-capital-dso-dio-dpo-cash-conversion-cycle-cover.jpg"
coverAlt: "Three linked arcs forming the cash conversion cycle"
---

Profit tells you whether the business makes money. Working capital tells you when the cash actually arrives. Four measures explain most of it.

## The four measures

| Measure | Formula (simple version) | Question it answers |
| --- | --- | --- |
| DSO, days sales outstanding | Trade receivables ÷ revenue × days in period | How long do customers take to pay? |
| DIO, days inventory outstanding | Inventory ÷ cost of goods sold × days in period | How long does stock sit before it is sold? |
| DPO, days payables outstanding | Trade payables ÷ cost of goods sold × days in period | How long do we take to pay suppliers? |
| Cash conversion cycle | DSO + DIO − DPO | How many days is cash tied up in operations? |

## A worked example

A company has quarterly revenue of 9 million, cost of goods sold of 6 million, receivables of 4 million, inventory of 3 million and payables of 2 million. Using 90 days:

- DSO = 4 ÷ 9 × 90 = **40 days**
- DIO = 3 ÷ 6 × 90 = **45 days**
- DPO = 2 ÷ 6 × 90 = **30 days**
- Cash conversion cycle = 40 + 45 − 30 = **55 days**

The company finances 55 days of operations before cash comes back. Cutting DSO by 10 days frees about 1 million of cash (10 days × 9 million ÷ 90).

## How to use them

1. **Track the trend, not one number.** A DSO that rises three months in a row is a warning even if it is still within terms.
2. **Split by segment.** One large customer or one slow product line often explains most of the change.
3. **Do not chase DPO blindly.** Paying suppliers later improves the cycle on paper but can cost discounts or supplier trust.
4. **Link to actions.** DSO belongs to credit and collections, DIO to planning and purchasing, DPO to payment terms. Each needs an owner.

## How SAP measures DSO

SAP's documentation describes two ways to calculate DSO:

- **Direct method:** based on the original documents, it measures the days from the posting date to the clearing date of each invoice. It shows how customers actually paid.
- **Indirect method:** based on the aggregated receivables balance and revenue, either per month or for the whole period. This is close to the formula in the table above.

When you compare a figure from SAP with one from a spreadsheet, first check which method each uses.

## Sources

- [SAP Help: Days sales outstanding](https://help.sap.com/saphelp_ssb_sfin_300/helpdata/en/46/2f85531bd34e3fe10000000a441470/content.htm)
