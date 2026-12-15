---
title: Fiscal year variant and posting periods
description: How SAP splits the year into periods, special periods for closing, and how to open and close periods so postings land in the right month.
course: sap-fi-foundations
module: Enterprise structure
moduleOrder: 2
order: 3
duration: 20 min
tcodes:
  - OB29
  - OB37
  - OBBO
  - OBBP
  - OB52
lang: en
cover: "/images/blog/lesson-fiscal-year-and-posting-periods-cover.jpg"
coverAlt: "Cover image for the lesson: Fiscal year variant and posting periods"
draft: false
---

## Why it matters

Every posting gets a fiscal year and a period from its posting date. If the period is closed, the posting fails. Period control is how finance stops late entries after the books are closed.

## Key ideas

- **Fiscal year variant.** Defines how many normal periods a year has and where it starts. K4 is a calendar year with 12 periods and 4 special periods. Companies whose year runs July to June use a variant that shifts the periods, such as V6.
- **Special periods.** Periods 13 to 16 are used for year-end adjustments and audit entries, so they don't mix with December (or June) activity.
- **Posting period variant.** A separate key that controls which periods are open. Several company codes can share one, so they open and close together.
- **Open and close by account type.** OB52 lets you open periods for all accounts (+) or separately for assets (A), customers (D), vendors (K), materials (M) and G/L accounts (S).

## In the system


![Steps and transaction codes in this lesson: Fiscal year variant and posting periods](/images/blog/lesson-fiscal-year-and-posting-periods-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Define or choose a fiscal year variant | OB29 | Use a standard one where possible |
| Assign it to the company code | OB37 | One variant per company code |
| Define a posting period variant | OBBO | Key and name |
| Assign it to the company code | OBBP | Link the two |
| Open and close periods | OB52 | Enter from and to periods for each account type |

## Common mistakes

- Opening periods for "+" only and forgetting that materials (M) need their own row for goods movements.
- Using special periods for ordinary monthly entries.

## Practice

Assign K4 to your company code, create a posting period variant, and open the current month only. Try a posting dated next month later in the course and read the error.

## Day 3 workshop: predict whether a journal can post

**Objectives:** Map a posting date to a period and separately test whether that period is permitted. Diagnose document and field controls without opening a shared period.

<figure class="fi-teaching-diagram" data-diagram="posting-period"><a href="/images/fi-diagrams/posting-period-en.svg" aria-label="Open full-size diagram"><img src="/images/fi-diagrams/posting-period-en.svg" width="520" height="368" alt="31 March maps to period 3 in a calendar fiscal year. A closed or inapplicable account-type interval stops the process; an open interval still leaves the other FI and CO checks." loading="lazy" decoding="async"></a><figcaption>31 March maps to period 3 in a calendar fiscal year. A closed or inapplicable account-type interval stops the process; an open interval still leaves the other FI and CO checks.</figcaption></figure>


| Gate | What to inspect | Typical reason to stop |
| --- | --- | --- |
| Fiscal calendar | Fiscal-year variant and posting date | A noncalendar fiscal year does not map calendar month numbers directly to periods. |
| Period control | Assigned posting-period variant, relevant account range/type and authorization | The mapped period can exist but be closed to this posting. |
| Document controls | Document type/range, posting key and G/L field status | Numbering rules, a missing required assignment, or an incompatible field can prevent posting. |
| Further controls | Ledger, currency rules, applicable tolerances and CO periods | FI period eligibility alone does not guarantee that other checks pass. |

Illustration: NIS1 has a calendar fiscal year. A March supplier invoice entered April 2, with posting date March 31, maps to March even though its entry date is in April. If March is closed for the relevant accounts, escalate; do not change the posting date or open a shared period merely to get through the exercise. When approved and supported, the illustrative EGP 2,000 rent invoice debits expense and credits supplier. A document date records the underlying document date; an entry date records input; neither replaces the posting date in the mapping. Special closing periods are additional controls, not extra calendar months.

**End user:** Confirm dates and holds with the closing owner. **Consultant:** Inspect assigned variants and settings in display mode. The lesson's classic GUI transaction examples apply only to enabled on-premises/Private Edition training environments; Public Edition uses its own activities/apps. Keep FI and CO period checks distinct and verify tolerance scopes and reversal policy with the owner.

**Evidence:** Show the mapped period, relevant opening interval and account applicability and record the prerequisite settings. **Common mistake:** editing the calendar when the problem is open-period authorization. **If skipped:** A correct mapping may still be used, but there is no evidence the posting entered the intended period.

**Check yourself:** Can March exist but reject the entry? Yes, the FYV maps it; posting-period control governs whether it is open. Will changing the invoice date alone move the posting to April? No, the posting date controls the mapping in this example.

**Recap:** Map first, then check permission, then validate document and account rules.

- [P02: fiscal settings](/build/fi/p02/) and [P03: document settings](/build/fi/p03/)
- [SAP Learning: Basic G/L settings](https://learning.sap.com/courses/customizing-core-settings-in-financial-accounting-in-sap-s4hana/checking-the-basic-settings-in-general-ledger-g-l-accounting)
