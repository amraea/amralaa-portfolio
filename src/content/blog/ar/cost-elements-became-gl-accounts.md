---
title: "الـ Cost elements أصبحت G/L accounts في S/4HANA: تبسيط أم فقدان للسيطرة؟"
description: "في S/4HANA Finance أصبحت الـ Cost elements جزءًا من الـ G/L accounts بنوع للتكاليف الأولية أو الثانوية. من يجب أن يملكها الآن: FI أم CO؟"
date: 2026-10-07
category: SAP CO
tags:
  - "SAP debates 2026"
  - "Cost elements"
  - "Universal Journal"
  - "FI-CO integration"
lang: ar
draft: false
cover: "/images/blog/edition-03/cost-elements-became-gl-accounts-cover.jpg"
coverAlt: "ترس بجانب أعمدة التكلفة المخططة والفعلية"
---

في ECC كانت FI تملك الـ G/L accounts وCO تملك الـ Cost elements. ودمجهما S/4HANA ودمج معهما مسؤوليات فريقين.

## ماذا حدث

يشرح مقال SAP PRESS في فبراير 2026 أن الـ Cost elements في S/4HANA Finance "أصبحت مدمجة في الـ G/L accounts"، فيُنشأ الـ G/L account بنوع محدد. ويوجد نوعان للـ Cost elements: التكاليف الأولية أو الإيرادات، والتكاليف الثانوية.

## الرأي المؤيد

سجل رئيسي واحد يعني لا Cost elements ناقصة، ولا دفتر تسوية بين FI وCO، ومكانًا واحدًا لصيانة الحساب. وتختفي الأخطاء الناتجة عن عدم تزامن الـ Master data.

## الرأي المعارض

فقد المراقبون الماليون بعض الاستقلالية. فالـ Secondary cost elements تظهر الآن كـ G/L accounts، وهذا قد يفاجئ المحاسبين، وتغيير سلوك الحساب في CO يلمس الآن عنصرًا مركزيًا في FI له مسار اعتماد خاص.

## ماذا يعني ذلك لفرق المالية

اتفقوا على من يصون أي خصائص الـ G/L account: FI لإعدادات القوائم المالية، وCO لنوع الـ Cost element وفئته. وضعوا ذلك في إجراءات الـ Master data حتى لا تتنقل الطلبات بين الفريقين. وفي التدريب وضّحوا للمستخدمين أين تظهر التكاليف الثانوية في Universal Journal.

## سؤال للنقاش

في شركتك، من يعتمد G/L account جديدًا هو أيضًا Cost element؟

## المصادر

- [SAP PRESS blog, 9 Feb 2026: Account-based CO-PA in SAP S/4HANA, how margin analysis works in the Universal Journal](https://blog.sap-press.com/account-based-co-pa-in-sap-s4hana-how-margin-analysis-works-in-the-universal-journal)
