---
title: "SAP FICO real-work incidents, part 2: assets, controlling and closing"
description: "25 more problems from support and month-end work: Asset Accounting, Controlling, product costing, closing and S/4HANA topics, each with cause, check and fix."
kind: cases
order: 6
updated: 2026-12-13
lang: en
draft: false
---

Part 2 continues from [part 1](/resources/fico-incidents-part-1/). The same rule applies: find the cause before you change anything, and keep a note of what you changed and why.

## 26. The depreciation run ends with errors

- **Symptom:** AFAB finishes with errors and some depreciation is not posted.
- **Likely cause:** Account determination for depreciation is missing, the period is closed for assets, or an asset has errors.
- **How to check:** Read the AFAB log. Check account determination for the asset class.
- **Fix:** Fix the cause and repeat the run. AFAB posts only what is still missing.

## 27. A new asset has no depreciation

- **Symptom:** An asset was bought months ago and has no depreciation.
- **Likely cause:** The capitalization date or depreciation start date is missing, or the depreciation key calculates nothing.
- **How to check:** Open the asset in AS03 and the values in AW01N.
- **Fix:** Correct the dates or the key in AS02, then run AFAB again.

## 28. The asset is incomplete

- **Symptom:** Posting an acquisition fails because the asset master is incomplete.
- **Likely cause:** The screen layout for the asset class makes some fields required and they are empty.
- **How to check:** Open AS02 and look for the missing fields.
- **Fix:** Complete the master. Ask the business for real values, not placeholders.

## 29. The asset year-end close fails

- **Symptom:** AJAB will not close the fiscal year for Asset Accounting.
- **Likely cause:** Depreciation is not fully posted, or some assets have errors.
- **How to check:** Read the AJAB log for the assets in error.
- **Fix:** Fix the assets, run AFAB again, then repeat AJAB.

## 30. An asset under construction cannot be settled

- **Symptom:** Settlement of an asset under construction fails.
- **Likely cause:** The distribution rule to the final asset is missing.
- **How to check:** Open AIAB for the asset under construction.
- **Fix:** Enter the rule to the final asset, then settle with AIBU.

## 31. Asset values do not match the G/L

- **Symptom:** The asset history report and the asset G/L accounts show different values.
- **Likely cause:** Values were transferred wrongly at go-live, or an account determination was changed during the year.
- **How to check:** Run the Asset Accounting to G/L reconciliation report your release offers and compare by account.
- **Fix:** Correct the cause with the right asset transactions, not with manual G/L postings.

## 32. A cost center is locked

- **Symptom:** A posting fails because the cost center is locked for actual primary costs.
- **Likely cause:** The lock indicator is set in the cost center master, often for a closed department.
- **How to check:** Open the cost center in KS03 and look at the control data.
- **Fix:** Use the right cost center. Remove the lock only if the department is active again.

## 33. The cost center is not valid on the posting date

- **Symptom:** A posting fails because the cost center does not exist on that date.
- **Likely cause:** The cost center's validity starts after the posting date.
- **How to check:** Check the validity period in KS03.
- **Fix:** Use the correct posting date or ask the CO team to adjust the validity.

## 34. An assessment cycle posts nothing

- **Symptom:** KSU5 runs without errors but sends no costs.
- **Likely cause:** The tracing factor is zero, for example the statistical key figure was not posted, or the senders have no balance in the cost element range.
- **How to check:** Run the cycle in test mode and read the sender and receiver lists.
- **Fix:** Post the statistical key figures in KB31N, or correct the sender values in the cycle.

## 35. An internal order cannot be settled

- **Symptom:** KO88 shows an error for one order.
- **Likely cause:** The order has no settlement rule, is not released, or is already closed.
- **How to check:** Open KO02 for the status and the settlement rule.
- **Fix:** Add the rule or release the order, then settle again.

## 36. A balance remains on an order after settlement

- **Symptom:** The order still shows costs after settlement.
- **Likely cause:** Costs were posted after the last settlement, or the settlement rule covers less than 100 percent.
- **How to check:** Compare the order line items in KOB1 with the settlement document.
- **Fix:** Settle again or correct the rule.

## 37. Production variances are not settled

