---
title: "Open item management on G/L accounts: when and why"
description: "Which G/L accounts should have open item management, and why switching it on later is painful."
date: 2026-12-12
category: SAP FI
tags:
  - Open items
  - G/L accounts
  - Clearing
lang: en
cover: "/images/blog/open-item-management-on-gl-accounts-cover.jpg"
coverAlt: "Cover image for the article: Open item management on G/L accounts: when and why"
draft: false
---

Open item management is a single checkbox in FS00. It looks small but it changes how an account is reviewed at every month end.

## What it does

On an open item account, each line stays open until it is matched (cleared) against other lines that net to zero. Reports can show only what is still open.

![Map of the topics covered in this article: Open item management on G/L accounts: when and why](/images/blog/open-item-management-on-gl-accounts-figure.webp)

## Accounts that should have it

- Bank clearing accounts for incoming and outgoing payments.
- GR/IR.
- Salary and wages payable.
- Suspense and migration clearing accounts.
- Any account where every debit should be matched by a credit.

## Accounts that should not

- Reconciliation accounts for customers, vendors and assets (the subledger does this job).
- Revenue and expense accounts.
- Tax accounts in most cases.

## Why decide early

Changing the setting on an account that already has postings needs a special program and careful testing. It is far easier to set it right when the account is created.

## Takeaway

Ask one question for every balance sheet account: should this ever have lines that stay unmatched? If the answer is no, switch on open item management.
