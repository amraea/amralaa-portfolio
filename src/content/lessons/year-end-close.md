---
title: "Year-end close and financial statements"
description: "Carrying balances forward, defining the financial statement version, and the order of year-end steps."
course: sap-fi-subledgers-and-closing
module: Closing
moduleOrder: 7
order: 2
duration: 20 min
tcodes:
  - FAGLGVTR
  - OB58
  - F.07
lang: en
cover: "/images/blog/lesson-year-end-close-cover.jpg"
coverAlt: "Cover image for the lesson: Year-end close and financial statements"
draft: false
---

## Capstone: hand over an evidence trail

<figure class="learning-flow" style="margin:1.5rem 0">
<svg viewBox="0 0 495 183" role="img" aria-labelledby="year-end-close-en-flowtitle" width="495" height="183" style="display:block;width:min(100%, 495px);height:auto;font-family:system-ui,sans-serif" xmlns="http://www.w3.org/2000/svg"><title id="year-end-close-en-flowtitle">Capstone: hand over an evidence trail: Baseline scope، Trace event، Reconcile evidence، Approve or reopen</title><defs><marker id="year-end-close-en-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth"><path d="M0 0L7 3.5L0 7z" fill="#28596a"/></marker></defs><path d="M232 45H260" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#year-end-close-en-arrow)"/><path d="M370 77V105" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#year-end-close-en-arrow)"/><path d="M260 138H235" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#year-end-close-en-arrow)"/><g><rect x="15" y="15" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="51" fill="#123548" font-size="16" text-anchor="middle" >Baseline scope</text><circle cx="31" cy="27" r="8" fill="#28596a"/><text x="31" y="31" fill="#fff" font-size="10" text-anchor="middle">1</text></g><g><rect x="263" y="15" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="51" fill="#123548" font-size="16" text-anchor="middle" >Trace event</text><circle cx="279" cy="27" r="8" fill="#28596a"/><text x="279" y="31" fill="#fff" font-size="10" text-anchor="middle">2</text></g><g><rect x="263" y="108" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="144" fill="#123548" font-size="16" text-anchor="middle" >Reconcile evidence</text><circle cx="279" cy="120" r="8" fill="#28596a"/><text x="279" y="124" fill="#fff" font-size="10" text-anchor="middle">3</text></g><g><rect x="15" y="108" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="144" fill="#123548" font-size="16" text-anchor="middle" >Approve or reopen</text><circle cx="31" cy="120" r="8" fill="#28596a"/><text x="31" y="124" fill="#fff" font-size="10" text-anchor="middle">4</text></g></svg>
<figcaption>1. Baseline scope · 2. Trace event · 3. Reconcile evidence · 4. Approve or reopen</figcaption>
</figure>

Use the fictional NIS example to tell the story from approval to report; the ST00 practice outputs are a separate reference. For a successful handover, label facts, assumptions, simulations, and observed execution independently. Decline sign-off if the same-period ledger results cannot be independently reproduced.

| Checkpoint | Evidence a reviewer should request |
| --- | --- |
| Procurement value | PO and receipt/invoice history plus GR/IR balance by item. |
| Revenue completeness | SD document flow, billing transfer status and revenue/customer document; distinguish direct FI invoices. |
| Asset balance | Opening APC and accumulated depreciation, current movements, posted depreciation and closing net book value. |
| Handover | Same-ledger/currency trial balance plus variance owner and due date; no fabricated document numbers. |

**Challenge:** You find a posted supplier invoice twice after period cutoff, with only one matching delivery. Describe the evidence you retain, how you flag the duplicate to the instructor, and the authorized correction and recheck. Do not delete or independently reverse a posted training document. **Interview checkpoint:** distinguish preventative controls such as valid periods from detective controls such as GR/IR reconciliation. [Final baseline reconciliation](/build/fi/p20/#FI-P20-010).

## Why it matters

Year end turns twelve months of postings into a balance sheet and an income statement, and prepares the new year to start with the right opening balances.

## Key ideas

- **Balance carryforward (FAGLGVTR).** Moves balance sheet account balances to the new year and settles P&L accounts into the retained earnings account you set in OB53. Run it once and again after any late postings.
- **AP/AR carryforward (F.07).** Carries customer and vendor balances forward.
- **Special periods.** Audit adjustments go to periods 13 to 16 so December stays clean.
- **Financial statement version (OB58).** Defines the layout of the balance sheet and income statement: nodes, account ranges and the sign rules for accounts that switch sides.

## In the system


![Steps and transaction codes in this lesson: Year-end close and financial statements](/images/blog/lesson-year-end-close-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Carry forward G/L | FAGLGVTR | Ledger, company code, new year |
| Carry forward customers and vendors | F.07 | Company code, new year |
| Build the statement layout | OB58 | Nodes and account ranges |
| Asset year | AJRW / AJAB | As in the asset lesson |

## Common mistakes

- Forgetting accounts in OB58, so the balance sheet does not balance. Check the "not assigned" node every year.

## Practice

Build a simple financial statement version for your chart of accounts, run the carryforward in test mode and compare the retained earnings figure with your P&L.
