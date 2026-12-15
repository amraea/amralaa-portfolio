---
title: "Business partners: customers and vendors in S/4HANA"
description: "Why customers and vendors are created through BP, what roles are, and how the FI views are filled."
course: sap-fi-subledgers-and-closing
module: Business partners
moduleOrder: 1
order: 1
duration: 20 min
tcodes:
  - BP
lang: en
cover: "/images/blog/lesson-business-partner-cover.jpg"
coverAlt: "Cover image for the lesson: Business partners: customers and vendors in S/4HANA"
draft: false
---

## Why it matters

In SAP S/4HANA, maintain customers and suppliers through Business Partner. This exercise uses transaction `BP` in SAP GUI for on-premises or Cloud Private Edition. In Public Edition, use the appropriate Fiori app and assigned business role.

## Key ideas

- **One partner, many roles.** `FLVN00` is supplier financial accounting (FI/AP), `FLVN01` is supplier purchasing (MM), `FLCU00` is customer financial accounting (FI/AR), and `FLCU01` is customer sales (SD). The FI roles carry company-code data; purchasing and sales roles carry purchasing-organization and sales-area data, respectively.
- **Customer-vendor integration (CVI).** Behind the scenes SAP still creates the classic customer and vendor records and keeps them in sync with BP.
- **Grouping and number ranges.** The BP grouping determines the BP number range. In the BP-to-customer or BP-to-supplier direction, CVI maps it to an account group. If Same Number is selected, the receiving account group must allow external assignment and accept the BP number in its range. Otherwise the customer or supplier follows its own numbering configuration, and the IDs can differ.
- **Company code data.** In the FI role you extend the partner to a company code with the reconciliation account, payment terms, payment methods and sort key.

## In the system


![Steps and transaction codes in this lesson: Business partners: customers and vendors in S/4HANA](/images/blog/lesson-business-partner-figure.webp)
| Step | Where | What you do |
| --- | --- | --- |
| Create the partner | BP | Choose organization or person, grouping |
| Add the FI role | BP > Change role | FLVN00 for vendors or FLCU00 for customers |
| Extend to company code | BP > Company Code button | Reconciliation account, payment terms |
| CVI settings | SPRO > Cross-Application Components > Master Data Synchronization | Number range and grouping mapping |

## Common mistakes

- Creating the partner without the company code view, then failing to post an invoice with "vendor not defined in company code".
- Assuming different IDs mean an error. If identical IDs are required, check Same Number, the CVI mapping and the receiving account group’s external interval.

## Practice

Create one vendor and one customer in BP for your company code with their reconciliation accounts and payment terms.

## Check your work and sources

Record the BP ID and corresponding customer or supplier ID. Check the numbering rule before treating different IDs as an error. Confirm the FI role, company code, reconciliation account and payment terms.

- [SAP Learning: Managing Business Partners](https://learning.sap.com/courses/customizing-core-settings-in-financial-accounting-in-sap-s4hana/managing-business-partners)
- [SAP Learning: Business Partner Master Data in Public Edition](https://learning.sap.com/courses/implementing-sap-s-4hana-cloud-public-edition-sourcing-and-procurement/maintaining-business-partner-master-data_b4f2836d-945e-4ee9-a1b4-312f32d42c6f)
- [Practice P09: Configure Business Partner](/build/fi/p09/).
