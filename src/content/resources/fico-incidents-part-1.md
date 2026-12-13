---
title: "SAP FICO real-work incidents, part 1: G/L, payables, receivables and bank"
description: "25 problems you will meet in support and daily work, with the likely cause, how to check it and the fix. Part 1 covers the general ledger, payables, receivables and bank."
kind: cases
order: 5
updated: 2026-12-13
lang: en
draft: false
---

Each case is written the way a ticket reaches you: what the user sees first. The transaction codes are the classic ones; most have a Fiori app too. Always fix the cause, and change configuration only through your project's change process.

## 1. Posting period is not open

- **Symptom:** A user posts an invoice and gets a message that the posting period is not open for the account type.
- **Likely cause:** The period is closed in the posting period variant for that account type (assets, customers, vendors, materials or G/L), or the user posts in a special period by mistake.
- **How to check:** Open OB52 for the variant that OBBP assigns to the company code. Read the line for the account type in the message, then the second interval if the user belongs to an authorization group.
- **Fix:** Open the period for the right account type only, with the controller's approval. For material postings the MM period is separate: it moves with MMPV.

## 2. A required field error when posting to a G/L account

- **Symptom:** The system asks for a field, such as a cost center, business area or text, and will not post without it.
- **Likely cause:** The field status group in the G/L account master makes the field required, or the posting key does.
- **How to check:** Look at the field status group in FS00 (company code data), then the group in OBC4. Check the posting key's own field status in OB41.
- **Fix:** Fill the field if the rule is right. If the rule is wrong, change the field status group through a change request, because it affects every posting to that account.

## 3. The account needs a CO object

- **Symptom:** The posting stops with a message that the account requires an assignment to a CO object.
- **Likely cause:** The G/L account is a primary cost element, so Controlling needs a real cost object for it: a cost center, an order, a WBS element or a profitability segment.
- **How to check:** Check the cost element category of the account in FS00. Check whether OKB9 has a default assignment for it.
- **Fix:** Enter the correct cost object. If one cost center should always take this account, ask the CO team to set a default in OKB9.

## 4. The document does not balance

- **Symptom:** The user cannot post and the message says the balance in transaction currency is not zero.
- **Likely cause:** Debits and credits differ. The usual reasons are a tax line that was calculated differently from what the user expected, a rounding difference or a missing line.
- **How to check:** Use Simulate to see every line, including the tax lines the system adds. Compare the tax code with the invoice.
- **Fix:** Correct the amounts or the tax code. Do not add a manual balancing line to an unrelated account.

## 5. No number range for the new year

- **Symptom:** In the first days of January users in one company code cannot post any document of one type.
- **Likely cause:** The number range interval for that document type is year dependent and nobody created it for the new fiscal year.
- **How to check:** Open FBN1 for the company code and look for the range number and the new year.
- **Fix:** Create the interval for the new year. Add this to the year-end checklist so it is done in December.

## 6. Duplicate invoice warning

- **Symptom:** MIRO or FB60 warns that the invoice may already exist.
- **Likely cause:** The duplicate invoice check found another invoice from the same supplier with the same reference, amount and date. The check is switched on in the supplier's company code data.
- **How to check:** Search FBL1H for the supplier and the reference. Look at the scanned invoice and the purchase order history.
- **Fix:** If it is a real duplicate, do not post it and tell the supplier. If it is a different invoice that only looks the same, agree a clear reference rule with the AP team instead of switching the check off.

## 7. An invoice is blocked for payment

- **Symptom:** The supplier calls because an invoice was not paid. The payment run ignored it.
- **Likely cause:** MIRO set a payment block because price or quantity was outside the tolerance, or someone set a manual block on the item or on the supplier.
- **How to check:** Open the item in FBL1H and read the payment block field. For MIRO blocks, look at the variance in MRBR.
- **Fix:** Ask the buyer to confirm the price or quantity, then release the invoice in MRBR. Never remove a block without a reason recorded.

## 8. The payment proposal is empty or puts items in the exception list

- **Symptom:** F110 creates a proposal with no payments, or with items in the exception list.
- **Likely cause:** Common reasons: the items are not yet due before the next run date, the payment method is not in the supplier master, bank details are missing, or the house bank has no available amount left in FBZP.
- **How to check:** Read the proposal log and the exception list in F110. Each item has a reason.
- **Fix:** Fix the master data or the FBZP settings, then delete and repeat the proposal. Do not edit the payment run to force a payment.

## 9. Outgoing payments stay open on the bank clearing account

- **Symptom:** After the bank statement is loaded, the outgoing bank clearing account still has many open items.
- **Likely cause:** The statement was not loaded for those days, or the interpretation algorithm could not match the bank reference to the payment document.
- **How to check:** Check FEBAN for unprocessed lines. Compare the reference the bank sends with what the posting rule expects (OT83 and the search strings).
- **Fix:** Post-process the lines in FEBAN. If it happens every day, fix the interpretation algorithm or the search string.

## 10. A customer payment is posted on account

- **Symptom:** The customer says they paid, but the invoice is still open in the ageing report.
- **Likely cause:** The payment was posted without clearing because the reference did not match an invoice.
- **How to check:** In FBL5H show both open credits and open invoices for the customer.
- **Fix:** Clear the payment against the invoice with F-32, after checking the amounts with the customer.

## 11. The payment difference is too big to clear

- **Symptom:** The customer paid a little less and the system will not clear the invoice.
- **Likely cause:** The difference is above the tolerance set for the user's tolerance group (OBA4) or the customer's (OBA3).
- **How to check:** Calculate the difference and compare it with both tolerance settings.
- **Fix:** Post a residual item or a partial payment and follow up with the customer. Write off only within the approved limit, with a reason code.

