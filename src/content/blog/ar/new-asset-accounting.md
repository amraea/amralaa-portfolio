---
title: "الـ New Asset Accounting في S/4HANA: ما الذي تغيّر"
description: "أهم الفروق عن الـ Asset Accounting الكلاسيكية التي تُربك الفرق المنتقلة من ECC."
date: 2026-12-12
category: SAP FI
tags:
  - Asset accounting
  - S/4HANA
  - Depreciation areas
lang: ar
cover: "/images/blog/ar-new-asset-accounting-cover.jpg"
coverAlt: "دورة الأصل من الاقتناء والاستهلاك إلى الاستبعاد"
draft: false
---

الـ Asset Accounting في S/4HANA اسمها الـ New Asset Accounting (New asset accounting)، وهي إلزامية. وهذه أول التغييرات التي تلاحظها فرق المالية.

## ترحيل فوري لكل منطقة

في الـ Asset Accounting الكلاسيكية، كانت منطقة الدفاتر (Book area) وحدها تُرحَّل فوريًا، والمناطق الأخرى تُرحَّل بشكل دوري. الآن كل Depreciation area تمثل Ledger تُرحَّل فوريًا إلى الـ Ledger الصحيح.

![خريطة موضوعات المقال: الـ New Asset Accounting في S/4HANA: ما الذي تغيّر](/images/blog/ar-new-asset-accounting-figure.webp)

## مناطق مرتبطة بالمبادئ المحاسبية

كل Depreciation area مرتبطة بمبدأ محاسبي ومجموعة Ledgers. وبهذه الطريقة تصل منطقة IFRS ومنطقة المعايير المحلية إلى الـ Leading ledger وغير الرئيسي.

## لا مزيد من المطابقة مع الـ General Ledger

قيم الأصول جزء من الـ Universal Journal، لذلك اختفت المطابقة القديمة بين دفتر الأصول الفرعي والـ General Ledger.

## تغييرات في المعاملات

- كثير من المعاملات الكلاسيكية لها نسخ جديدة تنتهي بحرف L (مثل الترحيل حسب مجموعة الـ Ledgers).
- خطوات نهاية السنة ما زالت مألوفة: AJRW لفتح السنة الجديدة، وAJAB لإقفال السنة القديمة.
- يظل Asset Explorer (AW01N) أفضل مكان لفهم القيم.

## نقطة للانتقال

التحويل بطريقة Brownfield يتطلب تجهيز الـ New Asset Accounting قبل الانتقال، بما في ذلك مراجعة إعدادات الـ Depreciation areas. اترك لها وقتًا في الخطة.

## الخلاصة

إذا كنت تعرف الـ Asset Accounting الكلاسيكية، فالمفاهيم واحدة. الذي تغير أن كل منطقة الآن تُرحَّل وتعيش في الدفتر نفسه مع كل شيء آخر.
