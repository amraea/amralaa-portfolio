---
title: "SAP FICO tips and tricks from daily work"
description: "Small habits and shortcuts that make SAP FICO work faster and safer, for users, key users and junior consultants."
kind: tips
order: 7
updated: 2026-12-13
lang: en
draft: false
---

## Working faster in SAP GUI

1. **Open a new window with a code:** type `/o` before a transaction code (for example `/oFB03`) to open it in a new session and keep your current screen.
2. **Leave and start a new transaction:** type `/n` before the code (`/nFBL1H`). Unsaved data on the current screen is lost, so save first.
3. **Save your selections as variants:** for every report you run more than once, save a variant with your company code, accounts and layout. Month-end becomes much faster.
4. **Save line layouts too:** in the line item reports (FBL1H, FBL3H, FBL5H) save a layout with the columns you need, such as reference, assignment and text.
5. **Use the assignment field on purpose:** sort keys in the G/L account master fill the assignment field automatically, for example with the purchase order or the posting date. Pick a sort key that helps clearing.
6. **Check before posting:** press Simulate in FB50, FB60, FB70 and MIRO. You see the tax lines and the accounts the system will post.

## Finding the cause of an error

7. **Read the long text:** double click the error message in the status bar. The long text often names the setting and the transaction that controls it.
8. **Note the message class and number:** they appear in the long text. Searching SAP Notes and the SAP Community with them finds known issues faster.
9. **Use the document flow:** in FB03, the environment menu shows the source document from MM or SD. Many FI problems start there.
10. **Compare with a document that worked:** find a similar document that posted fine and compare the master data and the posting date.

## Safer month-end

11. **Run every mass job in test mode first:** depreciation, revaluation, assessments and settlement all have a test run. Read the log before the real run.
12. **Keep a closing checklist with owners and times:** one line per step, who does it and when. Update it after every close with what went wrong.
13. **Close periods by account type in order:** close materials and assets first when their work is done, then vendors and customers, and G/L last.
14. **Reconcile before you report:** compare each subledger with its reconciliation account and GR/IR with the purchase order history before you send numbers to management.

## Master data habits

15. **One owner per master data object:** G/L accounts, cost centers and Business Partners each need a named owner and an approval step.
16. **Do not reuse old objects for new meanings:** a G/L account or cost center that changes meaning breaks every year-on-year comparison.
17. **Lock instead of deleting:** lock a cost center or a supplier that is no longer used. History stays readable.

## For junior consultants

18. **Write down every configuration change:** what, why, who asked, and the transport. You will need it in the next ticket.
19. **Learn the business first:** ask the accountant how they close the month before you look at the system. The process explains the settings.
20. **Explain in the user's words:** say "the period for vendor invoices is closed" instead of "the account type K interval in OB52". The user can then act.

## Keep learning

- Revise with the [one-page cheat sheet](/resources/fico-one-page-cheat-sheet/) and the [journal entries cheat sheet](/resources/journal-entries-cheat-sheet/).
- Test yourself with the [interview questions](/interview/).