## 12. The dunning run skips a customer

- **Symptom:** A customer with old open items gets no reminder letter.
- **Likely cause:** The customer has no dunning procedure, has a dunning block, the items are within the grace days, or the minimum interval since the last letter has not passed.
- **How to check:** Read the dunning log in F150 for that customer.
- **Fix:** Fix the customer master or the block. Do not lower the procedure settings for one customer.

## 13. The GR/IR account does not clear for a purchase order

- **Symptom:** The GR/IR account shows an old balance for one purchase order.
- **Likely cause:** Goods were received without an invoice, an invoice came without a goods receipt, or quantities or prices differ.
- **How to check:** Look at the purchase order history in ME23N. Use MB5S for a list of differences.
- **Fix:** Post the missing goods receipt or invoice. When the difference is final and approved, clear it with MR11.

## 14. An exchange rate is missing

- **Symptom:** Posting a foreign currency document stops because the rate for the date is missing.
- **Likely cause:** Nobody entered the rate in OB08 for that rate type and date, or the translation ratio in OBBS is missing.
- **How to check:** Open OB08 for the currency pair and the rate type in the message.
- **Fix:** Enter the rate from the approved source. If rates should come in daily, check the automatic rate upload job.

## 15. Wrong tax amount on an invoice

- **Symptom:** The tax line is different from the supplier's invoice, or the tax code is not allowed for the account.
- **Likely cause:** The tax code percentage or account in FTXP does not match the current law, or the G/L account's tax category does not allow that code.
- **How to check:** Display the tax code in FTXP for the country. Check the tax category in FS00.
- **Fix:** Use the correct tax code. If the law changed, the tax team updates the code or creates a new one with a validity plan.

## 16. A document cannot be reversed

- **Symptom:** FB08 says the document contains cleared items.
- **Likely cause:** One of its lines was already cleared, for example a paid invoice.
- **How to check:** Display the document and look at the clearing document on each line.
- **Fix:** Reset the clearing with FBRA first, then reverse. If the payment went out, reverse the payment too, in the right order.

## 17. A logistics document cannot be reversed in FI

- **Symptom:** FB08 refuses to reverse an invoice or billing document.
- **Likely cause:** Documents that come from MM or SD must be reversed in the source application, so both sides stay in step.
- **How to check:** Check the reference transaction on the document header.
- **Fix:** Cancel the invoice with MR8M, or the billing document with VF11.

## 18. The trial balance does not balance by profit center or segment

- **Symptom:** The company code balances, but a profit center balance sheet does not.
- **Likely cause:** Document splitting is not active for that business transaction, or a zero balance clearing account is missing, or old documents were posted before splitting was set up.
- **How to check:** Run FAGLL03H by profit center and find documents with an unbalanced split. Review the splitting method and item categories.
- **Fix:** Correct the splitting setup for new postings, then post a reclassification for the old balance after the controller agrees.

## 19. A recurring entry was not posted

- **Symptom:** The monthly rent entry is missing at month-end.
- **Likely cause:** F.14 was not run for the right settlement date, or it created a batch input session that nobody processed.
- **How to check:** Check the run schedule in the recurring document and look for the session in SM35.
- **Fix:** Process the session or run F.14 again for the correct date.

## 20. A parked document cannot be posted by the approver

- **Symptom:** The approver opens the parked document and cannot post it.
- **Likely cause:** The approver lacks the authorization, the period is closed, or required data is missing.
- **How to check:** Open the document in FBV0 and use Simulate to see the message.
- **Fix:** Complete the data or ask security for the right role. Avoid posting it under another user's name.

## 21. The supplier is not defined in the company code

- **Symptom:** The supplier exists, but posting in one company code fails.
- **Likely cause:** The Business Partner has the supplier role with no company code data for that company code.
- **How to check:** Open BP, choose the FI supplier role and look at the company code section.
- **Fix:** Extend the Business Partner to the company code with the reconciliation account and payment terms.

## 22. Direct posting to a reconciliation account

- **Symptom:** A user tries to post to the payables account with FB50 and gets an error.
- **Likely cause:** Reconciliation accounts only take postings through the subledger.
- **How to check:** Check the reconciliation account type in FS00.
- **Fix:** Post through the supplier or customer account instead.

## 23. A down payment and an invoice both stay open

- **Symptom:** The supplier's account shows the final invoice and the earlier down payment, both open.
- **Likely cause:** The down payment was never cleared against the invoice.
- **How to check:** In FBL1H include special G/L items to see the down payment.
- **Fix:** Clear it with F-54 and then pay only the remaining amount.

## 24. The bank rejects the payment file

- **Symptom:** The bank returns the payment file with errors.
- **Likely cause:** The format mapping does not match the bank's specification, or IBAN, BIC or other bank data is missing.
- **How to check:** Read the bank's rejection reason line by line. Compare it with the payment medium format and the supplier's bank data.
- **Fix:** Correct the data or the format. Confirm with the bank that nothing from the first file was paid before you send a corrected file.

## 25. Bank charges stay unprocessed on the statement

- **Symptom:** Every month some statement lines with bank charges stay open.
- **Likely cause:** The bank's transaction code for charges is not mapped to a posting rule.
- **How to check:** Look at the external transaction code on the lines in FEBAN, then the mapping in OT83.
- **Fix:** Map the code to a posting rule that debits bank charges, then post-process the open lines.
