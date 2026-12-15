---
title: "Field status: which fields appear on a posting"
description: "How field status variants and groups make fields required, optional or hidden on G/L lines."
course: sap-fi-foundations
module: General ledger settings
moduleOrder: 3
order: 4
duration: 15 min
tcodes:
  - OBC4
  - OBC5
lang: en
cover: "/images/blog/lesson-field-status-cover.jpg"
coverAlt: "Cover image for the lesson: Field status: which fields appear on a posting"
draft: false
---

## Why it matters

When a posting says "cost center is a required field" or a field you need is missing, field status is usually the reason. It is set in two places and the stricter one wins.

## Key ideas

- **Field status variant.** A container of field status groups, assigned to the company code.
- **Field status group.** Set on each G/L account (company code level). It lists fields such as cost center, assignment, text and business area as required, optional or suppressed.
- **Posting key field status.** Each posting key also has field status. SAP combines both. Required beats optional, and suppressed plus required gives an error.
- **Typical groups.** G001 general, G004 cost accounts, G005 bank accounts, G067 reconciliation accounts. Names vary by system, so check yours.

## In the system


![Steps and transaction codes in this lesson: Field status: which fields appear on a posting](/images/blog/lesson-field-status-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Define or copy the variant | OBC4 | Usually copy 0001 to your own variant |
| Assign it to the company code | OBC5 | One variant per company code |
| Set the group on the account | FS00 | Create/bank/interest tab |

## Common mistakes

- Editing the standard variant 0001 used by other company codes.
- Making text required everywhere, which slows every posting.

## Practice

Make the assignment field required on one expense account's field status group and try posting without it.

## Consultant check: a missing cost-center field is not the same as a rejected one

A utilities invoice for EGP 12,000 is posted to a primary cost account. In the simplest no-tax case the expected entry is **Dr Utilities expense 12,000 / Cr Supplier 12,000**. Adding a valid cost center classifies the expense; it does not introduce another debit or affect gross invoice value. In a classic line-item check, the supplier line and expense line use different posting keys; review the key on the specific failing line, not the number remembered from an unrelated screen.

<figure class="fi-teaching-diagram" data-diagram="field-controls"><a href="/images/fi-diagrams/field-controls-en.svg" aria-label="Open full-size diagram"><img src="/images/fi-diagrams/field-controls-en.svg" width="520" height="338" alt="Posting-key controls and the G/L field status group both affect the field. Inspect both and test the specific transaction; do not remove a shared rule just to stop an error." loading="lazy" decoding="async"></a><figcaption>Posting-key controls and the G/L field status group both affect the field. Inspect both and test the specific transaction; do not remove a shared rule just to stop an error.</figcaption></figure>


| Observe | Display-only diagnosis before choosing a fix |
|---|---|
| Cost-center field is not offered | Review the posting key in OB41, the G/L account’s field status group in FS00 and the company-code-assigned variant; view group control in OBC4 when authorized. Check whether the selected app/transaction supports the input. |
| Input is visible but rejected | Confirm validity dates, controlling area, the relevant account/cost-element type, and any configured validation. Field visibility is not proof the value is valid. |
| Field is required but UI does not supply it | Investigate a conflict between applicable controls and screen behavior. Do not change a tax, account or shared posting-key setting globally to make one exercise post. |

**Evidence:** keep line number, account type, posting key, variant/group and the proposed accounting treatment. If technical trace is needed, compare persisted document fields through a released report or the permitted BKPF/BSEG entry view; do not write to tables. In the approved sandbox, test an eligible account with and without the field, then rerun a different account to ensure the intended fix did not broaden its scope.

**Interview question:** Why might a cost center be mandatory even if you see it marked optional in a particular screen? Look at all applicable controls, including account and posting-key behavior, CO relevance, and custom validations. See [SAP Learning: field status groups](https://learning.sap.com/courses/detailing-configuration-of-r2r-posting-processes/creating-field-status-groups_caf6beb5-0e74-4bff-93cd-5ffcc0658289).
