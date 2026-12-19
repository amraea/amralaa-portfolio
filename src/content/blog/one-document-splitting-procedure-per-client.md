---
title: "One document splitting procedure for all company codes in a client: a real constraint?"
description: "SAP Learning confirms that all company codes of a client use the same document splitting procedure. What that means for groups with different needs per country."
date: 2026-11-19
category: SAP FI
tags:
  - "SAP debates 2026"
  - "Document splitting"
  - "New GL"
  - "Configuration"
lang: en
draft: false
cover: "/images/blog/edition-03/one-document-splitting-procedure-per-client-cover.jpg"
coverAlt: "Entity reports flowing into one report"
---

Document splitting is set once per client. For a group with very different subsidiaries, that single design has to fit all of them.

## What happened

SAP Learning states that "all company codes of a client can only use the same document splitting procedure." Activation is set per client, though splitting can be deactivated for individual company codes.

## The case for

One procedure enforces a consistent design across the group: the same characteristics (for example profit center and segment), the same rules and comparable balance sheets. That consistency is valuable for group reporting and shared services.

## The case against

Groups with different local needs find it limiting. A country that needs splitting by a characteristic others do not use must either impose it on everyone or work without it, and late changes to the procedure are difficult.

## What it means for finance teams

Design splitting at group level early, with input from each major country. Agree the characteristics that every company code will carry, and decide which company codes, if any, will have splitting deactivated. Test complex scenarios such as down payments and tax before go-live.

## A question to discuss

Would one document splitting design fit every company in your group?

## Sources

- [SAP Learning: Analyzing document splitting (page as of Dec 2026)](https://learning.sap.com/courses/customizing-core-settings-in-financial-accounting-in-sap-s4hana/analyzing-document-splitting)
