---
title: "Bank statements and reconciliation"
description: "Posting bank statements manually or electronically and clearing the payments they confirm."
course: sap-fi-subledgers-and-closing
module: Bank accounting
moduleOrder: 4
order: 2
duration: 20 min
tcodes:
  - FF67
  - FF_5
  - FEBAN
lang: en
cover: "/images/blog/lesson-bank-statements-cover.jpg"
coverAlt: "Cover image for the lesson: Bank statements and reconciliation"
draft: false
---

## Why it matters

Bank reconciliation proves that cash in SAP matches cash in the bank. Auditors check it every month.

## Key ideas

- **Manual bank statement (FF67).** Enter each line from the paper or PDF statement with a transaction code that decides the posting rule.
- **Electronic bank statement (FF_5).** Imports MT940, CAMT.053 or similar files and posts them automatically.
- **Posting rules.** Translate a bank transaction (for example a vendor transfer) into postings: clear the outgoing payment clearing account and debit or credit the main bank account.
- **Postprocessing (FEBAN).** Lines SAP could not match are worked here by hand.

## In the system


![Steps and transaction codes in this lesson: Bank statements and reconciliation](/images/blog/lesson-bank-statements-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Enter manually | FF67 | Statement header and lines |
| Import a file | FF_5 | Format, file, posting parameters |
| Fix unmatched lines | FEBAN | Assign customer, vendor or account |

## Common mistakes

- Leaving items in FEBAN at month end, so the bank clearing accounts never reach zero.

## Practice

Enter a manual bank statement that confirms the vendor payment from the payment run and check the clearing account is cleared.
