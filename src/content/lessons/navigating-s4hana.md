---
title: Finding your way around S/4HANA
description: SAP GUI and Fiori, transaction codes, the customizing menu (SPRO) and transport requests, explained for your first week in the system.
course: sap-fi-foundations
module: Getting started
moduleOrder: 1
order: 2
duration: 15 min
tcodes:
  - SPRO
  - SE10
  - FB03
lang: en
cover: "/images/blog/lesson-navigating-s4hana-cover.jpg"
coverAlt: "Cover image for the lesson: Finding your way around S/4HANA"
draft: false
---

## Why it matters

You can know accounting well and still feel lost in SAP for the first week. A few habits make the system predictable.

## Key ideas

- **Two front ends.** SAP GUI is the classic screen with transaction codes. Fiori is the browser launchpad with tiles and apps. Consultants use both: GUI for configuration, Fiori for many end-user tasks and reports.
- **Transaction codes (T-codes).** Short codes that open a screen directly. Type `/n` plus the code to replace the current screen, or `/o` plus the code to open a new window. Example: `/nFB03` opens Display Document.
- **The IMG.** Transaction SPRO opens the Implementation Guide, the tree where all configuration lives. Most FI settings sit under Financial Accounting and Financial Accounting Global Settings.
- **Clients.** A client is a separate set of data inside one system. Training systems often have many students in one client, so everyone uses their own keys (for example their own company code).
- **Transport requests.** Configuration changes are saved in a transport request so they can move from development to test to production. SE10 shows your requests.

## In the system


![Steps and transaction codes in this lesson: Finding your way around S/4HANA](/images/blog/lesson-navigating-s4hana-figure.webp)
| Step | Where | What you do |
| --- | --- | --- |
| Open the IMG | SPRO | Click SAP Reference IMG and expand Financial Accounting |
| Find a setting by name | SPRO, then Ctrl+F | Search the tree instead of clicking level by level |
| Display a posted document | FB03 | Enter document number, company code and fiscal year |
| See your transports | SE10 | List requests you created |

## Common mistakes

- Saving configuration without noting the transport request number.
- Working in someone else's company code in a shared training client.

## Practice

Open SPRO and find "Define Company Code" without clicking through the tree. Then open FB03 and look at the fields it asks for.
