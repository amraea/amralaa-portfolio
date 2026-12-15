---
title: "Why customers and vendors became Business Partners"
description: "The move from XK01 and XD01 to BP in S/4HANA, what changed for finance, and the setup that causes most early problems."
date: 2026-12-12
category: S/4HANA Finance
tags:
  - Business Partner
  - CVI
  - Master data
  - S/4HANA
lang: en
cover: "/images/blog/customers-and-vendors-became-business-partners-cover.jpg"
coverAlt: "Cover image for the article: Why customers and vendors became Business Partners"
draft: false
---

Anyone moving from ECC to S/4HANA notices it on day one: XK01 and XD01 are gone. Customers and vendors are created in transaction BP. Here is why, and what it means for finance.

## One record per real-world partner

In ECC, a company that both sells to and buys from the same supplier kept two records with two addresses and two bank details. When one changed, the other often didn't.

The Business Partner model keeps one central record for the organization or person, and adds roles for what you do with them. The FI vendor role and FI customer role carry the finance data, and the same partner can hold both.

![Map of the topics covered in this article: Why customers and vendors became Business Partners](/images/blog/customers-and-vendors-became-business-partners-figure.webp)

## What did not change

Behind BP, SAP still keeps the classic customer and vendor tables. Customer-vendor integration (CVI) keeps them in sync. That is why reports like FBL1N and FBL5N still work and why the vendor number still matters.

## Where finance teams get stuck

- **Number ranges.** The BP grouping sets the BP number range. In the BP-to-customer or BP-to-supplier direction, CVI maps it to the receiving account group. The IDs match only when Same Number is selected and that account group accepts external assignment of the BP number in its interval. Without this setting the receiving record follows its own numbering configuration. See the [Business Partner and CVI lesson](/learn/sap-fi-subledgers-and-closing/business-partner/).
- **Company code data.** A partner without the company code view cannot be posted to. The reconciliation account, payment terms and payment methods live there.
- **Ownership.** BP data is shared by purchasing, sales and finance. Without clear ownership of each field, quality drops quickly, and finance is where it shows up first, in duplicate payments and unmatched receipts.

## Takeaway

BP is not just a new transaction. It is a shared master record, so it needs shared rules: who creates, who extends to a company code, and who checks for duplicates before saving.
