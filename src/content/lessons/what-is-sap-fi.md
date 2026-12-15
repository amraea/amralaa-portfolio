---
title: What SAP FI is and where it fits
description: The job of Financial Accounting inside SAP S/4HANA, the modules it talks to, and the words you will hear from day one.
course: sap-fi-foundations
module: Getting started
moduleOrder: 1
order: 1
duration: 10 min
tcodes: []
lang: en
cover: "/images/blog/lesson-what-is-sap-fi-cover.jpg"
coverAlt: "Cover image for the lesson: What SAP FI is and where it fits"
draft: false
---

## Why it matters

SAP FI (Financial Accounting) is where a company's legal books live. Every invoice, payment, goods receipt and depreciation run ends up as a journal entry in FI. If you understand FI, you understand where the numbers on the balance sheet and the income statement come from.

## Key ideas

![Key ideas in this lesson: What SAP FI is and where it fits](/images/blog/lesson-what-is-sap-fi-figure.webp)

- **FI is external reporting.** It produces the books a company shows to auditors, tax authorities and shareholders: the general ledger, the trial balance and the financial statements.
- **CO is internal reporting.** Controlling looks at costs and profit by cost center, profit center or product. In S/4HANA, FI and CO write to the same table, so they always agree.
- **FI has sub-ledgers.** Accounts payable (vendors), accounts receivable (customers), asset accounting and bank accounting keep the detail. The general ledger keeps the totals through reconciliation accounts.
- **Other modules post into FI.** Purchasing (MM), sales (SD) and payroll create accounting documents automatically. You will often fix an FI problem by looking at the setup of another module.

## The three kinds of data

| Kind | What it is | Example |
| --- | --- | --- |
| Customizing | Settings made once by a consultant | Company code, fiscal year variant |
| Master data | Records used again and again | G/L account, vendor, asset |
| Transaction data | Day-to-day postings | A vendor invoice, a payment |

Most beginner confusion disappears once you ask, for any screen, "which of the three am I touching?"

## Common mistakes

- Learning transaction codes before the accounting behind them.
- Thinking FI works alone. Many FI errors start in MM or SD settings.

## Practice

Write down three business events from any company you know (a purchase, a sale, a salary payment). For each one, write the journal entry on paper and name the SAP module that would create it.

## Day 1 workshop: follow a transaction through the business

**Objectives:** Explain why one business event can affect several teams, distinguish operational and accounting documents, and independently check whether a proposed journal balances.

<figure class="fi-teaching-diagram" data-diagram="posting-events"><a href="/images/fi-diagrams/posting-events-en.svg" aria-label="Open full-size diagram"><img src="/images/fi-diagrams/posting-events-en.svg" width="520" height="389" alt="In typical inventory scenarios, purchase and sales orders do not themselves create FI entries. A valuated receipt or goods issue can post inventory and offset accounts; the invoice or billing moves to the supplier or customer. Closing depends on reconciliation and approved adjustments." loading="lazy" decoding="async"></a><figcaption>In typical inventory scenarios, purchase and sales orders do not themselves create FI entries. A valuated receipt or goods issue can post inventory and offset accounts; the invoice or billing moves to the supplier or customer. Closing depends on reconciliation and approved adjustments.</figcaption></figure>


An ERP links process documents and shared master data. Finance still validates company code, dates, account assignments and amounts; integration does not make an incorrect supplier, account or date correct. ECC and S/4HANA are different software generations. SAP GUI and SAP Fiori are ways of working with the system; available apps and transactions depend on edition, release and authorization.

| Business lane | Events in simplified order | Accounting checkpoint |
| --- | --- | --- |
| Procure to pay (P2P) | Purchase order → goods receipt → supplier invoice → payment | A purchase order normally creates no FI journal. In a valued stock example goods receipt debits inventory and credits GR/IR; the matching invoice clears the GR/IR side and creates a supplier payable. |
| Order to cash (O2C) | Sales order → delivery and goods issue → billing → receipt | Goods issue and billing may generate different entries. Billing creates a receivable in the simplified example; receipt settles it only when the relevant open items are matched. |
| Record to report (R2R) | Record → reconcile → adjust → report | Compare trial balance and source evidence. Accruals and depreciation are distinct from bank settlement. |

In the fictional NIS1 case, rent of EGP 100,000 incurs a liability before payment. Debit rent expense 100,000 and credit the supplier 100,000, ignoring tax and currency differences. The approved Administration cost center identifies who consumed the expense; it is not a second FI expense. In S/4HANA the Universal Journal integrates relevant actual line items; it does not eliminate bank or subledger controls. Use the supplier account and configured reconciliation mechanism, not a manual duplicate line to the reconciliation account.

**End user:** Compare process evidence and explain the expected entry before posting. **Consultant:** Check legal company, ledger/currency, account and cost center validity and period controls; do not alter shared configuration. **Training prerequisites:** Approved environment, login, permissions, and known edition/release. For day 1 use the display/readiness checks only; no transaction code or posting is mandatory.

**Expected evidence:** A balanced mock entry, process-event label and source document; list two dimensions used by the expense. **If skipped:** Reasoning about which event should generate which journal becomes unreliable, but no system configuration changes.

**Check yourself:** An approved purchase order is not enough to book an invoice. Why? Because it establishes a purchasing commitment, not the supplier liability in this scenario. Does recording the cost center double the expense? No: it classifies the same cost for management reporting.

**Recap:** Process events explain why an entry exists; FI dimensions explain where it is reported.

- [P00: readiness](/build/fi/p00/)
- [SAP Learning: Integrated General Ledger](https://learning.sap.com/courses/applying-business-processes-in-accounting-and-financial-close/understanding-the-general-ledger-in-the-context-of-integrated-business-processes_c9463129-6cb7-4a7b-b592-81841ed1cc97)
