---
title: "FI–SD and FI–CO integration: from delivery to margin"
description: "Trace delivery, billing, revenue determination and controlling assignments in an SAP FI–SD and FI–CO case."
course: sap-fi-subledgers-and-closing
module: "Cross-module integration"
moduleOrder: 7
order: 2
duration: 25 min
lang: en
draft: false
---

## VKOA and the FI–CO reporting branch

<figure class="learning-flow" style="margin:1.5rem 0">
<svg viewBox="0 0 495 183" role="img" aria-labelledby="fi-sd-integration-en-flowtitle" width="495" height="183" style="display:block;width:min(100%, 495px);height:auto;font-family:system-ui,sans-serif" xmlns="http://www.w3.org/2000/svg"><title id="fi-sd-integration-en-flowtitle">VKOA and the FI–CO reporting branch: Billing condition، Account key، Revenue G/L، FI journal → CO slice</title><defs><marker id="fi-sd-integration-en-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth"><path d="M0 0L7 3.5L0 7z" fill="#28596a"/></marker></defs><path d="M232 45H260" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#fi-sd-integration-en-arrow)"/><path d="M370 77V105" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#fi-sd-integration-en-arrow)"/><path d="M260 138H235" stroke="#28596a" stroke-width="2" fill="none" marker-end="url(#fi-sd-integration-en-arrow)"/><g><rect x="15" y="15" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="51" fill="#123548" font-size="16" text-anchor="middle" >Billing condition</text><circle cx="31" cy="27" r="8" fill="#28596a"/><text x="31" y="31" fill="#fff" font-size="10" text-anchor="middle">1</text></g><g><rect x="263" y="15" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="51" fill="#123548" font-size="16" text-anchor="middle" >Account key</text><circle cx="279" cy="27" r="8" fill="#28596a"/><text x="279" y="31" fill="#fff" font-size="10" text-anchor="middle">2</text></g><g><rect x="263" y="108" width="217" height="60" rx="12" fill="#d9f3ee" stroke="#28596a" stroke-width="1.4"/><text x="371.5" y="144" fill="#123548" font-size="16" text-anchor="middle" >Revenue G/L</text><circle cx="279" cy="120" r="8" fill="#28596a"/><text x="279" y="124" fill="#fff" font-size="10" text-anchor="middle">3</text></g><g><rect x="15" y="108" width="217" height="60" rx="12" fill="#dceef8" stroke="#28596a" stroke-width="1.4"/><text x="123.5" y="144" fill="#123548" font-size="16" text-anchor="middle" >FI journal → CO slice</text><circle cx="31" cy="120" r="8" fill="#28596a"/><text x="31" y="124" fill="#fff" font-size="10" text-anchor="middle">4</text></g></svg>
<figcaption>1. Billing condition · 2. Account key · 3. Revenue G/L · 4. FI journal → CO slice</figcaption>
</figure>

Read the billing condition and its account key; in classic revenue account determination, the applicable access checks factors such as chart, sales organization and customer/material account assignment groups. The customer reconciliation account is a separate source, and the stock/COGS journal came from goods issue, not VKOA. Margin reporting combines results only after aligning ledger, date, currency and compatible dimensions.

| Where it breaks | First test |
| --- | --- |
| Billing created, accounting transfer missing | Inspect transfer status and condition/account analysis; don't rebill blindly. |
| COGS in the wrong G/L | Start with delivery goods issue and logistics account determination, not revenue settings. |
| FI ties but margin by product does not | Compare the derivation on the revenue and cost lines and reconcile unassigned or differently timed amounts. |

**Exercise:** Revenue EGP 48,000 posts today; goods issue EGP 31,000 was posted last month. Explain why a one-month report shows no cost for this bill and why receipt does not fix the timing. **Interview checkpoint:** Which inputs would you request before escalating a missing revenue account? Billing item, condition, account key, determination analysis and intended account.

## Separate dispatch, billing and cash

