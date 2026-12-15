---
title: "FI–MM integration: from purchase order to invoice"
description: "Trace P2P through OBYC, goods receipt, GR/IR and invoice verification with worked SAP FI–MM journals."
course: sap-fi-subledgers-and-closing
module: "Cross-module integration"
moduleOrder: 7
order: 1
duration: 25 min
lang: en
draft: false
---

## OBYC: explain the account before changing the rule

<figure class="learning-flow" style="margin:1.5rem 0">
<svg viewBox="0 0 495 183" role="img" aria-labelledby="fi-mm-integration-en-flowtitle" width="495" height="183" style="display:block;width:min(100%, 495px);height:auto;font-family:system-ui,sans-serif" xmlns="http://www.w3.org/2000/svg"><title id="fi-mm-integration-en-flowtitle">OBYC: explain the account before changing the rule: PO item context، Movement and value، Transaction key، G/L destination</title><defs><marker id="fi-mm-integration-en-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth"><path d="M0 0L7 3.5L0 7z" fill="#28596a"/></marker></defs><path d="M232 45H260" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#fi-mm-integration-en-arrow)"/><path d="M370 77V105" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#fi-mm-integration-en-arrow)"/><path d="M260 138H235" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#fi-mm-integration-en-arrow)"/><g><rect x="15" y="15" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="51" fill="#123548" font-size="16" text-anchor="middle" >PO item context</text><circle cx="31" cy="27" r="8" fill="#28596a"/><text x="31" y="31" fill="#fff" font-size="10" text-anchor="middle">1</text></g><g><rect x="263" y="15" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="51" fill="#123548" font-size="16" text-anchor="middle" >Movement and value</text><circle cx="279" cy="27" r="8" fill="#28596a"/><text x="279" y="31" fill="#fff" font-size="10" text-anchor="middle">2</text></g><g><rect x="263" y="108" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="144" fill="#123548" font-size="16" text-anchor="middle" >Transaction key</text><circle cx="279" cy="120" r="8" fill="#28596a"/><text x="279" y="124" fill="#fff" font-size="10" text-anchor="middle">3</text></g><g><rect x="15" y="108" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="144" fill="#123548" font-size="16" text-anchor="middle" >G/L destination</text><circle cx="31" cy="120" r="8" fill="#28596a"/><text x="31" y="124" fill="#fff" font-size="10" text-anchor="middle">4</text></g></svg>
<figcaption>1. PO item context · 2. Movement and value · 3. Transaction key · 4. G/L destination</figcaption>
</figure>

Use the purchase-order item to establish the material, plant and account assignment. The movement determines the event, then the chart, valuation grouping and other criteria relevant to that key narrow down the account. BSX inventory and WRX GR/IR may appear in one receipt; GBB is an offsetting key for selected movements, not a synonym for COGS, and PRD appears only when the valuation scenario produces a price difference. Compare expected and actual keys in a training simulation, not by changing a shared row.

| Symptom | Evidence to inspect first |
| --- | --- |
| Quantity arrived, no FI document | Check whether the receipt is valuated; inspect movement and account assignment. |
| Wrong consumption account | Compare the movement modifier and account determination criteria before changing the G/L. |
| GR/IR remains after invoice | Match receipts and invoices by PO item, quantity and value; document timing versus mismatch. |

**Interview checkpoint:** Why can two receipts of the same material post differently? The PO account assignment and valuation/movement context can differ; the material alone does not determine all entries.

## Trace the business event, not just the journal

**Outcome:** Trace one purchase order item through valuated receipt and invoice, distinguish stock from consumption, and explain which configuration selected each account. Prerequisites: [G/L account design](/learn/sap-fi-foundations/creating-gl-accounts/) and the [supplier invoice](/learn/sap-fi-subledgers-and-closing/vendor-invoices/) lesson.

<div aria-label="Purchase-to-pay event and evidence sequence">
<ol>
<li><strong>Purchase order:</strong> Captures the commitment and account assignment. In this stock scenario no FI journal is created. Keep the PO item number.</li>
<li><strong>Valuated goods receipt:</strong> Inventory increases and GR/IR is credited. Compare the material document and its FI lines.</li>
<li><strong>Invoice receipt:</strong> Debit GR/IR and credit the supplier when quantity and price match. Inspect PO history and the supplier open item.</li>
<li><strong>Payment and statement:</strong> Settle the payable separately and verify bank clearing. A matched invoice does not prove payment.</li>
</ol>
</div>

### Worked example: fictional NIS, EGP, no tax

| Event | Debit | Credit |
| --- | --- | --- |
| PO: 20 bearings at EGP 250 each | None | None |
| Valuated receipt at matching cost | Inventory 5,000 | GR/IR 5,000 |
| Matching invoice | GR/IR 5,000 | Supplier 5,000 |
| Approved payment, if posted through clearing | Supplier 5,000 | Bank clearing 5,000 |
| Debit advice reconciled to bank | Bank clearing 5,000 | Bank 5,000 |

If only 12 items arrive before close, the worked receipt credits GR/IR EGP 3,000; document that it is unmatched, not an unexplained payable. Investigate by PO item rather than offsetting unrelated balances. For an account-assigned consumable PO, the debit can be expense instead of stock; use the assigned cost object and inspect actual valuation. A nonvaluated receipt does not follow this journal.

### Configuration and evidence

1. **MM:** Check plant/company-code assignment, valuation area, material accounting view, valuation class and price control. Select the PO account assignment consciously.
2. **FI with MM:** Check the chart and valuation grouping, relevant movement and transaction keys. In approved 1809/2023 GUI training, OBYC is the reference for automatic postings. BSX concerns inventory; WRX goods/invoice receipt clearing; GBB offsetting entries for specified inventory movements; PRD price differences where applicable. Which inputs select the account depends on the key. Public Edition configuration differs.
3. **CO:** For a consumption posting needing a primary cost assignment, test the correct cost center or order and its validity. A default in OKB9 is a design decision, not a fix to hide a missing or incorrect business assignment.
4. **Verify:** Compare PO history, material document, FI document, GR/IR lines, supplier open item and, if applicable, the expense's cost-object dimension. An invoice block for tolerance and an absent FI document are different states. Do not repost before checking document history.

### Try it

- In an isolated lab or worksheet, test the matching case, a partial receipt and an invoice price difference. Record expected accounts, actual only if executed, and the document chain.
- If standard cost is EGP 225 but receipt price is EGP 250 for 20 units, and the assumed setup posts the difference at receipt: Dr inventory 4,500 + Dr price difference 500 = Cr GR/IR 5,000. Moving-average behavior can differ, including with insufficient stock coverage. Material Ledger and price control are not the same setting.
- A receipt exists but no FI document is linked. What do you check first? Receipt valuation and movement/document context before assuming a failure or issuing a second receipt.

**Reference lab (ST00 / 2023, not the NIS case or personal execution):** [FI-P17-010](/build/fi/p17/#FI-P17-010), [FI-P18-004](/build/fi/p18/#FI-P18-004), [FI-P18-005](/build/fi/p18/#FI-P18-005), [FI-P18-006](/build/fi/p18/#FI-P18-006), [FI-P18-007](/build/fi/p18/#FI-P18-007). If you skip the valuation check, the accounting result could be technically valid but wrong for the intended stock or cost object.

[SAP Learning: General Ledger in integrated business processes](https://learning.sap.com/courses/applying-business-processes-in-accounting-and-financial-close/understanding-the-general-ledger-in-the-context-of-integrated-business-processes_c9463129-6cb7-4a7b-b592-81841ed1cc97) explains the integration concept; its Cloud screens are not the GUI instructions above.
