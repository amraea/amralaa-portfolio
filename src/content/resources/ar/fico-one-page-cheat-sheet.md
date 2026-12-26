---
title: "ورقة مراجعة SAP FICO في صفحة واحدة"
description: "الهيكل التنظيمي، والـ T-codes التي تستخدمها كل أسبوع، وأهم الجداول، وترتيب الإقفال الشهري، في صفحة واحدة قابلة للطباعة."
kind: cheat-sheet
order: 2
updated: 2026-12-13
lang: ar
draft: false
---

## الهيكل التنظيمي

| الكائن | ما هو | يرتبط بـ |
| --- | --- | --- |
| Company | كيان المجموعة القانوني المستخدم في التجميع | الـ Company codes |
| Company code | الكيان القانوني الذي يمسك دفاتره وميزانيته | الـ Chart of accounts، الـ Fiscal year variant، الـ Posting period variant |
| Controlling area | الوحدة التي تتم فيها محاسبة التكاليف كلها | Company code أو أكثر (بنفس الـ Fiscal year variant) |
| Operating concern | وحدة الـ Profitability Analysis | مناطق التحكم |
| Business area وSegment وProfit center | أبعاد للتقارير داخل الـ Company code أو عبر الشركات | الـ Profit center يحمل القطاع، والـ Document splitting يوازنهما |
| Plant | موقع لوجستي يقيّم المخزون | الـ Company code |
| Credit control area | وحدة حدود ائتمان العملاء | الـ Company codes |

## الـ T-codes التي تستخدمها كل أسبوع

| المجال | الترحيل | العرض والتقارير | الإعداد والـ Master data |
| --- | --- | --- | --- |
| الـ General Ledger | FB50 وFBS1 وF-02 وFB08 (العكس) | FB03 وFAGLL03H وFAGLB03 وF.01 | FS00 وOB52 (الفترات) وOBA7 (الـ Document types) |
| الموردون | FB60 وMIRO وF-53 وF110 وF-48 | FBL1H وS_ALR_87012082 (الأرصدة) | BP (دور المورد) وOBB8 (الـ Payment terms) |
| العملاء | FB70 وF-28 وF-29 وF150 (الـ Dunning) | FBL5H وS_ALR_87012172 | BP (دور العميل) وOB45 (الائتمان) |
| البنوك | FF67 (كشف يدوي) وFEBAN وFF.5 | FEBA وFBL3H للـ Clearing accounts | FI12 (البنوك) وإدارة الحسابات البنكية |
| الـ Asset Accounting | تطبيق الاقتناء أو F-90 وF-92 وABAVN وABUMN وAFAB | AS03 وAW01N وS_ALR_87011990 | AS01 وOAOA (الفئات) وAFAMA (الـ Depreciation keys) |
| التكاليف | KB11N (إعادة الترحيل) وKO88 وKSU5 وKSV5 (الدورات) | KSB1 وKOB1 وS_ALR_87013611 | KS01 وKO01 وKL01 وKP26 |
| تكلفة المنتج | CK11N وCK40N وCO11N | CK13N وKKBC_ORD | OKKP وOKZ3 |

لكثير من هذه الأكواد تطبيق Fiori بالغرض نفسه. اسأل فريق مشروعك عما يستخدمه المستخدمون فعلًا.

## الجداول الأكثر تداولًا

| الجدول | يحتوي على |
| --- | --- |
| BKPF | الـ Document header المحاسبي |
| BSEG | سطور المستند المحاسبي (الـ Entry view) |
| ACDOCA | سطور الـ Universal Journal، القيم الفعلية في S/4HANA لـ FI وCO والأصول والـ Material Ledger |
| SKA1 وSKB1 | بيانات الـ G/L account: على مستوى الـ Chart of accounts وعلى مستوى الـ Company code |
| BUT000 | البيانات العامة للـ Business partner |
| LFA1 وKNA1 | البيانات العامة للمورد والعميل، وما زالت تُملأ من خلال BP |
| ANLA وANLZ | بيانات الأصل الأساسية، وبيانات الأصل المرتبطة بالزمن |
| CSKS | بيانات الـ Cost centers |
| AUFK | بيانات الأوامر (الداخلية والإنتاجية) |
| T001 | الـ Company codes |
| T001B | متغيرات الـ Posting periods والفترات المفتوحة |

## ترتيب الإقفال الشهري باختصار

1. تأكد من دخول حركات اللوجستيات: الاستلام والصرف والفوترة.
2. رحّل الاستحقاقات والـ Recurring entries.
3. شغّل الإهلاك (AFAB) وراجع السجل.
4. قم بمقاصة الـ Open items ورحّل كشوف الحسابات البنكية.
5. أعد تقييم البنود والأرصدة بالعملات الأجنبية (FAGL_FCV).
6. أعد تبويب GR/IR والذمم المدينة والدائنة (F.19 أو خطوة إعادة التبويب المتاحة في إصدارك).
7. شغّل خطوات التكاليف: التحميل والتوزيع، وحساب أسعار الأنشطة، وتسوية الأوامر.
8. شغّل إقفال تكلفة المنتج حيث يُستخدم: الـ WIP، والانحرافات، والتسوية، والتكلفة الفعلية.
9. طابق الدفاتر المساعدة مع الـ General Ledger وراجع ميزان المراجعة.
10. أغلق الفترة في OB52 وافتح الفترة التالية.

لقائمة الإقفال الكاملة مع سبب كل خطوة، اقرأ [درس الإقفال الشهري](/ar/learn/sap-fi-subledgers-and-closing/month-end-close/) و[درس إقفال التكاليف](/ar/learn/sap-co-controlling/co-month-end-and-reports/).
