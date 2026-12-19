---
title: "SAP's April 2026 API policy and third-party AI agents: protection or lock-in?"
description: "SAP's API policy restricts use of APIs by autonomous AI systems and for large-scale extraction, except through SAP-endorsed routes. Why consultants objected."
date: 2026-12-09
category: Digital Transformation
tags:
  - "SAP debates 2026"
  - "API policy"
  - "AI agents"
  - "Integration"
lang: en
draft: false
cover: "/images/blog/edition-03/sap-api-policy-third-party-ai-agents-cover.jpg"
coverAlt: "A clean core cube with extensions kept outside it"
---

Every finance automation project depends on getting data in and out of SAP. A policy update in April 2026 changed the rules for AI.

## What happened

SAP's updated API policy, last updated 27 April 2026, prohibits API use, except through SAP-endorsed architectures, data services or service-specific pathways, for integrating with "(semi-) autonomous or generative AI systems" that plan or execute API calls, and for scraping or large-scale data extraction. Independent consultant Marian Zeis said the changes were more restrictive than expected and could affect customers, not just partners. SAP said the update clarifies intended use and protects system stability and customer data "without changing customer data ownership."

## The case for

SAP and some consultants argue that controlled access is a security and stability measure. Uncontrolled agents firing millions of API calls can slow production systems, and automated probing is a real risk.

## The case against

Critics see a lock-in: if outside AI tools can only reach SAP data through SAP's own paid routes, customers lose freedom of choice. The list of documented APIs is also not always up to date, which makes compliance hard to judge.

## What it means for finance teams

If your finance team uses or plans a non-SAP tool that reads SAP data, such as an AP automation or analytics product, ask the vendor how it connects and whether that route is allowed under the current policy. Keep an inventory of integrations so you know what could be affected.

## A question to discuss

Should a customer need SAP's permission to let any AI tool read its own SAP data?

## Sources

- [The Register, 29 Apr 2026: New SAP API policy provokes concern](https://www.theregister.com/2026/04/29/new_sap_api_policy_provokes/)
