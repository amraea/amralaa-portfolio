---
title: "الـ Ledgers الرئيسية وغير الرئيسية والإضافية (Extension)"
description: "كيف يتعامل S/4HANA مع المحاسبة المتوازية بين IFRS والمعايير المحلية، وكيف تختار نوع الـ Ledger المناسب."
date: 2026-12-12
category: S/4HANA Finance
tags:
  - Ledgers
  - Parallel accounting
  - IFRS
  - Local GAAP
lang: ar
cover: "/images/blog/ar-leading-and-non-leading-ledgers-cover.jpg"
coverAlt: "غلاف مقال: الـ Ledgers الرئيسية وغير الرئيسية والإضافية (Extension)"
draft: false
---

كثير من الشركات تحتاج إلى مجموعتين من الدفاتر: واحدة وفق قواعد المجموعة مثل IFRS، وأخرى وفق القواعد المحلية لأغراض الضرائب أو التقارير القانونية. ويتعامل S/4HANA مع ذلك من خلال الـ Ledgers.

## الـ Ledger الرئيسي (Leading ledger)

الـ Ledger رقم 0L هو الـ Ledger الرئيسي. كل Company code مرتبط به، وهو عادةً يتبع المبدأ المحاسبي للمجموعة. ومنه تقرأ محاسبة التكاليف (Controlling).

![خريطة موضوعات المقال: الـ Ledgers الرئيسية وغير الرئيسية والإضافية (Extension)](/images/blog/ar-leading-and-non-leading-ledgers-figure.webp)

## الـ Ledgers غير الرئيسية (Non-leading ledgers)

الـ Ledger غير الرئيسي من النوع القياسي (Standard) هو مجموعة دفاتر ثانية كاملة. القيود المتطابقة في المبدأين تُرحَّل إلى الـ Ledgers الاثنين. أما القيود المختلفة فتُرحَّل فقط إلى الـ Ledger الذي يتبع مبدأها، من خلال الترحيل على مجموعة Ledgers (Ledger group).

ومن الفروق المعتادة قواعد الإهلاك والمخصصات وبعض توقيتات الاعتراف بالإيراد.

## الـ Extension ledgers

الـ Extension ledger يخزن سطور التسوية فقط فوق Ledger أساسي. والتقارير تعرض الأساسي مضافًا إليه التسويات. وهو أخف من Ledger كامل، ويناسب تسويات الإدارة أو المحاكاة.

## كيف تختار

- فروق كثيرة على حسابات كثيرة: Ledger غير رئيسي من النوع القياسي.
- بعض التسويات فوق الدفاتر الرئيسية: Extension ledger.
- فروق في الأصول الثابتة فقط: قد يكفي ربط مناطق الإهلاك (Depreciation areas) بالـ Ledger الصحيح.

## الخلاصة

كل Ledger إضافي يضيف خطوات في الإقفال الشهري. ابدأ من متطلبات التقارير، لا من قائمة الإمكانيات، وأضف Ledger فقط عندما تحتاجه هذه المتطلبات.
