---
title: "Creating G/L accounts"
description: "Walking through FS00: the chart-of-accounts data, the company code data, and the settings that matter most."
course: sap-fi-foundations
module: G/L master data
moduleOrder: 4
order: 2
duration: 25 min
tcodes:
  - FS00
  - FSS0
  - FSP0
lang: en
cover: "/images/blog/lesson-creating-gl-accounts-cover.jpg"
coverAlt: "Cover image for the lesson: Creating G/L accounts"
draft: false
---

## Why it matters

G/L accounts are the backbone of every report. A wrong setting on an account shows up later as a posting error or a reconciliation problem.

## Key ideas

- **Type/description tab (chart level).** Account group, G/L account type (balance sheet, nonoperating expense or income, primary costs or revenue, secondary costs, cash account), and the texts.
- **Primary costs or revenue.** In S/4HANA cost elements are G/L accounts. Choosing this type makes the account a CO cost element, so postings need a cost object such as a cost center.
- **Control data tab (company code level).** Account currency, only balances in local currency, open item management, line item display, sort key, tax category.
- **Create/bank/interest tab.** Field status group, and for bank accounts the house bank and account ID.
- **Reconciliation account for account type.** Set on AR and AP control accounts so they can only be posted through customers or vendors.

## In the system


![Steps and transaction codes in this lesson: Creating G/L accounts](/images/blog/lesson-creating-gl-accounts-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Create centrally | FS00 | Chart and company code data in one screen |
| Company code data only | FSS0 | Extend an existing account to a new company code |
| Chart data only | FSP0 | Maintain the shared part |

## Common mistakes

- Leaving "only balances in local currency" off on accounts that should never be revalued, or on for accounts that need foreign currency valuation.
- Forgetting open item management on clearing accounts such as GR/IR or bank clearing.

## Practice

Create one balance sheet account, one expense account (primary costs) and one bank account, then compare their tabs.

## Day 04 workshop: design one account before extending it

**Objective:** distinguish chart data shared by company codes from company-code controls, then predict how a single posting will appear in the ledger and subledger. Finish the [calendar and posting-period workshop](/learn/sap-fi-foundations/fiscal-year-and-posting-periods/) first.

<figure class="fi-teaching-diagram" data-diagram="gl-two-segments"><a href="/images/fi-diagrams/gl-two-segments-en.svg" aria-label="Open full-size diagram"><img src="/images/fi-diagrams/gl-two-segments-en.svg" width="520" height="318" alt="One chart-level account number, type and description can be shared, but each company code still needs its own extension and controls before posting." loading="lazy" decoding="async"></a><figcaption>One chart-level account number, type and description can be shared, but each company code still needs its own extension and controls before posting.</figcaption></figure>


Nile Industrial Solutions is a fictional manufacturer. In its proposed operating chart NICA, define the purpose of rent expense and of the supplier reconciliation account. In company code NIS1, confirm whether the accounting design requires a cost center for the expense and whether the supplier reconciliation indicator is set on the control account. An account group governs the master-data record; a posting field status group is a separate control for journal entry. A chart segment can exist before the account is usable in NIS1.

| NIS illustration, no tax or discount | Debit | Credit |
| --- | ---: | ---: |
| Book rent: rent expense / supplier | 10,000 EGP | 10,000 EGP |
| Pay later: supplier / bank or bank clearing | 10,000 EGP | 10,000 EGP |

The invoice is posted to the supplier, not entered as a manual journal to the control account. The supplier line updates its reconciliation account. This example omits separate statement clearing and assumes the selected cost assignment is valid. It is not an SAP system result.

**Consultant check:** choose the approved account group, G/L type and company-code controls. FS00 is the classic GUI example in the linked reference practice, not a Public Edition instruction. The screen and authorization may differ; see [SAP Learning: Maintaining General Ledger Accounts](https://learning.sap.com/courses/customizing-core-settings-in-financial-accounting-in-sap-s4hana/maintaining-general-ledger-g-l-accounts). For the end-user test, use an approved training invoice or simulation and capture the company-code display, intended line items and expected cost assignment. No write is required for this design exercise. See [chart](/build/fi/p04/), [CO dependencies](/build/fi/p05/) and [pilot accounts](/build/fi/p06/). Those labs refer to ST00 on the 2023 reference run, not the NIS1 example.

**If a check fails:** confirm your operating chart and company-code extension before creating another account. If an expense rejects the account assignment, review the posting fields and the date validity of the cost center; do not disable the control to get a green result. If the account is already approved and exists, verify and reuse it. Skipping the extension can leave the account unusable in NIS1 even though someone can display the chart segment.

### Self-check

1. **The account is visible at chart level but unavailable when posting in NIS1. What comes first?** Display the operating-chart assignment and company-code segment. A new account number does not fix a missing extension.
2. **Should the invoice be entered directly against the AP control G/L?** No. Enter the supplier line through AP so the subledger and control account remain linked.
3. **An expense account asks for a cost center. Is the account group always the cause?** No. Also check the journal field controls, CO relevance and valid account assignment. Master-data field rules and posting-entry rules solve different problems.

**Recap:** design the shared account, confirm the company-code controls, then validate the result with a scenario—not with an account number alone.
