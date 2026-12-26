---
title: "الـ Cost elements والـ Cost centers"
description: "كيف تُصنف التكاليف بالـ Cost elements، وهي الآن G/L accounts، وتُجمع على Cost centers منظمة في تسلسل هرمي قياسي."
course: sap-co-controlling
module: إدارة التكاليف غير المباشرة
moduleOrder: 2
order: 1
duration: 25 min
tcodes:
  - FS00
  - KS01
  - OKEON
  - KSB1
lang: ar
draft: false
---

## لماذا يهم

كل مصروف يصل إلى CO يحتاج إجابتين: ما نوع التكلفة، ومن المسؤول عنها. الـ Cost elements تجيب عن الأولى، والـ Cost centers عن الثانية.

## الأفكار الأساسية

- **الـ Cost elements هي G/L accounts.** في S/4HANA تُنشأ من FS00. وحساب الأرباح والخسائر من نوع "Primary costs or revenue" مع Cost Element Category يصبح Primary cost element. والحسابات من نوع "Secondary costs" موجودة فقط للتوزيعات الداخلية.
- **فئات الـ Cost elements.** 1 للتكاليف الأولية، و11 و12 للإيرادات وخصومات المبيعات، و21 للتسوية الداخلية، و42 للـ Assessment، و43 لتوزيع الأنشطة الداخلي.
- **الـ Cost center.** مجال مسؤولية مثل الموارد البشرية أو تقنية المعلومات أو الصيانة أو خط إنتاج. له مدير وفترة صلاحية وProfit center وفئة.
- **الـ Standard hierarchy.** كل Cost center ينتمي لعقدة في الـ Standard Hierarchy التي تعكس التنظيم للتقارير والتوزيعات.

## في النظام

| الخطوة | أين | ماذا تفعل |
| --- | --- | --- |
| إنشاء Primary cost element | FS00 | حساب أرباح وخسائر، نوع Primary costs، فئة 1 |
| بناء التسلسل الهرمي | OKEON أو Manage Global Hierarchies | عقد لكل قطاع وإدارة |
| إنشاء الـ Cost centers | KS01 أو Manage Cost Centers | الاسم والمدير والعقدة والـ Profit center |
| مراجعة الترحيلات | KSB1 أو Cost Centers: Actuals | السطور حسب الـ Cost center والـ Cost element |

## أخطاء شائعة

- إنشاء حساب أرباح وخسائر دون Cost Element Category، فلا تصل ترحيلاته إلى CO.
- بناء Cost centers تنسخ الـ Chart of accounts بدل الأشخاص الذين يديرون التكاليف.

## تطبيق

أنشئ 2 Cost centers تحت عقدة واحدة، ورحّل مصروفًا على كل منهما، وقارن بينهما في تقرير الفعلي.
