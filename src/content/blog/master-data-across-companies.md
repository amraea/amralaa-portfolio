---
title: "Master data across ten companies is a finance problem"
description: "Why duplicate and inconsistent master data shows up first in the numbers, and what changes when requests are handled once for all companies."
date: 2026-12-12
category: SAP FI
tags:
  - Master data
  - Business Partner
  - S/4HANA
lang: en
cover: "/images/blog/master-data-across-companies-cover.jpg"
coverAlt: "Cover image for the article: Master data across ten companies is a finance problem"
draft: false
---

When a group runs several companies on one SAP system, master data is often treated as an IT queue: someone submits a form, someone creates the record. The real cost of that view shows up in finance.

## The symptoms finance sees

- Two vendor records for the same supplier, so open items and payments are split between them.
- A customer created with the wrong reconciliation account or payment terms in one company code.
- Cost centers and profit centers named differently in each company, which makes group reporting slow.
- Bank details changed in one place and not in another.

None of these is a system bug. Each one is a master data decision made without the full picture.

![Map of the topics covered in this article: Master data across ten companies is a finance problem](/images/blog/master-data-across-companies-figure.webp)

## The pattern: one request per company

A common setup is that every company submits its own request for the same object. A supplier used by five companies means five requests, five reviews and five chances for small differences.

## What changes with one consolidated request

In an initiative I took part in, master data requests were consolidated across 10 companies instead of being handled separately for each one. It covered customers, vendors, employees, G/L accounts, banks, profit centers and cost centers.

My part was in the original idea, clarifying the business requirements, designing the process, user acceptance testing and building the solution.

The main shift is simple: the record is reviewed once, with all the companies that need it in view, and then extended where needed. Duplicate checks happen before creation, not after.

## Practical controls that help

1. Check for an existing Business Partner before creating a new one.
2. Agree on naming rules for cost and profit centers across companies.
3. Make the reconciliation account and payment terms part of the review, not an afterthought.
4. Keep a clear owner for each object type.

## Takeaway

Clean master data is cheaper than clean-up. When finance owns the rules for the objects that hit the books, the month end gets shorter.
