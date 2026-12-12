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
