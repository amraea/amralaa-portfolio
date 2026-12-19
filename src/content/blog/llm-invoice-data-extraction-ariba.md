---
title: "LLM-based invoice extraction in Ariba: better than OCR, but harder to predict?"
description: "SAP's content extraction service now uses large language models to read invoices in Ariba. What to measure in a pilot of OCR vs LLM extraction."
date: 2026-12-04
category: Digital Transformation
tags:
  - "SAP debates 2026"
  - "SAP Ariba"
  - "Invoice extraction"
  - "LLM"
lang: en
draft: false
cover: "/images/blog/edition-03/llm-invoice-data-extraction-ariba-cover.jpg"
coverAlt: "An invoice beside conversation bubbles and a check mark"
---

OCR has read invoices for decades, with familiar errors. Large language models read them differently.

## What happened

SAP's Q2 2026 AI highlights describe a generally available feature that "leverages the latest large language models in the content extraction service to interpret and extract key invoice data," with "improved data quality that helps reduce manual corrections and downstream errors." No quantified estimates are given.

## The case for

LLMs handle messy layouts, different languages and unusual formats better than template-based OCR, so fewer invoices fall out to manual entry.

## The case against

Their errors are harder to predict. OCR fails visibly on a bad scan; a language model may produce a plausible but wrong value, such as a total or a tax amount that looks right.

## What it means for finance teams

In a pilot, measure more than accuracy: the share of invoices processed without correction, the type of errors, how often a wrong value passed validation, and the effect on duplicate checks. Use the same invoice set for old and new extraction to compare fairly.

## A question to discuss

Which error worries you more in AP: an obvious OCR failure or a plausible wrong number?

## Sources

- [SAP News Center, 20 Jul 2026: SAP Business AI release highlights Q2 2026](https://news.sap.com/2026/07/sap-business-ai-release-highlights-q2-2026/)
