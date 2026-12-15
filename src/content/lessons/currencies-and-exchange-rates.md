---
title: Currencies and exchange rates
description: Company code currency, foreign currency postings, exchange rate types and how to maintain daily rates.
course: sap-fi-foundations
module: Enterprise structure
moduleOrder: 2
order: 4
duration: 15 min
tcodes:
  - OY03
  - OB07
  - OB08
lang: en
cover: "/images/blog/lesson-currencies-and-exchange-rates-cover.jpg"
coverAlt: "Cover image for the lesson: Currencies and exchange rates"
draft: false
---

## Why it matters

A company in Egypt may buy in US dollars and sell in euros, but its books are kept in Egyptian pounds. SAP stores each posting in the document currency and in the company code currency at the same time.

## Key ideas

- **Company code currency.** Set when the company code is created. All local reports use it.
- **Document currency.** The currency of the invoice or payment itself.
- **Exchange rate type.** A set of rates used for a purpose. M is the standard average rate used for postings. Others can hold buying and selling rates or a budget rate.
- **Additional currencies.** In S/4HANA a ledger can carry extra currencies, such as a group currency, set in the ledger settings you will meet in the next module.
- **Rates are dated.** SAP uses the latest rate valid on the translation date, which normally follows the posting date.

## In the system


![Steps and transaction codes in this lesson: Currencies and exchange rates](/images/blog/lesson-currencies-and-exchange-rates-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Check currency codes | OY03 | Currencies are delivered; rarely changed |
| Check exchange rate types | OB07 | Confirm M exists |
| Enter exchange rates | OB08 | Rate type, valid from, from and to currency, rate |

## Common mistakes

- Entering the rate the wrong way round (1 USD = 50 EGP versus 1 EGP = 0.02 USD).
- Forgetting to enter rates in a training client, then wondering why foreign currency postings fail.

## Practice

Enter today's rate between your company code currency and USD in OB08. Later you will post a foreign currency invoice and check both amounts in FB03.

## Day 03: follow the currency layers before diagnosing an FX difference

A fictional EUR 1,000 purchase is translated into EGP at an assumed direct rate of EGP 52 per EUR. The illustrative invoice is Dr expense EGP 52,000 / Cr payable EGP 52,000 excluding tax. The document still records EUR 1,000. Additional ledger currencies, such as a group currency, can use separate configured source currencies, rate types and dates; equal numbers are not expected across currencies.

<figure><figcaption>Translation checks in order</figcaption><ol><li>Identify transaction and target currencies, and check direct or indirect quotation and translation factors.</li><li>Verify rate type and relevant date against the actual ledger/currency configuration; OB08 is a classic approved-display reference.</li><li>Inspect document and ledger-currency amounts in the posted view. Decide whether you are investigating translation, an unrealized valuation, or an actual settlement.</li></ol></figure>

If payment costs EGP 54,000 and there are no tax/other differences or retained adjustment balances in this simplified view, Dr payable EGP 52,000 + Dr realized FX loss EGP 2,000 / Cr bank EGP 54,000. A different key-date measurement on an open item does not settle it. Do not change shared rates to force an example to match. Compare the posting report and approved rate evidence ([ledger setup](/build/fi/p02/#FI-P02-006), [valuation workshop](/learn/fi-study-path/20/)).
