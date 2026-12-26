---
title: "Posting keys"
description: "الأكواد المكونة من رقمين التي تحدد المدين أو الدائن والـ Account type في كل سطر من مستند FI."
course: sap-fi-foundations
module: إعدادات الـ General Ledger
moduleOrder: 3
order: 3
duration: 10 min
tcodes:
  - OB41
lang: ar
cover: "/images/blog/ar-lesson-posting-keys-cover.jpg"
coverAlt: "غلاف درس: الـ Posting keys"
draft: false
---

## لماذا يهم

في شاشات الترحيل الكلاسيكية في SAP GUI مثل F-02 تُدخل Posting key في كل سطر. وحتى في شاشات Enjoy مثل FB50 وFB60 يختار النظام مفتاحًا في الخلفية، وستراه في FB03.

## الأفكار الأساسية

- **ماذا يحدد الـ Posting key.** المدين أو الدائن، والـ Account type، والحقول التي تظهر في السطر.
- **المفاتيح الأكثر استخدامًا.**
  - 40 مدين G/L account، و50 دائن G/L account
  - 01 فاتورة عميل (مدين)، و15 تحصيل (دائن عميل)
  - 31 فاتورة مورد (دائن)، و25 سداد (مدين مورد)
  - 70 مدين أصل، و75 دائن أصل
- **عمليات الـ Special G/L** مثل الدفعات المقدمة لها مفاتيحها الخاصة (مثل 29 و39 مع Special G/L indicator).
- **نادرًا ما تتغير.** الـ Posting keys يسلّمها SAP وهي مشتركة بين الـ Clients. اعرفها، لكن لا تعدّلها.

## في النظام


![خطوات الدرس والـ T-codes: الـ Posting keys](/images/blog/ar-lesson-posting-keys-figure.webp)
| الخطوة | المعاملة | ماذا تفعل |
| --- | --- | --- |
| اعرض الـ Posting keys | OB41 | انظر إلى 40 و50 و01 و31 لترى المدين والدائن والـ Field status |

## أخطاء شائعة

- استخدام 40 أو 50 على Reconciliation account. يمنع SAP ذلك، لأن هذه الحسابات لا يُرحَّل عليها إلا من خلال العميل أو المورد.

## تدريب

رحّل G/L posting بسيطًا في F-02 بالمفتاحين 40 و50، ثم اعرضه في FB03 وطابق كل سطر بمفتاحه.
