---
title: "FI–MM integration: from purchase order to invoice"
description: "Trace the business events, accounting entries, and verification checks in a fictional SAP S/4HANA training case."
course: sap-fi-subledgers-and-closing
module: "Cross-module integration"
moduleOrder: 7
order: 1
duration: 25 min
lang: en
draft: false
---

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
