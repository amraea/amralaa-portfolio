---
title: "What CO is and how it fits with FI"
description: "Controlling is the internal view of the same numbers. Learn the controlling area, its link to company codes, and the main CO components."
course: sap-co-controlling
module: Basics
moduleOrder: 1
order: 1
duration: 20 min
tcodes:
  - OKKP
  - OX19
  - OKEQ
lang: en
draft: false
---

## Why it matters

FI produces the legal statements: balance sheet and P&L per company code. Managers need other answers: what does each department cost, which product makes money, did the plant stay on budget. CO (Controlling) answers those questions from the same postings. In S/4HANA both views live in one table, the Universal Journal (ACDOCA), so FI and CO always agree.

## Key ideas

- **Controlling area.** The top CO unit. It groups one or more company codes for internal reporting. Company codes in one controlling area must share the operational chart of accounts and the fiscal year variant.
- **Controlling area currency.** Often the group currency, so managers see one currency across countries.
- **Components.** Overhead management (cost centers, activity types, internal orders), product cost controlling (cost estimates, production orders, Material Ledger), and profitability (profit centers and Margin Analysis).
- **Real versus statistical postings.** A real posting carries the cost and can be allocated or settled further. A statistical posting is for information only.
- **Version 0.** The plan and actual version used by most reports. Plan data in other versions supports scenarios.

## In the system

| Step | Where | What you do |
| --- | --- | --- |
| Maintain the controlling area | OKKP | Currency, chart of accounts, fiscal year variant, active components |
| Assign company codes | OX19 or inside OKKP | One or more company codes per controlling area |
| Check versions | OKEQ | Plan and actual settings per fiscal year |
| See the result | Any FI posting with a cost center | The same document shows the CO object |

## Common mistakes

- Thinking CO is a separate set of books. In S/4HANA it reads the same line items as FI.
- Putting company codes with different fiscal year variants in one controlling area. The system will not allow it.

## Practice

Open a journal entry that posts an expense to a cost center and find the cost center, profit center and controlling area on the same line.
