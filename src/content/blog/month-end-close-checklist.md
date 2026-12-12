---
title: "A month-end close checklist for SAP FI"
description: "The FI steps most teams run at month end, in order, with the transaction for each one."
date: 2026-12-12
category: Finance & Controlling
tags:
  - Month-end close
  - Checklist
  - SAP FI
lang: en
cover: "/images/blog/month-end-close-checklist-cover.jpg"
coverAlt: "Cover image for the article: A month-end close checklist for SAP FI"
draft: false
---

A good close is boring: the same steps, in the same order, with the same owners. Here is a starting checklist for SAP FI. Adapt the order to your company, but keep it written down.

## Before the last day

- Remind teams of the cut-off date for invoices and goods movements.
- Check parked documents (FBV3) and decide whether they post this month.

![Map of the topics covered in this article: A month-end close checklist for SAP FI](/images/blog/month-end-close-checklist-figure.webp)

## Close steps

| # | Step | Typical transaction | Owner |
| --- | --- | --- | --- |
| 1 | Post recurring entries | F.14 | GL |
| 2 | Post accruals with reversal dates | FB50 / FBS1 | GL |
| 3 | Review and clear GR/IR | GR/IR analysis, MR11 | AP and purchasing |
| 4 | Post depreciation | AFAB | Assets |
| 5 | Process bank statements, clear FEBAN | FF_5, FEBAN | Treasury |
| 6 | Foreign currency valuation | FAGL_FCV | GL |
| 7 | Settle internal orders and projects | KO88, CJ88 | CO |
| 8 | Review trial balance and key accounts | FAGLB03 | GL lead |
| 9 | Close periods | OB52 | GL lead |

## After the close

- Reverse accruals at the start of the new month (automatic if you used reversal dates).
- Record what went wrong and fix the cause, not only the number.

## Takeaway

The checklist is not the goal. The goal is that every step has one owner and a date, so the close does not depend on one person remembering everything.
