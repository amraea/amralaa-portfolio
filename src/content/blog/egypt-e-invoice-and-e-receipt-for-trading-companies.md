---
title: "E-invoice and e-receipt in Egypt: what a trading company needs to know"
description: >-
  How Egypt's e-receipt system extends the e-invoice: which sales go where,
  real-time sending to the Tax Authority, item codes, and what it changes for
  the accounting and ERP setup of a trading company.
date: 2026-12-17
category: Commercial Accounting
tags:
  - Egypt
  - E-invoice
  - E-receipt
  - Tax
lang: en
draft: false
cover: "/images/blog/edition-03/egypt-e-invoice-and-e-receipt-for-trading-companies-cover.jpg"
coverAlt: "A receipt with a code pattern sending a signal to a confirmed check"
---

For a trading company in Egypt, every sale now has a digital twin at the Egyptian Tax Authority (ETA). Sales to other businesses go through the e-invoice system, and sales to final consumers go through the e-receipt system. This article explains how the two fit together and what they change for accounting.

## Two systems, one platform

According to the ETA's published FAQ, the e-receipt system is an extension of the e-invoice system and runs on the same platform. The split is by customer:

| Sale | System |
| --- | --- |
| To another business (B2B) | E-invoice |
| To a final consumer (B2C) | E-receipt |

The ETA brochure explains that e-receipts are sent to the Authority at the time of sale, from point-of-sale devices registered with the ETA. The legal basis is the Unified Tax Procedures Law No. 206 of 2020. Companies are brought into the system in groups by compliance decisions; KPMG reported, for example, that Decision No. 281 of 2025 set a phase starting 15 September 2025.

## Points worth knowing

- **Offline sales.** The FAQ says a receipt issued while the device is offline may be sent within 24 hours, and that the ETA may change this period. Check the current rule before relying on it.
- **No e-signature for receipts.** Unlike e-invoices, the FAQ says e-receipts do not need an electronic signature.
- **Item codes.** Items are coded with GS1 or EGS codes, so the item master in your system must carry the right code for every product you sell.

## What changes for the accounting team

1. **Item master quality.** A missing or wrong item code stops the document from being accepted. Treat item codes as finance-critical master data, not a sales detail.
2. **Customer classification.** The same product may go on an e-invoice or an e-receipt depending on the customer, so customer master data must say clearly who is a business and who is a consumer.
3. **Daily reconciliation.** Compare what the POS or ERP posted with what the ETA accepted each day, and clear rejected documents quickly before they pile up at month-end.
4. **Returns and credit notes.** Make sure returns follow the same digital route as the original sale, so the tax position and the revenue in the ledger stay in line.

## In the ERP

In SAP and other ERP systems, this usually means an integration layer that takes the billing document, maps it to the ETA format, sends it and stores the ETA's reply on the document. The finance team should own the mapping of tax codes and item codes, and the IT team should own the connection.

The rules are set by the ETA and change over time, so always check the latest decisions and guides on the ETA website before changing a process.

## Sources

- [ETA: E-receipt brochure (PDF)](https://www.eta.gov.eg/sites/default/files/2023-07/eta-eReceipt-Brochure-02.pdf)
- [ETA: E-receipt FAQs (PDF)](https://eta.gov.eg/sites/default/files/2022-09/FAQs-V13.pdf)
