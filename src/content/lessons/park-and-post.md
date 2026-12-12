---
title: "Parking and posting documents"
description: "How to save a document without posting it, so someone else can review and post it later."
course: sap-fi-foundations
module: Daily postings
moduleOrder: 5
order: 2
duration: 10 min
tcodes:
  - FV50
  - FBV0
  - FBV3
lang: en
cover: "/images/blog/lesson-park-and-post-cover.jpg"
coverAlt: "Cover image for the lesson: Parking and posting documents"
draft: false
---

## Why it matters

Parking supports the four-eyes principle: a junior accountant enters, a senior checks and posts. Parked documents do not update balances.

## Key ideas

- **Parked document.** Gets a document number but has no effect on the ledger. You can change it freely.
- **Hold versus park.** Hold saves a draft for yourself without a real number. Park creates a document others can see and post.
- **Workflow.** Many companies add release approval on top of parking for larger amounts.

## In the system


![Steps and transaction codes in this lesson: Parking and posting documents](/images/blog/lesson-park-and-post-figure.webp)
| Step | T-code | What you do |
| --- | --- | --- |
| Park a G/L document | FV50 | Same screen as FB50 with a Park button |
| Post a parked document | FBV0 | Review, change if needed, then post |
| Display parked documents | FBV3 | Check who parked what |

## Common mistakes

- Leaving parked documents from closed periods lying around. Review the list at every month end.

## Practice

Park an entry in FV50, then post it from FBV0 and confirm it now appears in the balance report.
