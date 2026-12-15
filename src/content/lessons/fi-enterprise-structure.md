---
title: Company and company code
description: The two organizational units every FI posting belongs to, how to create them and which global settings to check before anything else.
course: sap-fi-foundations
module: Enterprise structure
moduleOrder: 2
order: 1
duration: 20 min
tcodes:
  - OX15
  - OX02
  - OX16
  - OBY6
lang: en
cover: "/images/blog/lesson-fi-enterprise-structure-cover.jpg"
coverAlt: "Cover image for the lesson: Company and company code"
draft: false
---

## Why it matters

Every FI document is posted in a **company code**. Before a single G/L account, vendor or posting exists, the system needs to know which legal entity owns the books.

## Key ideas

- **Company code** is the legal entity that produces its own balance sheet and income statement. It has a four-character key, a currency, a country and a language.
- **Company** is the group-level unit used for consolidation. Several company codes can belong to one company.
- **Global parameters** (OBY6) are company-code settings that control postings: chart of accounts, fiscal year variant, field status variant, posting period variant, and whether the company code is productive.
- **Order matters.** Create the company code first, then the chart of accounts and fiscal year variant, then assign them. The assignments only appear in OBY6 once they exist.

## In the system


![Steps and transaction codes in this lesson: Company and company code](/images/blog/lesson-fi-enterprise-structure-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Define the company | OX15 | Key, name, country, currency |
| Define the company code | OX02 | Copy from a reference company code or create new, then enter address |
| Assign company code to company | OX16 | Link the two |
| Review global parameters | OBY6 | Check each field after the later lessons are done |

Copying from a reference company code (in the IMG under Enterprise Structure) brings G/L account settings and many assignments with it. It saves time but also copies settings you may not want, so review OBY6 afterwards.

## Common mistakes

- Picking a key that already exists in a shared training client.
- Leaving the company code marked as productive in a test client, which blocks some deletions and resets.

## Practice

Create a training company code with your own key, assign it to a company, and open OBY6. Note which fields are still empty; you will fill them over the next three lessons.

## Day 2 workshop: map accounting responsibility

**Objectives:** Distinguish a legal accounting boundary from operational and management assignments, then read those relationships back in the training case.

<figure class="fi-teaching-diagram" data-diagram="organization"><a href="/images/fi-diagrams/organization-en.svg" aria-label="Open full-size diagram"><img src="/images/fi-diagrams/organization-en.svg" width="520" height="320" alt="NIS company is assigned through the NIS1 company code. The chart of accounts and controlling area are separate assignments; plant NP01 is linked to the company code." loading="lazy" decoding="async"></a><figcaption>NIS company is assigned through the NIS1 company code. The chart of accounts and controlling area are separate assignments; plant NP01 is linked to the company code.</figcaption></figure>


| Object | Teaching example | Dependency to verify |
| --- | --- | --- |
| Client | Authorized training client | Shared configuration must not be changed from a learner exercise. |
| Company | Fictional NIS group | The assignment to a company is a distinct configuration decision. |
| Company code | NIS1, separate books in EGP | Verify country, currency, operating chart and fiscal settings for this code. |
| Plant | NP01, operating location | A plant is assigned to one company code; a company code may have several plants. |
| Controlling area | Management-accounting boundary | Check compatibility and assignment separately. A profit center tracks responsibility; it is not another legal set of books. |

Follow a maintenance invoice at NP01: EGP 2,000 debit maintenance expense and credit supplier; NIS1 identifies the books. A valid maintenance cost center assigns responsibility on the expense line; the plant does not replace the company code or cost center. This paper example omits tax and parallel valuations. Business area, functional area and segment provide different reporting views; don't make them mandatory simply because they appear in a diagram. Purchasing organization and sales area model separate process responsibilities.

**End user:** Identify the correct organizational values before entering a document. **Consultant:** Compare existing configuration to the approved case design. In SAP GUI for an authorized on-premises/Private Edition training system, inspect the Enterprise Structure definition and assignment areas in the IMG without changing shared objects. Public Edition uses edition-specific configuration activities. NIS1/NP01 (1809 teaching case) must not be substituted blindly for ST00 (2023 reference evidence).

**Expected evidence:** A labeled assignment map and redisplay of code/country/currency and plant-to-code assignment, with edition and client noted. **Common mistake:** creating an object but never assigning it. **If skipped:** A valid existing assignment needs no recreation; if missing, the intended process or reporting scope may not be supported.

**Check yourself:** Do two plants necessarily need two company codes? No, several plants can be assigned to one code. Does a profit center create statutory books? No, that is a company-code function.

**Recap:** Definition creates the object; assignment connects it to a process or accounting boundary.

- [P01: enterprise structure](/build/fi/p01/)
- [SAP Learning: Customizing Core Settings](https://learning.sap.com/courses/customizing-core-settings-in-financial-accounting-in-sap-s4hana)

## Credit, functions and segments are different decisions

A manufacturer can report a margin by business segment, classify payroll by a function such as production or administration, and still use a separate credit limit for a customer. None of those dimensions replaces the company code that owns the legal books. Check which reporting dimensions derive from profit center and master data in your actual design.

<figure><figcaption>Three decisions for a single sale</figcaption><ol><li>Company code owns the legal entry at billing.</li><li>Profit center/segment and functional area support distinct management or reporting views when configured.</li><li>Credit management evaluates exposure versus the approved limit in the relevant credit segment; an order block alone creates no FI journal.</li></ol></figure>

In S/4HANA SAP Credit Management, a credit segment is used for credit assignment and control; a classic integration may map a credit control area to it. Do not assume the older FI-AR credit-control master design is the modern BP credit design. Classic private/on-premise IMG paths and public-cloud configuration activities are not interchangeable. See [SAP Learning: Working with SAP Credit Management](https://learning.sap.com/courses/functions-innovations-in-sap-s-4hana-sales/working-with-sap-credit-management_d6b177ee-a8bb-4b77-80dc-87c04a9dd3f1). For an approved display-only test, predict the exposure segment and show the document status, not a forced release. A blocked order by itself is not proof of a missing customer accounting view.
