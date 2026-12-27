---
title: الشركة والـ Company code
description: الوحدتان التنظيميتان اللتان ينتمي إليهما كل قيد في FI، وكيف تنشئهما، والإعدادات العامة التي تراجعها قبل أي شيء آخر.
course: sap-fi-foundations
module: الهيكل التنظيمي
moduleOrder: 2
order: 1
duration: 20 min
tcodes:
  - OX15
  - OX02
  - OX16
  - OBY6
lang: ar
cover: "/images/blog/ar-lesson-fi-enterprise-structure-cover.jpg"
coverAlt: "غلاف درس: الشركة والـ Company code"
draft: false
---

## لماذا يهم

كل مستند في FI يُرحَّل في **Company code**. وقبل أن يوجد أي G/L account أو مورد أو قيد، يحتاج النظام إلى معرفة الكيان القانوني الذي يملك الدفاتر.

## الأفكار الأساسية

- **الـ Company code** هو الكيان القانوني الذي ينتج ميزانيته وقائمة دخله الخاصة. له مفتاح من أربعة حروف، وعملة، ودولة، ولغة.
- **الشركة (Company)** وحدة على مستوى المجموعة تُستخدم في الـ Consolidation. ويمكن أن ينتمي عدة Company codes إلى شركة واحدة.
- **الـ Global parameters** في OBY6 هي إعدادات للـ Company code تتحكم في الترحيل: الـ Chart of accounts، والـ Fiscal year variant، والـ Field status variant، والـ Posting period variant، وهل الـ Company code في وضع التشغيل الفعلي (Productive).
- **الترتيب مهم.** أنشئ الـ Company code أولًا، ثم الـ Chart of accounts والـ Fiscal year variant، ثم اربطها به. والربط لا يظهر في OBY6 إلا بعد وجودها.

## في النظام


![خطوات الدرس والـ T-codes: الشركة والـ Company code](/images/blog/ar-lesson-fi-enterprise-structure-figure.webp)
| الخطوة | المعاملة | ماذا تفعل |
| --- | --- | --- |
| عرّف الشركة | OX15 | المفتاح والاسم والدولة والعملة |
| عرّف الـ Company code | OX02 | انسخ من Company code مرجعي أو أنشئ جديدًا، ثم أدخل العنوان |
| اربط الـ Company code بالشركة | OX16 | اربط الاثنين |
| راجع الـ Global parameters | OBY6 | راجع كل حقل بعد الانتهاء من الدروس التالية |

النسخ من Company code مرجعي (في الـ IMG تحت Enterprise Structure) ينقل معه إعدادات الـ G/L accounts وكثيرًا من عمليات الربط. وهو يوفر الوقت، لكنه ينسخ أيضًا إعدادات قد لا تريدها، فراجع OBY6 بعده.

## أخطاء شائعة

- اختيار مفتاح موجود بالفعل في Client تدريب مشترك.
- ترك الـ Company code مُعلَّمًا كـ Productive في Client اختبار، مما يمنع بعض عمليات الحذف وإعادة الضبط.

## تدريب

أنشئ Company code للتدريب بمفتاحك الخاص، واربطه بشركة، وافتح OBY6. لاحظ الحقول التي ما زالت فارغة، فستملؤها خلال الدروس الثلاثة القادمة.

## ورشة اليوم الثاني: ارسم خريطة المسؤولية المحاسبية

**الأهداف:** ميّز حدود الدفاتر القانونية عن إسنادات التشغيل والإدارة، ثم تحقّق من العلاقات في حالة التدريب.

<figure class="fi-teaching-diagram" data-diagram="organization"><a href="/images/fi-diagrams/organization-ar.svg" aria-label="افتح الرسم بالحجم الكامل: الهيكل: الدفاتر والوحدات التشغيلية"><img src="/images/fi-diagrams/organization-ar.svg" width="520" height="320" alt="الهيكل: الدفاتر والوحدات التشغيلية" loading="lazy" decoding="async"></a><figcaption>شركة NIS مرتبطة بكود NIS1. الـ Chart of accounts والـ Controlling Area ربطين منفصلين؛ المصنع NP01 مرتبط بالـ Company code.</figcaption></figure>


