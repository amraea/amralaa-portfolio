---
title: "الـ Profit centers والـ Segments"
description: "قِس الربحية حسب وحدة العمل، وتعرّف كيف تدخل الـ Profit centers والـ Segments في كل مستند في S/4HANA."
course: sap-co-controlling
module: الربحية
moduleOrder: 3
order: 1
duration: 20 min
tcodes:
  - KE51
  - KCH1
  - 3KEH
lang: ar
draft: false
---

## لماذا يهم

تقسم الـ Profit centers الشركة إلى وحدات تحاسبها الإدارة على الإيراد والربح، مثل خطوط المنتجات أو المناطق. والـ Segments تدعم تقارير القطاعات حسب IFRS 8. وكلاهما يجيب عن سؤال "أي جزء من العمل يحقق الأرباح".

## الأفكار الأساسية

- **الـ Profit center.** بيانات أساسية بفترة صلاحية ومسؤول وعقدة في التسلسل الهرمي والـ Company Codes المفعّل فيها. وفي S/4HANA توجد بياناته في الـ Universal Journal، ولا يوجد Ledger منفصل لـ EC-PCA.
- **الاشتقاق.** الـ Cost centers والمواد (لكل مصنع) والـ Sales orders والـ Internal orders تحمل Profit center، فتحصل معظم الترحيلات على Profit center تلقائيًا.
- **بنود الميزانية.** الموردون والعملاء والضرائب تحصل على Profit center من خلال الـ Document Splitting. وحسابات الميزانية الأخرى يمكن أن تستخدم التخصيص الافتراضي (3KEH) أو الـ Substitution.
- **الـ Segment.** يُحدد في بيانات الـ Profit center ويُشتق منه.
- **الـ Profit center الافتراضي (Dummy).** يلتقط الترحيلات التي ليس لها Profit center حتى لا يضيع شيء، لكن يجب أن يبقى رصيده قريبًا من الصفر.

## في النظام

| الخطوة | أين | ماذا تفعل |
| --- | --- | --- |
| إنشاء الـ Profit centers | KE51 أو Manage Profit Centers | العقدة والـ Company Codes والـ Segment |
| صيانة التسلسل الهرمي | KCH1 أو Manage Global Hierarchies | المناطق أو خطوط المنتجات |
| الحسابات الافتراضية | 3KEH | Profit center لحسابات الميزانية |
| التقارير | تقارير الـ Profit centers وتطبيق Trial Balance | قائمة الدخل والميزانية لكل Profit center |

## أخطاء شائعة

- إنشاء Profit center لكل Cost center، فلا تظهر رؤية إدارية مفيدة.
- تجاهل الـ Profit center الافتراضي حتى نهاية السنة.

## تطبيق

أنشئ 2 Profit centers في 2 Segments مختلفين، واربطهما بـ Cost centers، ورحّل مصروفات. ثم راجع ميزان المراجعة حسب الـ Profit center.
