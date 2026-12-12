---
title: "New Asset Accounting in S/4HANA: what changed"
description: "The main differences from classic asset accounting that trip up teams moving from ECC."
date: 2026-12-12
category: SAP FI
tags:
  - Asset accounting
  - S/4HANA
  - Depreciation areas
lang: en
cover: "/images/blog/new-asset-accounting-cover.jpg"
coverAlt: "Cover image for the article: New Asset Accounting in S/4HANA: what changed"
draft: false
---

Asset accounting in S/4HANA is called new asset accounting, and it is mandatory. Here are the changes finance teams notice first.

## Real-time posting for every area

In classic asset accounting, only the book area posted in real time and other areas were posted periodically. Now every depreciation area that represents a ledger posts in real time to the right ledger.

![Map of the topics covered in this article: New Asset Accounting in S/4HANA: what changed](/images/blog/new-asset-accounting-figure.webp)

## Areas linked to accounting principles

Each depreciation area is assigned to an accounting principle and ledger group. That is how an IFRS area and a local GAAP area reach the leading and non-leading ledgers.

## No more reconciliation with the G/L

Asset values are part of the Universal Journal, so the old reconciliation between the asset subledger and the G/L disappears.

## Changes in transactions

- Many classic transactions have new versions ending in L (for example postings by ledger group).
- Year-end steps stay familiar: AJRW to open the new year and AJAB to close the old one.
- Asset Explorer (AW01N) remains the best place to understand values.

## Migration point

A brownfield conversion requires new asset accounting to be prepared before the move, including checks on depreciation area settings. Leave time for it in the plan.

## Takeaway

If you know classic asset accounting, the concepts are the same. What changed is that every area now posts and lives in the same journal as everything else.