| العنصر | مثال الشرح | العلاقة التي يجب التحقق منها |
| --- | --- | --- |
| الـ Client | عميل التدريب المصرّح به | لا تغيّر الإعدادات المشتركة أثناء تمرين الطالب. |
| الشركة (Company) | مجموعة NIS الافتراضية | إسناد الـ Company code إلى الشركة قرار إعداد منفصل. |
| الـ Company code | NIS1، دفاتر مستقلة بالجنيه المصري | تحقّق من الدولة والعملة والـ Operating chart of accounts والإعدادات المالية. |
| الـ Plant | مقر التشغيل NP01 | يُسند المصنع إلى Company code واحد، ويمكن أن يضم الـ Company code عدة مصانع. |
| نطاق الرقابة الإدارية | حدود المحاسبة الإدارية | تحقّق من التوافق والإسناد بشكل منفصل. الـ Profit center يبيّن المسؤولية ولا ينشئ دفاتر قانونية مستقلة. |

تتبّع فاتورة صيانة في NP01: مدين مصروف صيانة ودائن حساب مورد بقيمة ٢٠٠٠ جنيه. يحدد NIS1 الدفاتر، ويحدد الـ Cost center الصحيح المسؤولية على بند المصروف. لا يحل المصنع محل الـ Company code أو الـ Cost center. يستبعد المثال الضرائب والتقييمات المتوازية. الـ Business area والـ Functional area والقطاع أبعاد تقارير مختلفة؛ ظهورها في الرسم لا يجعلها إلزامية. وتمثل منظمة المشتريات والـ Sales area مسؤوليات تشغيلية منفصلة.

**للمستخدم:** اختر القيم التنظيمية قبل إدخال المستند. **للاستشاري:** قارن الإعدادات الموجودة بتصميم الحالة المعتمَد. في نظام تدريب مصرّح به من الـ On-premise أو الخاص، اعرض تعريفات وإسنادات الهيكل التنظيمي في IMG دون تغيير عناصر مشتركة. الـ Public Edition له أنشطة إعداد خاصة به. لا تستبدل معرّفات NIS1 وNP01 (شرح 1809) بمعرّف ST00 (مرجع 2023) دون الرجوع إلى تعليمات البيئة.

**الدليل:** خريطة إسنادات واضحة، وعرض الـ Company code والدولة والعملة وإسناد المصنع، مع تحديد الإصدار والـ Client. **خطأ شائع:** إنشاء العنصر دون إسناده. **أثر التجاوز:** لا تكرر إسنادًا صحيحًا؛ غياب الإسناد المطلوب قد يترك العملية أو التقارير خارج نطاق التصميم.

**اختبر نفسك:** هل يحتاج مصنعان إلى رمزي شركة دائمًا؟ لا، يمكن إسنادهما إلى الرمز نفسه. هل ينشئ الـ Profit center دفاتر قانونية مستقلة؟ لا، هذه وظيفة الـ Company code.

**الخلاصة:** التعريف ينشئ العنصر، والإسناد يربطه بحدود محاسبية أو عملية.

- [الهيكل التنظيمي P01](/ar/build/fi/p01/)
- [SAP Learning: الإعدادات الأساسية للمحاسبة المالية](https://learning.sap.com/courses/customizing-core-settings-in-financial-accounting-in-sap-s4hana)

## الائتمان والوظيفة والـ Segment تلات قرارات مختلفة

المصنع ممكن يحلل الهامش حسب قطاع، ويبوّب المرتبات حسب الوظيفة زي الإنتاج أو الإدارة، ويحط حد ائتمان مختلف لكل عميل. الأبعاد دي ما بتستبدلش الـ Company Code اللي بيملك الدفاتر القانونية. راجع في التصميم المعتمد إيه اللي جاي من الـ Profit center والـ Master Data.

<figure><figcaption>تلات قرارات في عملية بيع واحدة</figcaption><ol><li>القيد القانوني عند الفوترة يخص الـ Company code.</li><li>Profit Center وSegment وFunctional Area لهم أغراض إدارية أو رقابية مختلفة حسب الإعداد.</li><li>Credit Management بيقارن التعرض للائتمان بالحد المعتمد في الـ Credit Segment. منع الـ Sales order لوحده مش قيد FI.</li></ol></figure>

في SAP Credit Management على S/4HANA، الـ Credit Segment بيستخدم لتحديد ومراقبة الائتمان؛ بعض مسارات التكامل التقليدية بتربط بيه Credit Control Area. ما تفترضش إن التصميم القديم لبيانات FI-AR هو نفسه تصميم BP الحديث. مسار IMG في On-Premise أو Private Edition مش بديل لنشاط الإعداد في Public Edition. راجع [شرح SAP للتعامل مع Credit Management](https://learning.sap.com/courses/functions-innovations-in-sap-s-4hana-sales/working-with-sap-credit-management_d6b177ee-a8bb-4b77-80dc-87c04a9dd3f1). في تمرين عرض مصرح بيه، اتوقع القطاع وسجّل حالة المستند بدون فك الحظر. الحظر مش دليل لوحده إن بيانات العميل المحاسبية ناقصة.
