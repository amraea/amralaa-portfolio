---
title: "Document splitting"
description: "كيف يقسّم SAP كل سطر في المستند حسب الـ Profit center أو الـ Segment، حتى تستطيع إعداد ميزانية لكل قطاع."
course: sap-fi-subledgers-and-closing
module: الـ General Ledger المتقدم
moduleOrder: 6
order: 1
duration: 30 min
tcodes:
  - FB03
  - FAGLL03H
lang: ar
cover: "/images/blog/ar-lesson-document-splitting-cover.jpg"
coverAlt: "غلاف درس: الـ Document splitting"
draft: false
---

## لماذا يهم

الشركات التي تقدم تقاريرها حسب القطاع أو الـ Profit center تحتاج ميزانية كاملة لكل واحد منها، بما فيها الدائنون والمدينون والضرائب. والـ Document splitting يجعل كل مستند متوازنًا لكل Profit center أو Segment.

## الأفكار الأساسية

- **الـ Splitting characteristics.** الحقول التي تريدها متوازنة، وعادة ما تكون الـ Profit center والـ Segment. فعّل "Zero balance" حتى يتوازن كل مستند لكل قيمة.
- **الـ Item categories.** كل G/L account يأخذ فئة تخبر منطق التقسيم بطبيعته. أمثلة: 01000 حساب ميزانية، 02000 عميل، 03000 مورد، 04000 نقدية، 20000 مصروف، 30000 إيراد، 05100 ضرائب المبيعات والمشتريات.
- **الـ Business transactions والـ Variants.** كل Document type يُسند إلى عملية تجارية (فاتورة، سداد، تحويل) تحدد أي الـ Item categories مسموحة وأيها يُقسم.
- **التوريث والقيمة الافتراضية.** الأسطر التي ليس لها Profit center يمكنها أن ترثه من الأسطر الأخرى، أو تستخدم قيمة افتراضية كحل أخير.

## في النظام


![خطوات الدرس والـ T-codes: الـ Document splitting](/images/blog/ar-lesson-document-splitting-figure.webp)
| الخطوة | المكان | ماذا تفعل |
| --- | --- | --- |
| فعّل التقسيم وحدد الخصائص | SPRO > Financial Accounting > General Ledger Accounting > Business Transactions > Document Splitting | طريقة التقسيم والخصائص وZero balance |
| صنّف الحسابات | نفس المكان > Classify G/L Accounts for Document Splitting | فئة البند لكل نطاق حسابات |
| صنّف الـ Document types | نفس المكان > Classify Document Types | العملية التجارية والمتغير |
| راجع النتيجة | FB03 > General ledger view | شاهد الأسطر المقسمة |

من الأخطاء المعروفة في التدريب الخطأ GLT2076، الذي يقول إن فئة البند غير مسموحة لهذه العملية التجارية. وغالبًا معناه أن حسابًا له فئة بند خاطئة أو غير مصنف أصلًا. أصلح التصنيف، لا القيد.

## أخطاء شائعة

- تفعيل التقسيم متأخرًا في نظام يعمل بالفعل. الأفضل أن يُحسم قبل التشغيل الفعلي (Go-live)، لأن الـ Open items الموجودة ليس فيها معلومات التقسيم.
- ترك حسابات بدون تصنيف، مما يُفشل القيود في أماكن غير متوقعة.

## تدريب

صنّف حساباتك، ورحّل فاتورة مورد بسطرين مصروفات على 2 Profit centers مختلفين، وتأكد في General ledger view أن حساب الدائنين انقسم أيضًا.
