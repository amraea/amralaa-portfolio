---
title: "إنشاء الـ G/L accounts"
description: "جولة في FS00: بيانات الـ Chart of accounts، وبيانات الـ Company code، والإعدادات الأهم."
course: sap-fi-foundations
module: الـ Master data للـ General Ledger
moduleOrder: 4
order: 2
duration: 25 min
tcodes:
  - FS00
  - FSS0
  - FSP0
lang: ar
cover: "/images/blog/ar-lesson-creating-gl-accounts-cover.jpg"
coverAlt: "غلاف درس: إنشاء الـ G/L accounts"
draft: false
---

## لماذا يهم

الـ G/L accounts هي العمود الفقري لكل تقرير. والإعداد الخاطئ على حساب يظهر لاحقًا كخطأ في الترحيل أو مشكلة في المطابقة.

## الأفكار الأساسية

- **تبويب Type/description (مستوى الدليل).** مجموعة الحساب، ونوع الـ G/L account (حساب ميزانية، أو مصروف أو إيراد غير تشغيلي، أو تكاليف أولية أو إيراد، أو تكاليف ثانوية، أو حساب نقدية)، والنصوص.
- **التكاليف الأولية أو الإيراد (Primary costs or revenue).** في S/4HANA الـ Cost elements هي G/L accounts. واختيار هذا النوع يجعل الحساب Cost element في CO، فيحتاج الترحيل عليه إلى Cost object مثل الـ Cost center.
- **تبويب Control data (مستوى الـ Company code).** عملة الحساب، والأرصدة بالعملة المحلية فقط، وإدارة الـ Open items، والـ Line item display، والـ Sort key، والـ Tax category.
- **تبويب Create/bank/interest.** الـ Field status group، وللحسابات البنكية الـ House bank والـ Account ID.
- **Reconciliation account للـ Account type.** يُضبط على حسابات المراقبة للمدينين والدائنين حتى لا يُرحَّل عليها إلا من خلال العملاء أو الموردين.

## في النظام


![خطوات الدرس والـ T-codes: إنشاء الـ G/L accounts](/images/blog/ar-lesson-creating-gl-accounts-figure.webp)
| الخطوة | المعاملة | ماذا تفعل |
| --- | --- | --- |
| إنشاء مركزي | FS00 | بيانات الدليل والـ Company code في شاشة واحدة |
| بيانات الـ Company code فقط | FSS0 | مدّ حساب موجود إلى Company code جديد |
| بيانات الدليل فقط | FSP0 | اضبط الجزء المشترك |

## أخطاء شائعة

- ترك علامة "الأرصدة بالعملة المحلية فقط" غير مفعّلة على حسابات لا يجب أن يُعاد تقييمها أبدًا، أو مفعّلة على حسابات تحتاج إلى الـ Foreign currency valuation.
- نسيان إدارة الـ Open items على الـ Reconciliation accounts مثل GR/IR أو التسوية البنكية.

## تدريب

أنشئ حساب ميزانية واحدًا، وحساب مصروف واحدًا (تكاليف أولية)، وحسابًا بنكيًا واحدًا، ثم قارن تبويباتها.

## ورشة اليوم ٠٤: صمّم الحساب قبل ما تمدّه للشركة

**الهدف:** تفرّق بين بيانات الحساب المشتركة في الـ Chart of accounts وضوابطه على مستوى الـ Company code. بعدين تتوقع أثر قيد واحد في الـ General Ledger والـ Subledger. ابدأ بـ[ورشة التقويم والـ Posting periods](/ar/learn/sap-fi-foundations/fiscal-year-and-posting-periods/).

<figure class="fi-teaching-diagram" data-diagram="gl-two-segments"><a href="/images/fi-diagrams/gl-two-segments-ar.svg" aria-label="افتح الرسم بالحجم الكامل: نفس الحساب بإعدادات مختلفة لكل شركة"><img src="/images/fi-diagrams/gl-two-segments-ar.svg" width="520" height="318" alt="نفس الحساب بإعدادات مختلفة لكل شركة" loading="lazy" decoding="async"></a><figcaption>رقم الحساب ونوعه ووصفه ممكن يتشاركوا على مستوى الدليل، لكن كل شركة محتاجة امتداد وضوابط خاصة قبل الترحيل.</figcaption></figure>


