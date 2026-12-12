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
