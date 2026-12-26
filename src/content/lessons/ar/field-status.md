---
title: "الـ Field status: أي الحقول تظهر في القيد"
description: "كيف تجعل الـ Field status variants والمجموعات الحقول إلزامية أو اختيارية أو مخفية في سطور الـ General Ledger."
course: sap-fi-foundations
module: إعدادات الـ General Ledger
moduleOrder: 3
order: 4
duration: 15 min
tcodes:
  - OBC4
  - OBC5
lang: ar
cover: "/images/blog/ar-lesson-field-status-cover.jpg"
coverAlt: "غلاف درس: الـ Field status: أي الحقول تظهر في القيد"
draft: false
---

## لماذا يهم

عندما يقول القيد إن "الـ Cost center حقل إلزامي" أو يختفي حقل تحتاجه، يكون الـ Field status هو السبب في الغالب. وهو يُضبط في مكانين، والأكثر تشددًا هو الذي يُطبَّق.

## الأفكار الأساسية

- **الـ Field status variant.** حاوية لمجموعات الـ Field status، مرتبطة بالـ Company code.
- **الـ Field status group.** يُضبط على كل G/L account (على مستوى الـ Company code). ويحدد حقولًا مثل الـ Cost center والـ Assignment والنص والـ Business area كإلزامية أو اختيارية أو مخفية.
- **الـ Field status للـ Posting key.** لكل Posting key أيضًا Field status. ويجمع SAP بين الاثنين. الإلزامي يغلب الاختياري، والمخفي مع الإلزامي يعطي خطأ.
- **مجموعات معتادة.** G001 عام، وG004 حسابات التكاليف، وG005 الحسابات البنكية، وG067 الـ Reconciliation accounts. وتختلف الأسماء من نظام لآخر، فراجع نظامك.

## في النظام


![خطوات الدرس والـ T-codes: الـ Field status: أي الحقول تظهر في القيد](/images/blog/ar-lesson-field-status-figure.webp)
| الخطوة | المعاملة | ماذا تفعل |
| --- | --- | --- |
| عرّف الـ Variant أو انسخه | OBC4 | غالبًا انسخ 0001 إلى Variant خاص بك |
| اربطه بالـ Company code | OBC5 | Variant واحد لكل Company code |
| اضبط المجموعة على الحساب | FS00 | تبويب Create/bank/interest |

## أخطاء شائعة

- تعديل الـ Variant القياسي 0001 الذي تستخدمه Company codes أخرى.
- جعل النص إلزاميًا في كل مكان، مما يبطئ كل قيد.

## تدريب

اجعل حقل الـ Assignment إلزاميًا في الـ Field status group الخاص بأحد حسابات المصروفات، وجرّب الترحيل من غيره.

## فحص المستشار: حقل الـ Cost center مش ظاهر ولا القيمة مرفوضة؟

فاتورة خدمات بـ١٢٬٠٠٠ جنيه على حساب تكلفة أولية. في المثال من غير ضريبة، القيد المتوقع **مدين مصروف خدمات ١٢٬٠٠٠ / دائن المورد ١٢٬٠٠٠**. الـ Cost center يصنّف المصروف، مش بيضيف مبلغ جديد ولا بيغيّر إجمالي الفاتورة. في العرض التقليدي، سطر المصروف والمورد ممكن يستخدموا Posting Keys مختلفة؛ افحص السطر اللي فيه المشكلة نفسه.

<figure class="fi-teaching-diagram" data-diagram="field-controls"><a href="/images/fi-diagrams/field-controls-ar.svg" aria-label="افتح الرسم بالحجم الكامل: إزاي حقل الترحيل يبقى متاح"><img src="/images/fi-diagrams/field-controls-ar.svg" width="520" height="338" alt="إزاي حقل الترحيل يبقى متاح" loading="lazy" decoding="async"></a><figcaption>ضوابط Posting Key ومجموعة حقول G/L بتأثر على السطر مع بعض. راجع الإعدادين والمعاملة نفسها، مش إزالة الضابط المشترك.</figcaption></figure>


| الملاحظة | تشخيص بالعرض قبل اختيار الحل |
|---|---|
| حقل الـ Cost center مش ظاهر | راجع Posting Key في OB41 ومجموعة الحقول للحساب في FS00 والـ Variant المرتبط بالشركة. اعرض المجموعة في OBC4 لو عندك صلاحية. اتأكد إن التطبيق أو المعاملة بتدعم الحقل. |
| الحقل ظاهر لكن القيمة مرفوضة | راجع تاريخ صلاحية المركز والـ Controlling Area ونوع حساب التكلفة وأي Validation متضبطة. ظهور الحقل مش معناه إن القيمة صالحة. |
| الحقل مطلوب لكن الشاشة مش بتقدمه | شخّص تعارض الضوابط مع الشاشة. ما تغيّرش إعداد ضريبة أو حساب أو Posting Key مشترك عشان تمرين واحد يعدّي. |

**الدليل:** سجّل رقم السطر والـ Account type والمفتاح والـ Variant/Group والتأثير المحاسبي المتوقع. لو محتاج تتبّع فني، راجع المستند في تقرير معتمد أو BKPF/BSEG للعرض حسب الصلاحية. ما تكتبش في الجداول. في بيئة تدريب مصرح بيها، اختبر حساب مؤهل بالحقل ومن غيره، وبعدها حساب تاني عشان تتأكد إن الحل ما اتعممش عليه.

**مقابلة:** إزاي الحقل يبقى مطلوب رغم إن الشاشة بتبينه اختياري؟ راجع ضوابط الحساب والـ Posting Key وصلته بـCO وقواعد التحقق المطبقة. [شرح SAP: مجموعات الحقول](https://learning.sap.com/courses/detailing-configuration-of-r2r-posting-processes/creating-field-status-groups_caf6beb5-0e74-4bff-93cd-5ffcc0658289).