في شركة Nile Industrial Solutions الوهمية، حدّد دور مصروف الإيجار وحساب تسوية الموردين ضمن الـ Operating chart of accounts المقترح NICA. على مستوى NIS1، راجع هل تصميم الحساب محتاج Cost Center للمصروف وهل حساب الرقابة متعرّف كـ Reconciliation Account للموردين. الـ Account Group بتنظّم بيانات إنشاء الحساب، أما الـ Field Status Group فبتأثر على إدخال سطور القيد. ممكن تشوف الحساب في الدليل قبل ما يبقى متاح للترحيل على NIS1.

| مثال NIS من غير ضريبة أو خصم | مدين | دائن |
| --- | ---: | ---: |
| إثبات الإيجار: المصروف / المورد | ١٠٬٠٠٠ جنيه | ١٠٬٠٠٠ جنيه |
| السداد بعدين: المورد / البنك أو وسيط البنك | ١٠٬٠٠٠ جنيه | ١٠٬٠٠٠ جنيه |

الفاتورة بتتسجل على المورد، مش قيد يدوي مباشر على حساب الرقابة. سطر المورد بيحدّث الـ Reconciliation account المرتبط. المثال بيفترض إن ربط التكلفة صالح، ومش بيعرض المطابقة المنفصلة مع كشف الحساب. دي أرقام شرح، مش نتيجة تشغيل SAP.

**فحص المستشار:** اختار مجموعة ونوع حساب وضوابط شركة معتمدة. FS00 مثال من SAP GUI التقليدي في التطبيق المرجعي، مش تعليمات لـ Public Edition. الشاشة والصلاحيات ممكن يختلفوا؛ راجع [درس SAP Learning عن إعداد الـ G/L accounts](https://learning.sap.com/courses/customizing-core-settings-in-financial-accounting-in-sap-s4hana/maintaining-general-ledger-g-l-accounts). لاختبار المستخدم، استخدم فاتورة تدريبية معتمدة أو محاكاة وسجّل بيانات الشركة والسطور والتوزيع المتوقع للتكلفة. مش لازم ترحّل عشان تخلص تمرين التصميم. راجع [الـ Chart of accounts](/ar/build/fi/p04/) و[متطلبات CO](/ar/build/fi/p05/) و[الحسابات التجريبية](/ar/build/fi/p06/). المختبرات دي خاصة بـ ST00، التشغيل المرجعي بإصدار 2023، مش مثال NIS1.

**لو التحقق ما نجحش:** راجع الـ Chart of accounts المرتبط والـ Company Code Segment قبل إنشاء حساب تاني. لو المصروف مش قابل التوزيع، افحص ضوابط الحقول وصلاحية الـ Cost center في التاريخ المطلوب. ما تلغيش ضابط عشان القيد يعدّي. لو الحساب المعتمد موجود، تحقّق منه واستخدمه. من غير امتداد للشركة، ممكن الحساب يبقى ظاهر في الدليل لكنه غير متاح للترحيل على NIS1.

### اختبر نفسك

١. **الحساب ظاهر في الدليل لكن غير متاح للترحيل على NIS1. تراجع إيه الأول؟** ربط الـ Chart of accounts وبيانات الشركة. إنشاء رقم جديد مش حل لمشكلة الامتداد.

٢. **ينفع أسجّل الفاتورة مباشرة على حساب رقابة الموردين؟** لا. سجّل سطر المورد عبر AP عشان العلاقة بين الـ Subledger وحساب الرقابة تفضل سليمة.

٣. **حساب المصروف طلب Cost Center. هل Account Group هي السبب دايمًا؟** لا. افحص ضوابط سطر القيد ومتطلبات CO وصلاحية التوزيع. ضوابط الـ Master data غير ضوابط إدخال القيد.

**الخلاصة:** صمّم الحساب المشترك، راجع ضوابطه على مستوى الشركة، وبعدها أثبت النتيجة بالسيناريو، مش برقم الحساب لوحده.