- **Symptom:** Production orders keep their variances after month-end.
- **Likely cause:** The orders are not delivered or technically complete, so variance calculation did not run for them.
- **How to check:** Check the order status and the variance calculation log.
- **Fix:** Complete the orders, then run variance calculation and settlement.

## 38. The standard cost estimate fails

- **Symptom:** CK11N ends with errors for a finished product.
- **Likely cause:** A component has no price, the routing is missing, or an activity has no price.
- **How to check:** Read the costing log message by message.
- **Fix:** Maintain the missing price, routing or activity price (KP26), then cost again.

## 39. Actual costing does not finish

- **Symptom:** The actual costing run leaves materials in an error status.
- **Likely cause:** Materials have missing prices, open errors from earlier steps or wrong status.
- **How to check:** Read the run's step logs for the materials in error.
- **Fix:** Correct the materials and repeat the step.

## 40. Margin Analysis misses characteristics

- **Symptom:** Profitability reports show revenue without customer group or product line.
- **Likely cause:** The derivation did not fill the characteristic, or the billing data lacked it.
- **How to check:** Display the line item in the profitability report and check the derivation rules.
- **Fix:** Fix the derivation or the master data. Plan a realignment only with the CO lead.

## 41. No plan data in the plan or actual report

- **Symptom:** The plan column is empty.
- **Likely cause:** Plan values were not entered, or the plan version is not open for the fiscal year.
- **How to check:** Check the plan version settings for the year.
- **Fix:** Open the version and enter or upload the plan.

## 42. Activity prices are wrong

- **Symptom:** Activity allocation values look too high or too low.
- **Likely cause:** The planned activity quantity is missing or wrong, so the price calculation is off.
- **How to check:** Review the plan in KP26 and the calculated price.
- **Fix:** Correct the plan and recalculate the price before allocation.

## 43. Foreign currency revaluation posted twice

- **Symptom:** The unrealized exchange difference doubled this month.
- **Likely cause:** Last month's revaluation was not reversed, or two runs used conflicting settings.
- **How to check:** List the revaluation documents for both periods.
- **Fix:** Reverse the extra posting and standardize the run settings in the closing checklist.

## 44. Retained earnings look wrong in the new year

- **Symptom:** The opening retained earnings balance is not what finance expected.
- **Likely cause:** The P&L statement account type points to the wrong retained earnings account, or postings in the old year changed the result.
- **How to check:** Check OB53 and the balance carryforward log.
- **Fix:** Correct the assignment and run the carryforward again for the affected ledger.

## 45. An intercompany posting fails

- **Symptom:** A posting across two company codes stops with an error.
- **Likely cause:** The clearing accounts between the two company codes are missing.
- **How to check:** Check the intercompany clearing setup in OBYA.
- **Fix:** Maintain both directions of the clearing accounts.

## 46. Materials cannot be posted in the new period

- **Symptom:** Warehouse postings fail on the first day of the month.
- **Likely cause:** The materials period was not moved with MMPV.
- **How to check:** Check the current period in the material management settings.
- **Fix:** Run MMPV for the company code.

## 47. A user cannot see a Fiori app

- **Symptom:** A tile is missing from the user's launchpad.
- **Likely cause:** The user's business role lacks the catalog or space that holds the app.
- **How to check:** Compare the user's roles with the app's required role.
- **Fix:** Ask security to assign the right role. Do not copy another user's roles.

## 48. A Fiori app and a classic report show different numbers

- **Symptom:** Two reports of the same account disagree.
- **Likely cause:** They use different ledgers, currency types or dates (posting date against document date).
- **How to check:** Compare the filters on both reports.
- **Fix:** Align the filters and explain the difference to the user.

## 49. Business Partner creation fails

- **Symptom:** The system will not create a supplier or customer through BP.
- **Likely cause:** The BP grouping has no matching number range, or a required field is missing.
- **How to check:** Read the message and check the grouping setup.
- **Fix:** Correct the grouping or fill the missing field.

## 50. Joule gives no answer for a finance question

- **Symptom:** Joule does not respond to a finance request.
- **Likely cause:** The scenario is not enabled in the tenant, or the user's role does not include it.
- **How to check:** Ask your administrator whether the scenario is enabled and assigned to your role.
- **Fix:** Request the right role, and read the Joule course on this site for the current scope.
