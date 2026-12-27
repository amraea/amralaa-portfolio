---
title: "من ECC إلى S/4HANA: ما الذي تغيّر في المالية والتكاليف"
description: "ملخص في جدول واحد لأهم تغييرات FI وCO من SAP ECC إلى SAP S/4HANA، وما يعنيه كل تغيير لعملك اليومي ولمقابلاتك."
kind: guide
order: 3
updated: 2026-12-13
lang: ar
draft: false
---

استخدم هذه الصفحة كخريطة سريعة. في كل سطر الطريقة القديمة والطريقة الجديدة وما تعنيه عمليًا. قد لا يستخدم مشروعك إلا جزءًا منها، فراجع إصدارك ونطاق مشروعك.

## الصورة الكبيرة

| المجال | SAP ECC | SAP S/4HANA | ما يعنيه لك |
| --- | --- | --- | --- |
| نموذج البيانات | جداول كثيرة: BSEG وFAGLFLEXA وCOEP وجداول الإجماليات والفهارس | جدول سطور واحد، الـ Universal Journal (ACDOCA)، للقيم الفعلية في FI وCO والأصول والـ Material Ledger | FI وCO متطابقان دائمًا، ولا حاجة لدفتر مطابقة، والتقارير تقرأ من مصدر واحد |
| جداول الإجماليات والفهارس | مخزنة فعليًا (مثل GLT0 وBSIS وBSAS) | تُحسب لحظيًا، وبقيت أسماؤها القديمة كعروض للتوافق | التقارير المخصصة التي كانت تكتب في هذه الجداول يجب تعديلها |
| الـ Cost elements | بيانات أساسية منفصلة (KA01 وKA06) | G/L accounts لها فئة Cost element، تُدار في FS00 | سجل أساسي واحد، والعناصر الثانوية تُنشأ كـ G/L accounts |
| العملاء والموردون | سجلات منفصلة (XD01 وXK01) | الـ Business partner (BP) إلزامي من خلال Customer Vendor Integration | تعلّم أدوار BP، فالمعاملات القديمة تحوّلك إليه |
| الـ Profit Center Accounting | دفتر منفصل (8A) في أنظمة كثيرة | الـ Profit center حقل في كل سطر من الـ Universal Journal | تقارير الـ Profit centers من ACDOCA، والـ Document splitting يجعلها متوازنة |
| الـ Asset Accounting | الـ Asset Accounting الكلاسيكية، وبعض المناطق تُرحّل دوريًا | الـ New Asset Accounting: كل الـ Depreciation areas ترحّل لحظيًا، ودعم الدفاتر المتوازية، وClearing account فني للاقتناء المتكامل | إعداد مختلف للتقييم المتوازي، وقيود الأصول تظهر في ACDOCA |
| الـ Material Ledger | اختياري | مفعّل لتقييم المخزون، والتكلفة الفعلية ما زالت اختيارية | تقييم المخزون بأكثر من عملة أصبح أساسيًا |
| الـ Profitability Analysis | CO-PA القائم على التكلفة شائع | Margin Analysis القائم على الحسابات هو الموصى به، والخصائص على ACDOCA | الربحية تطابق الـ General Ledger |
| الـ Credit management | إدارة ائتمان FI-AR | SAP Credit Management (FIN-FSCM-CR) | إعداد ائتمان جديد وبيانات ائتمان على الـ Business partner |
| الحسابات البنكية | البنوك والحسابات في الإعدادات | إدارة الحسابات البنكية تحفظها كبيانات أساسية | يمكن للإدارة المالية إدارتها مع مسار اعتماد |
| واجهة المستخدم | SAP GUI | تطبيقات SAP Fiori مع كثير من معاملات GUI | تعلّم تطبيقات Fiori لدورك، فكثير من التقارير أصبحت تطبيقات تحليلية |
| التقارير | Report Painter وReport Writer وتقارير ABAP | تحليلات مدمجة على عروض CDS وتطبيقات Fiori تحليلية | تقارير لحظية بدون استخراج بيانات |
| الدفاتر | دفتر رئيسي ودفاتر غير رئيسية اختيارية في New G/L | دفاتر ودفاتر امتداد في الـ Universal Journal | تسويات تقييم معين يمكن أن تكون في دفتر امتداد |

## أمور ينساها كثيرون في المقابلات

- في S/4HANA ما زال BKPF موجودًا للـ Document header، وACDOCA يحمل سطور القيم الفعلية، وBSEG ما زال موجودًا للـ Entry view وإدارة الـ Open items.
- المعاملات الكلاسيكية ما زالت تعمل في حالات كثيرة، فعبارة "كل شيء أصبح Fiori" غير دقيقة.
- الانتقال من ECC مشروع له خيارات: تطبيق جديد، أو تحويل النظام، أو نقل انتقائي للبيانات. ومن عمل الفريق المالي في التحويل مطابقة الأرصدة قبل التحويل وبعده.
- Customer Vendor Integration والـ New Asset Accounting من أشهر عوائق التحويل، فابدأ بهما مبكرًا.

## على هذا الموقع

- درس [الـ Universal Journal والدفاتر](/ar/learn/sap-fi-foundations/ledgers-and-universal-journal/)
- درس [الـ Business partner](/ar/learn/sap-fi-subledgers-and-closing/business-partner/)
- [كورس SAP CO](/ar/learn/sap-co-controlling/) للـ Margin Analysis وتكلفة المنتج في S/4HANA
