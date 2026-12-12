---
title: "House banks and bank accounts"
description: "Setting up the company's own banks and accounts so payments and bank statements can post."
course: sap-fi-subledgers-and-closing
module: Bank accounting
moduleOrder: 4
order: 1
duration: 15 min
tcodes:
  - FI12_HBANK
  - FI01
  - FS00
lang: en
cover: "/images/blog/lesson-house-banks-cover.jpg"
coverAlt: "Cover image for the lesson: House banks and bank accounts"
draft: false
---

## Why it matters

Every payment and every bank statement needs to know which bank and which G/L account to use. That link is the house bank.

## Key ideas

- **Bank key.** The bank's master record (name, SWIFT, branch), created in the bank directory.
- **House bank.** A five-character ID for a bank the company code uses, such as CIB01.
- **Account ID.** Each account at that house bank, linked to a G/L bank account.
- **Bank account master data.** In S/4HANA the bank account itself is managed in the Fiori app Manage Bank Accounts, and the house bank account points to it.
- **Main and clearing accounts.** Good practice is one main bank G/L account plus clearing accounts for incoming and outgoing payments, so the main account matches the bank statement exactly.

## In the system


![Steps and transaction codes in this lesson: House banks and bank accounts](/images/blog/lesson-house-banks-figure.webp)
| Step | Where | What you do |
| --- | --- | --- |
| Bank directory | FI01 | Create the bank key |
| G/L accounts | FS00 | Main bank account and clearing accounts |
| House bank and account ID | FI12_HBANK | Link bank, account and G/L |
| Bank account | Fiori: Manage Bank Accounts | Account number, IBAN, currency |

## Common mistakes

- Posting payments straight to the main bank account, so you cannot tell which payments have cleared the bank.

## Practice

Create a house bank with one account ID, link it to a main bank G/L account, and use it in F-53.
