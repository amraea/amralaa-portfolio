---
title: "SAP FICO one-page cheat sheet"
description: "The organizational structure, the transaction codes you use every week, the main tables and the month-end order, on one printable page."
kind: cheat-sheet
order: 2
updated: 2026-12-13
lang: en
draft: false
---

## Organizational structure

| Object | What it is | Assigned to |
| --- | --- | --- |
| Company | The legal group entity used for consolidation | Company codes |
| Company code | The legal entity that keeps its own books and balance sheet | Chart of accounts, fiscal year variant, posting period variant |
| Controlling area | The unit where all cost accounting happens | One or many company codes (same fiscal year variant) |
| Operating concern | The unit for profitability analysis | Controlling areas |
| Business area, segment, profit center | Reporting dimensions inside or across company codes | Profit center carries segment; document splitting balances them |
| Plant | Logistics location that values inventory | Company code |
| Credit control area | Unit for customer credit limits | Company codes |

## Transaction codes you use every week

| Area | Post | Display or report | Configure or master data |
| --- | --- | --- | --- |
| General Ledger | FB50, FBS1, F-02, FB08 (reverse) | FB03, FAGLL03H, FAGLB03, F.01 | FS00, OB52 (periods), OBA7 (document types) |
| Accounts Payable | FB60, MIRO, F-53, F110, F-48 | FBL1H, S_ALR_87012082 (balances) | BP (supplier role), OBB8 (payment terms) |
| Accounts Receivable | FB70, F-28, F-29, F150 (dunning) | FBL5H, S_ALR_87012172 | BP (customer role), OB45 (credit) |
| Bank | FF67 (manual statement), FEBAN, FF.5 | FEBA, FBL3H for clearing accounts | FI12 (house banks), NWBC Bank Account Management |
| Asset Accounting | Acquisition app or F-90, F-92, ABAVN, ABUMN, AFAB | AS03, AW01N, S_ALR_87011990 | AS01, OAOA (classes), AFAMA (depreciation keys) |
| Controlling | KB11N (reposting), KO88, KSU5 / KSV5 (cycles) | KSB1, KOB1, S_ALR_87013611 | KS01, KO01, KL01, KP26 |
| Product costing | CK11N, CK40N, CO11N | CK13N, KKBC_ORD | OKKP, OKZ3 |

Many of these now have a Fiori app with the same purpose. Ask your project which ones the business uses.

## Tables that come up most

| Table | Holds |
| --- | --- |
| BKPF | Accounting document header |
| BSEG | Accounting document line items (entry view) |
| ACDOCA | Universal Journal line items, S/4HANA actuals for FI, CO, AA and ML |
| SKA1 / SKB1 | G/L account master: chart of accounts level / company code level |
| BUT000 | Business Partner general data |
| LFA1 / KNA1 | Supplier / customer general data, still filled through BP |
| ANLA / ANLZ | Asset master, asset time-dependent data |
| CSKS | Cost center master |
| AUFK | Order master (internal orders, production orders) |
| T001 | Company codes |
| T001B | Posting period variants and open periods |

## Month-end order, the short version

1. Make sure logistics postings are in: goods receipts, goods issues, billing.
2. Post accruals and recurring entries.
3. Run depreciation (AFAB) and check the log.
4. Clear open items and post bank statements.
5. Revalue foreign currency open items and balances (FAGL_FCV).
6. Regroup GR/IR and receivables or payables (F.19 or the regrouping step in FAGL_FCV or the app your release uses).
7. Run Controlling: assessments and distributions, activity price calculation, order settlement.
8. Run product costing period-end where used: WIP, variances, settlement, actual costing.
9. Reconcile subledgers with the G/L and review the trial balance.
10. Close the period in OB52 and open the next one.

For the full checklist with the reasons behind each step, read the [month-end close lesson](/learn/sap-fi-subledgers-and-closing/month-end-close/) and the [CO month-end lesson](/learn/sap-co-controlling/co-month-end-and-reports/).
