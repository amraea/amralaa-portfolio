---
title: التنقل داخل S/4HANA
description: SAP GUI وFiori، والـ T-codes، وقائمة الإعدادات (SPRO)، والـ Transport requests، مشروحة لأسبوعك الأول على النظام.
course: sap-fi-foundations
module: البداية
moduleOrder: 1
order: 2
duration: 15 min
tcodes:
  - SPRO
  - SE10
  - FB03
lang: ar
cover: "/images/blog/ar-lesson-navigating-s4hana-cover.jpg"
coverAlt: "غلاف درس: التنقل داخل S/4HANA"
draft: false
---

## لماذا يهم

قد تعرف المحاسبة جيدًا وتشعر مع ذلك بالضياع في SAP خلال الأسبوع الأول. بعض العادات تجعل النظام متوقعًا.

## الأفكار الأساسية

- **واجهتان.** SAP GUI هي الشاشة الكلاسيكية بالـ T-codes. وFiori هو الـ Launchpad في المتصفح بالمربعات (Tiles) والتطبيقات. الاستشاريون يستخدمون الاثنين: GUI للإعدادات، وFiori لكثير من مهام المستخدمين والتقارير.
- **الـ T-codes (T-codes).** أكواد قصيرة تفتح شاشة مباشرة. اكتب `/n` ثم الكود لتستبدل الشاشة الحالية، أو `/o` ثم الكود لتفتح نافذة جديدة. مثال: `/nFB03` يفتح شاشة عرض المستند.
- **الـ IMG.** المعاملة SPRO تفتح الـ Implementation Guide، وهو الشجرة التي توجد فيها كل الإعدادات. معظم إعدادات FI موجودة تحت Financial Accounting وFinancial Accounting Global Settings.
- **الـ Clients.** الـ Client مجموعة بيانات منفصلة داخل نظام واحد. أنظمة التدريب غالبًا تضم طلابًا كثيرين في Client واحد، فيستخدم كل واحد مفاتيحه الخاصة (مثل Company code خاص به).
- **الـ Transport requests.** تغييرات الإعدادات تُحفظ في طلب نقل حتى تنتقل من التطوير إلى الاختبار إلى التشغيل. والمعاملة SE10 تعرض طلباتك.

## في النظام


![خطوات الدرس والـ T-codes: التنقل داخل S/4HANA](/images/blog/ar-lesson-navigating-s4hana-figure.webp)
| الخطوة | المكان | ماذا تفعل |
| --- | --- | --- |
| افتح الـ IMG | SPRO | اضغط SAP Reference IMG ووسّع Financial Accounting |
| ابحث عن إعداد بالاسم | SPRO ثم Ctrl+F | ابحث في الشجرة بدلًا من الضغط مستوى بعد مستوى |
| اعرض مستندًا مرحّلًا | FB03 | أدخل الـ Document number والـ Company code والسنة المالية |
| شاهد الـ Transport requests الخاصة بك | SE10 | اعرض الطلبات التي أنشأتها |

## أخطاء شائعة

- حفظ الإعدادات من غير تسجيل رقم الـ Transport request.
- العمل على Company code يخص شخصًا آخر في Client تدريب مشترك.

## تدريب

افتح SPRO وابحث عن "Define Company Code" من غير التنقل في الشجرة. ثم افتح FB03 وانظر إلى الحقول التي يطلبها.