**Outcome:** Trace a stocked sale, explain revenue account determination versus inventory account determination, and reconcile the margin and relevant CO dimensions. Prerequisites: [FI–MM integration](/learn/sap-fi-subledgers-and-closing/fi-mm-integration/) and [customer invoices](/learn/sap-fi-subledgers-and-closing/customer-invoices/).

<div aria-label="Order-to-cash and margin event sequence">
<ol>
<li><strong>Sales order and delivery:</strong> Commercial and logistics records; no routine FI journal before relevant posting events in this scenario.</li>
<li><strong>Post goods issue:</strong> Recognize cost and reduce inventory in the valuated delivery. Cost is not the sales price.</li>
<li><strong>Release billing to FI:</strong> Record receivable and revenue (and tax if applicable); check FI transfer status.</li>
<li><strong>Collect and reconcile:</strong> Apply the receipt to the customer open item; compare revenue and cost in the relevant margin segment.</li>
</ol>
</div>

### Worked example: fictional NIS, no tax or discounts

| Event | Debit (EGP) | Credit (EGP) |
| --- | --- | --- |
| Order: 10 pumps, selling price 4,800 each | None | None |
| Post goods issue: cost 3,100 per pump | COGS 31,000 | Inventory 31,000 |
| Billing released to FI | Customer 48,000 | Revenue 48,000 |
| Receipt through clearing, if applicable | Bank clearing 48,000 | Customer 48,000 |
| Statement matched | Bank 48,000 | Bank clearing 48,000 |

In this simplified period/segment, gross profit is EGP 17,000 and gross margin about 35.4%; receipt affects cash and receivables, not gross profit. Different periods, cancellations, currency, discounts, taxes or revenue-recognition arrangements can change the reporting outcome. A credit memo at EGP 4,800, if it reverses only one invoiced unit and has no tax, Dr returns/revenue and Cr customer 4,800; stock/COGS reversal is a separate qualifying goods movement.

### Configuration and evidence

- **SD:** Check sales area, relevant customer/material account assignment groups, billing type, pricing condition and account key. Follow document flow and billing transfer status. A billing plan or revenue-recognition arrangement can differ from the simple case.
- **FI:** Verify customer company-code reconciliation account and the resulting journal. Revenue determination uses condition technique: inspect the applicable chart, sales organization, groups and account key (classical VKOA reference, authorization and release dependent). The COGS/stock lines originate from logistics account determination, not VKOA.
- **CO:** From a cost/revenue line inspect derivation of profit center and market segment if available. A profit center is not a cost center; a market segment such as product/customer can be further reporting detail. Compare both documents at consistent period, currency, ledger and dimensions before interpreting gross margin. Do not blanket-default OKB9 to resolve all postings.
- **Diagnosis:** Billing exists but no FI document: check accounting transfer status, posting block and account determination. Missing segment: compare expected master-data derivation with journal line characteristics. Do not release or rebill until the existing state is clear.

### Try it

1. Split the example: eight units shipped and billed this period, two next period. Expected first-period COGS 24,800, revenue 38,400, gross margin 13,600 EGP when both events land in period; reconcile by delivery and billing item, not cash.
2. Invoice reverses but goods are not returned. Should inventory rise? No. The billing reversal adjusts billing/accounting; inventory depends on the separate physical and posted goods movement.
3. Which evidence proves margin by product? The reconciled posting lines with consistent period/ledger/currency and the verified market segment, not the sales order total alone.

**Reference practice:** no dedicated end-to-end FI–SD phase exists in P00–P20. [FI-P13-001](/build/fi/p13/#FI-P13-001) is **direct FI**, [FI-P13-003](/build/fi/p13/#FI-P13-003) illustrates clearing, and [FI-P20-004](/build/fi/p20/#FI-P20-004) illustrates profit-center line-item review, not proof of the NIS flow or margin analytics.

[SAP Help: Sales account determination](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/7b24a64d9d0941bda1afa753263d9e39/a270b6535fe6b74ce10000000a174cb4.html) is an on-premise reference; check your training release and authorization for transaction paths.
