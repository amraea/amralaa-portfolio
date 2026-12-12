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

In S/4HANA you cannot create a vendor in XK01 or a customer in XD01 anymore. Every customer and vendor starts as a business partner. If BP is set up badly, AP and AR stop on day one.

## Key ideas

- **One partner, many roles.** A business partner holds the name, address and bank data once. Roles add the parts each process needs, such as the FI vendor role (FLVN00) or the FI customer role (FLCU00).
- **Customer-vendor integration (CVI).** Behind the scenes SAP still creates the classic customer and vendor records and keeps them in sync with BP.
- **Grouping and number ranges.** The BP grouping decides the number range and must line up with the vendor or customer account group so numbers match.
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
- Mismatched number ranges between BP grouping and the vendor account group.

## Practice

Create one vendor and one customer in BP for your company code with their reconciliation accounts and payment terms.
