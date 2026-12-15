---
title: "The Universal Journal (ACDOCA) in plain words"
description: "How ACDOCA integrates actual FI and CO line items, what BKPF and BSEG still do, and how to read ledger-specific postings."
date: 2026-12-12
category: S/4HANA Finance
tags:
  - ACDOCA
  - Universal Journal
  - S/4HANA
  - Reporting
lang: en
cover: "/images/blog/universal-journal-acdoca-cover.jpg"
coverAlt: "Cover image for the article: The Universal Journal (ACDOCA) in plain words"
draft: false
---

ACDOCA is the central actual line-item table of the SAP S/4HANA Universal Journal. It integrates FI and CO with relevant actual data from Asset Accounting, Margin Analysis and Material Ledger. The shared data model removes the traditional need to reconcile separate FI and CO actuals for integrated items, not every month-end reconciliation.

## What it is

One business transaction can produce several lines. Parallel accounting can produce separate records by ledger. A line may include ledger (`RLDNR`), company code (`RBUKRS`), G/L account (`RACCT`), cost center (`RCNTR`) and profit center (`PRCTR`), plus currency amounts as applicable.

![Map of the topics covered in this article: The Universal Journal (ACDOCA) in plain words](/images/blog/universal-journal-acdoca-figure.webp)

## What it replaces

- Many legacy actual line-item and totals structures were consolidated, but not all accounting tables or compatibility objects disappeared.
- `BKPF` still stores accounting-document headers and `BSEG` remains for operational entry-view items where applicable. The G/L view is ledger-specific and can show derived or split lines.
- Keep bank, open-item, intercompany, asset and migration controls where applicable. They address different risks.

Cost elements are now G/L accounts of type primary or secondary costs. That surprises many CO users at first.

## What it means in daily work

- **Review ledger and currency.** Where available, drill from totals to line items. Do not add parallel ledger representations of the same transaction.
- **Check account assignments.** If an expected cost center or profit center is missing, check derivation and whether the attribute applies to the line.
- **Ledgers live in the same table.** A posting to the leading ledger and a non-leading ledger are rows with different ledger values.

## Takeaway

Where SAP GUI and `FB03` are available, compare the entry view with the G/L view for the selected ledger. For other editions, use the available journal-entry app. Use the same ledger and currency for comparisons.

## Worked example and sources

For an illustrative EGP 1,000 maintenance supplier invoice, debit maintenance expense assigned to cost center MAINT and credit the supplier. FI shows the expense and payable; CO can report the maintenance cost on MAINT from the integrated expense line. Compare the same ledger and currency in both reports.

- [Ledgers and the Universal Journal lesson](/learn/sap-fi-foundations/ledgers-and-universal-journal/)
- [SAP FI Foundations course](/learn/sap-fi-foundations/)
- [SAP Help: Universal Journal FAQ](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/3eb1567cf97543c08087efb0936964e6/8b8e5695c4dc4749a706f9fa2f6bda92.html)
- [SAP Learning: Integrated General Ledger](https://learning.sap.com/courses/applying-business-processes-in-accounting-and-financial-close/understanding-the-general-ledger-in-the-context-of-integrated-business-processes_c9463129-6cb7-4a7b-b592-81841ed1cc97)
