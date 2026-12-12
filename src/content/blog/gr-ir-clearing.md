---
title: "GR/IR clearing: why it never seems to be zero"
description: "What the goods receipt / invoice receipt account is for, why it stays open, and a simple routine to keep it under control."
date: 2026-12-12
category: SAP FI
tags:
  - GR/IR
  - MIRO
  - Month-end close
  - Procure to pay
lang: en
cover: "/images/blog/gr-ir-clearing-cover.jpg"
coverAlt: "Cover image for the article: GR/IR clearing: why it never seems to be zero"
draft: false
---

Ask any SAP finance team about their least favorite account and many will say GR/IR. Here is what it does and how to keep it clean.

## What the account is for

When goods are received against a purchase order, SAP debits inventory or expense and credits GR/IR. When the vendor invoice is posted in MIRO, SAP debits GR/IR and credits the vendor. If the quantity and price match, GR/IR nets to zero for that order item.

So GR/IR is a bridge between logistics and finance. An open balance means one side of the bridge is missing.

![Map of the topics covered in this article: GR/IR clearing: why it never seems to be zero](/images/blog/gr-ir-clearing-figure.webp)

## Why it stays open

- Goods received but not yet invoiced (a normal accrual at month end).
- Invoiced but not yet received.
- Price or quantity differences that nobody resolved.
- Invoices posted in FB60 instead of MIRO, so the PO side never clears.
- Old orders that will never be completed.

## A monthly routine

1. Run the GR/IR analysis by purchase order and age.
2. Send old open items to purchasing with a clear question: will this be received or invoiced?
3. Clear agreed differences with MR11.
4. Reclassify what is left for the balance sheet with the GR/IR regrouping step of your close, so goods received but not invoiced show as a liability.

## Takeaway

GR/IR is a process signal, not an accounting problem. Each open line is a question for purchasing, receiving or AP. Treat it that way and it stays small.
