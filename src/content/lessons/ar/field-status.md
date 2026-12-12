---
title: "الـ Field status: أي الحقول تظهر في القيد"
description: "كيف تجعل الـ Field status variants والمجموعات الحقول إلزامية أو اختيارية أو مخفية في سطور الأستاذ العام."
course: sap-fi-foundations
module: إعدادات دفتر الأستاذ العام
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

عندما يقول القيد إن "مركز التكلفة حقل إلزامي" أو يختفي حقل تحتاجه، يكون الـ Field status هو السبب في الغالب. وهو يُضبط في مكانين، والأكثر تشددًا هو الذي يُطبَّق.

## الأفكار الأساسية

- **الـ Field status variant.** حاوية لمجموعات الـ Field status، مرتبطة بالـ Company code.
- **الـ Field status group.** يُضبط على كل حساب أستاذ عام (على مستوى الـ Company code). ويحدد حقولًا مثل مركز التكلفة والـ Assignment والنص ومجال الأعمال كإلزامية أو اختيارية أو مخفية.
- **الـ Field status لمفتاح الترحيل.** لكل مفتاح ترحيل أيضًا Field status. ويجمع SAP بين الاثنين. الإلزامي يغلب الاختياري، والمخفي مع الإلزامي يعطي خطأ.
- **مجموعات معتادة.** G001 عام، وG004 حسابات التكاليف، وG005 الحسابات البنكية، وG067 حسابات المطابقة. وتختلف الأسماء من نظام لآخر، فراجع نظامك.

## في النظام


![خطوات الدرس وأكواد المعاملات: الـ Field status: أي الحقول تظهر في القيد](/images/blog/ar-lesson-field-status-figure.webp)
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
