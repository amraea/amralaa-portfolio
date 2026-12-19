---
title: "Cost elements became G/L accounts in S/4HANA: simplification or loss of control?"
description: "In S/4HANA Finance, cost elements are integrated into G/L accounts with a type for primary or secondary costs. Who should own them now: FI or CO?"
date: 2026-10-07
category: SAP CO
tags:
  - "SAP debates 2026"
  - "Cost elements"
  - "Universal Journal"
  - "FI-CO integration"
lang: en
draft: false
cover: "/images/blog/edition-03/cost-elements-became-gl-accounts-cover.jpg"
coverAlt: "A gear beside plan and actual cost bars"
---

In ECC, FI owned G/L accounts and CO owned cost elements. S/4HANA merged them, and with them two teams' responsibilities.

## What happened

The February 2026 SAP PRESS article explains that in S/4HANA Finance, cost elements "became integrated in G/L accounts," so a G/L account is created with a type. There are two types for cost elements: primary costs or revenues, and secondary costs.

## The case for

One master record means no more missing cost elements, no reconciliation ledger between FI and CO, and one place to maintain the account. Errors from out-of-sync master data disappear.

## The case against

Controllers lost some independence. Secondary cost elements now appear as G/L accounts, which can surprise accountants, and changing an account's CO behaviour now touches a central FI object with its own approval process.

## What it means for finance teams

Agree who maintains which attributes of a G/L account: FI for financial statement settings, CO for cost element type and category. Put this in your master data process so requests do not bounce between teams. In training, show users where secondary costs appear in the Universal Journal.

## A question to discuss

In your company, who approves a new G/L account that is also a cost element?

## Sources

- [SAP PRESS blog, 9 Feb 2026: Account-based CO-PA in SAP S/4HANA, how margin analysis works in the Universal Journal](https://blog.sap-press.com/account-based-co-pa-in-sap-s4hana-how-margin-analysis-works-in-the-universal-journal)
