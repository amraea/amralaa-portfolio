---
title: "Leading, non-leading and extension ledgers"
description: "How S/4HANA handles parallel accounting for IFRS and local GAAP, and how to choose the right ledger type."
date: 2026-12-12
category: S/4HANA Finance
tags:
  - Ledgers
  - Parallel accounting
  - IFRS
  - Local GAAP
lang: en
draft: false
---

Companies often need two sets of books: one under group rules such as IFRS and one under local rules for tax or statutory reporting. S/4HANA handles this with ledgers.

## The leading ledger

Ledger 0L is the leading ledger. Every company code is assigned to it, and it normally follows the group accounting principle. Controlling reads from it.

## Non-leading ledgers

A standard non-leading ledger is a full second set of books. Postings that are the same in both principles go to both ledgers. Postings that differ go only to the ledger whose principle they belong to, by posting to a ledger group.

Typical differences are depreciation rules, provisions and some revenue timing.

## Extension ledgers

An extension ledger stores only the adjustment lines on top of a base ledger. Reports show base plus extension. It is lighter than a full ledger and suits management adjustments or simulations.

## How to choose

- Many differences across many accounts: a non-leading standard ledger.
- A few adjustments on top of the main books: an extension ledger.
- Differences only in fixed assets: depreciation areas linked to the right ledger may be enough.

## Takeaway

Every extra ledger adds month-end steps. Start from the reporting requirement, not from the feature list, and add a ledger only when the requirement needs it.
