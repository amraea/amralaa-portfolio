---
title: "ECC to S/4HANA: what changed in Finance and Controlling"
description: "A one-table summary of the main FI and CO changes from SAP ECC to SAP S/4HANA, and what each change means for your daily work and your interviews."
kind: guide
order: 3
updated: 2026-12-13
lang: en
draft: false
---

Use this as a quick map. Each row has the old way, the new way and what it means in practice. Your project may use only part of this; check your release and your scope.

## The big picture

| Area | SAP ECC | SAP S/4HANA | What it means for you |
| --- | --- | --- | --- |
| Data model | Many tables: BSEG, FAGLFLEXA, COEP, aggregate and index tables | One line item table, the Universal Journal (ACDOCA), for FI, CO, Asset Accounting and Material Ledger actuals | FI and CO always agree. No reconciliation ledger. Reports read one source |
| Totals and index tables | Stored physically (for example GLT0, BSIS, BSAS) | Calculated on the fly; old names remain as compatibility views | Custom reports that wrote to these tables must change |
| Cost elements | Separate master data (KA01, KA06) | G/L accounts with a cost element category, maintained in FS00 | One master record. Create secondary accounts as G/L accounts |
| Customers and vendors | Separate masters (XD01, XK01) | Business Partner (BP) is mandatory through Customer Vendor Integration | Learn BP roles. Old transactions redirect to BP |
| Profit Center Accounting | Separate ledger (8A) in many systems | Profit center is a field on every Universal Journal line | Profit center reports come from ACDOCA. Document splitting gives balanced profit centers |
| Asset Accounting | Classic Asset Accounting, periodic posting of some areas | New Asset Accounting: all depreciation areas post in real time, parallel ledgers supported, technical clearing account for integrated acquisitions | Different setup for parallel valuation. Asset postings appear in ACDOCA |
| Material Ledger | Optional | Active for inventory valuation; actual costing still optional | Inventory values in more than one currency are standard |
| Profitability analysis | Costing-based CO-PA common | Margin Analysis (account-based) recommended, with characteristics on ACDOCA | Profitability reconciles with the G/L |
| Credit management | FI-AR credit management | SAP Credit Management (FIN-FSCM-CR) | New credit setup and Business Partner credit data |
| Bank accounts | House banks and accounts in customizing | Bank Account Management keeps bank accounts as master data | Bank accounts can be maintained by the business, with approval workflow |
| User interface | SAP GUI | SAP Fiori apps alongside many GUI transactions | Learn the Fiori apps for your role. Many reports are now analytical apps |
| Reporting | Report Painter, Report Writer, ABAP reports | Embedded analytics on CDS views, Fiori analytical apps | Real-time reports without extracts |
| Ledgers | Leading ledger and optional non-leading ledgers in new G/L | Ledgers and extension ledgers in the Universal Journal | Adjustments for one valuation can sit in an extension ledger |

## Things people forget in interviews

- In S/4HANA you still have BKPF for the document header. ACDOCA holds the line items for actuals. BSEG still exists for the entry view of open item management.
- Classic transactions often still work. Saying "everything is Fiori now" is not accurate.
- The move from ECC is a project with options: new implementation, system conversion or selective data transition. The finance team's work in a conversion includes reconciling balances before and after.
- Customer Vendor Integration and the new Asset Accounting are common blockers in a conversion. Start them early.

## Related on this site

- The lesson on the [Universal Journal and ledgers](/learn/sap-fi-foundations/ledgers-and-universal-journal/)
- The lesson on [Business Partner](/learn/sap-fi-subledgers-and-closing/business-partner/)
- The [SAP CO Controlling course](/learn/sap-co-controlling/) for Margin Analysis and product costing in S/4HANA
