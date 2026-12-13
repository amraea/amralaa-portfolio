---
title: "SAP FICO journal entries cheat sheet"
description: "38 common journal entries in SAP FI and CO, with the debit, the credit and where each one is posted in the system. Print it and keep it on your desk."
kind: cheat-sheet
order: 1
updated: 2026-12-13
lang: en
draft: false
---

How to read this sheet: amounts and tax are simplified. Accounts are named by role, not by number, because every chart of accounts is different. "Vendor" and "Customer" mean the subledger account, which posts to its reconciliation account in the G/L. Transaction codes are the classic ones that still work in S/4HANA; most have a Fiori app as well.

## General Ledger

| # | Business event | Debit | Credit | Where in SAP |
| --- | --- | --- | --- | --- |
| 1 | Expense paid directly from the bank | Expense | Bank | FB50 |
| 2 | Month-end accrual for a service received but not invoiced | Expense | Accrued liabilities | FBS1 (accrual document with reversal date) |
| 3 | Reversal of that accrual in the next period | Accrued liabilities | Expense | F.81 |
| 4 | Rent paid in advance for 12 months | Prepaid expenses | Bank | FB50 |
| 5 | Monthly release of the prepaid rent | Rent expense | Prepaid expenses | FB50 or a recurring entry (FBD1, F.14) |
| 6 | Unrealized exchange loss on an open foreign currency payable | Exchange rate loss | Balance sheet adjustment account for the payable | FAGL_FCV (reversed next period) |
| 7 | Payroll posted from the HR system | Salary expense | Payroll payable | Interface from payroll |
| 8 | Reclassification between two expense accounts | Correct expense account | Wrong expense account | FB50 |

## Accounts Payable

| # | Business event | Debit | Credit | Where in SAP |
| --- | --- | --- | --- | --- |
| 9 | Vendor invoice without a purchase order | Expense, Input tax | Vendor | FB60 |
| 10 | Goods receipt for a purchase order (stock material) | Inventory | GR/IR clearing | MIGO |
| 11 | Invoice receipt for that purchase order, same price | GR/IR clearing, Input tax | Vendor | MIRO |
| 12 | Invoice price higher than PO price, material at standard price | GR/IR clearing, Price difference, Input tax | Vendor | MIRO |
| 13 | Vendor credit memo | Vendor | Expense or GR/IR clearing, Input tax | FB65 or MIRO |
| 14 | Down payment made to a vendor | Vendor (special G/L, down payment) | Bank | F-48 |
| 15 | Clearing the down payment against the final invoice | Vendor | Vendor (special G/L, down payment) | F-54 |
| 16 | Payment of a vendor invoice | Vendor | Bank (or outgoing bank clearing) | F110 or F-53 |
| 17 | Payment with cash discount taken (gross method) | Vendor (full amount) | Bank (net), Cash discount received | F110 or F-53 |

## Accounts Receivable

| # | Business event | Debit | Credit | Where in SAP |
| --- | --- | --- | --- | --- |
| 18 | Customer invoice posted directly in FI | Customer | Revenue, Output tax | FB70 |
| 19 | Billing document from Sales and Distribution | Customer | Revenue, Output tax | VF01 (accounts from VKOA) |
| 20 | Goods issue for a sales delivery | Cost of goods sold | Inventory | VL02N (post goods issue) |
| 21 | Incoming payment from a customer | Bank (or incoming bank clearing) | Customer | F-28 or bank statement |
| 22 | Down payment received from a customer | Bank | Customer (special G/L, down payment) | F-29 |
| 23 | Customer credit memo | Revenue, Output tax | Customer | FB75 or SD credit memo |
| 24 | Customer pays less, difference written off within tolerance | Bank, Payment difference expense | Customer | F-28 |
| 25 | Bad debt write-off | Bad debt expense (and tax adjustment where the law allows) | Customer | F-30 or FB50 with clearing |

## Bank and cash

| # | Business event | Debit | Credit | Where in SAP |
| --- | --- | --- | --- | --- |
| 26 | Bank charges on the statement | Bank charges | Bank | FF.5 or FEBAN (electronic statement) |
| 27 | Outgoing payment cleared when the statement arrives | Outgoing bank clearing | Bank | Electronic bank statement |
| 28 | Incoming payment cleared when the statement arrives | Bank | Incoming bank clearing | Electronic bank statement |
| 29 | Small expense paid from petty cash | Expense | Petty cash | FBCJ |

## Asset Accounting

| # | Business event | Debit | Credit | Where in SAP |
| --- | --- | --- | --- | --- |
| 30 | Asset bought with a vendor invoice | Asset (acquisition cost) | Vendor | F-90 or the integrated acquisition app |
| 31 | Asset bought through a purchase order, goods receipt | Asset (acquisition cost) | GR/IR clearing | MIGO |
| 32 | Monthly depreciation | Depreciation expense | Accumulated depreciation | AFAB |
| 33 | Asset sold at a gain (net effect after the retirement posting) | Customer; Accumulated depreciation | Asset (acquisition cost); Gain on sale; Output tax | F-92 |
| 34 | Asset scrapped with a remaining book value | Accumulated depreciation; Loss on scrapping | Asset (acquisition cost) | ABAVN |
| 35 | Asset under construction settled to the final asset | Final asset | Asset under construction | AIBU, AIAB with AIBU for line item settlement |

## Controlling and closing

| # | Business event | Debit | Credit | Where in SAP |
| --- | --- | --- | --- | --- |
| 36 | Internal order settled to a cost center | Cost center (settlement cost element) | Internal order | KO88 (CO only, no balance sheet effect) |
| 37 | GR/IR balances regrouped for the balance sheet | GR/IR clearing | Adjustment account (goods delivered but not invoiced, or the reverse) | F.19 (reversed next period) |
| 38 | Year-end: profit moves to retained earnings | No journal entry | No journal entry | Balance carryforward FAGLGVTR moves the P&L result into the retained earnings account |

## Three habits that save you

- Before you post, ask which subledger the line belongs to. A vendor line always goes through the vendor account, never straight to the reconciliation account.
- Check the document type and posting period first. Most "I cannot post" errors are a closed period or a wrong document type.
- After posting, open the document in display (FB03) and look at the G/L view and the entry view. In S/4HANA both come from the same Universal Journal line items.
