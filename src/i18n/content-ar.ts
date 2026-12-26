/**
 * Arabic text for the portfolio collections. Each record is keyed by the
 * entry id (its JSON filename). Fields left out fall back to English.
 */

export const profileAr = {
  shortBio: 'متخصص مالي ينتقل من العمليات المالية إلى تطبيق إجراءات الأعمال على SAP والأتمتة والبيانات. يشمل عمله الحالي دعم SAP FI/CO والخزينة والـ Real Estate Management في الهيئة المصرية العامة للبترول، مع مشروع Power BI وخبرة عملية جماعية في SAP BTP والذكاء الاصطناعي التطبيقي من خلال برنامج MDEP.',
  location: 'الجيزة، مصر',
};

export const experienceAr: Record<string, { company?: string; role?: string; summary?: string; responsibilities?: string[] }> = {
  egpc: {
    company: 'الهيئة المصرية العامة للبترول (EGPC)',
    role: 'دعم SAP FI/CO والخزينة والـ Real Estate Management',
    summary: 'دعم وحدات FI وCO والخزينة والـ Real Estate Management، بما في ذلك أنشطة التطبيق والتشغيل الفعلي (Go-Live).',
    responsibilities: [
      'توضيح المتطلبات مع فرق الأعمال والتنسيق مع شريك التنفيذ.',
      'مواءمة حلول SAP مع احتياجات المالية والأعمال.',
      'توحيد الـ Chart of accounts والـ Master data.',
      'المشاركة في اختبارات SIT وUAT وتحليل المشكلات والتحقق من الأعمال.',
      'دعم أنشطة التطبيق والتشغيل الفعلي.',
    ],
  },
  'corc-budget-department-head': { company: 'شركة القاهرة لتكرير البترول (CORC)', role: 'رئيس قسم الموازنة' },
  'corc-investment-budget-section-head': { company: 'شركة القاهرة لتكرير البترول (CORC)', role: 'رئيس قسم، محاسب موازنة الاستثمارات' },
  'corc-junior-budget-accountant': { company: 'شركة القاهرة لتكرير البترول (CORC)', role: 'محاسب موازنة' },
  'corc-senior-budget-analyst': { company: 'شركة القاهرة لتكرير البترول (CORC)', role: 'محلل موازنة أول' },
  'corc-senior-financial-analyst': { company: 'شركة القاهرة لتكرير البترول (CORC)', role: 'محلل مالي أول' },
  'corc-technical-team-lead': { company: 'شركة القاهرة لتكرير البترول (CORC)', role: 'قائد الفريق الفني' },
};

export const projectsAr: Record<string, { title?: string; developmentContext?: string; organization?: string; shortDescription?: string; myRole?: string; impact?: string; metricUnit?: string }> = {
  'sap-support-analytics-power-bi': {
    title: 'تحليلات دعم SAP على Power BI',
    developmentContext: 'تم تطويره من خلال مبادرة رواد مصر الرقمية (DEPI).',
    shortDescription: 'تحليلات Power BI تغطي 11 شركة، وتشمل بيانات تذاكر دعم SAP وحجم العمل والمشكلات وتكرارها وطرق حلها والإجراءات.',
    myRole: 'طوّر عمرو حل Power BI حول إجراءات دعم SAP، جامعًا بين الفهم الوظيفي لـ SAP وتحليل البيانات.',
    impact: 'يوفر رؤية واضحة لأعداد التذاكر وحجم العمل والمشكلات المتكررة والحالات الحرجة وفرص تحسين الإجراءات وأتمتتها.',
    metricUnit: 'شركة',
  },
  'master-data-automation-initiative': {
    title: 'مبادرة أتمتة الـ Master data',
    shortDescription: 'مبادرة على مستوى عدة شركات لتوحيد طلبات الـ Master data التي كانت تُقدَّم سابقًا لكل شركة على حدة.',
    myRole: 'ساهم في فكرة الأعمال الأصلية، وتوضيح متطلبات الأعمال، وتصميم الإجراءات، واختبارات قبول المستخدم (UAT)، وتطوير الحل.',
    metricUnit: 'شركات',
  },
  'ai-maintenance-planner': {
    title: 'مخطط الصيانة بالذكاء الاصطناعي',
    developmentContext: 'طوّره فريق BRICKS ضمن الدفعة السابعة من برنامج SAP MDEP-CE.',
    shortDescription: 'نموذج تجريبي من فريق BRICKS في الهاكاثون يستكشف جاهزية الـ Maintenance orders والعوائق والمخاطر والخطوات التالية المقترحة من خلال واجهة محادثة بـ Joule Agent.',
    myRole: 'شارك كعضو في فريق BRICKS، ولم يتم تحديد توزيع المهام الفردية.',
    impact: 'فاز فريق BRICKS بهاكاثون برنامج MDEP-CE. هذا نموذج تجريبي من هاكاثون، وليس نظامًا في بيئة التشغيل الفعلي.',
  },
};

export const skillCategoryAr: Record<string, string> = {
  'SAP Finance': 'SAP المالية',
  'Business Process & Implementation': 'إجراءات الأعمال والتطبيق',
  'Data & Analytics': 'البيانات والتحليلات',
  'BTP & Applied AI': 'BTP والذكاء الاصطناعي التطبيقي',
};

export const skillsAr: Record<string, string> = {
  apis: 'واجهات APIs',
  'applied-ai': 'الذكاء الاصطناعي التطبيقي',
  'hana-cloud': 'SAP HANA Cloud',
  'implementation-go-live': 'التطبيق والتشغيل الفعلي',
  'joule-ai-agents': 'Joule Studio ووكلاء الذكاء الاصطناعي',
  'master-data-harmonization': 'توحيد الـ Chart of accounts والـ Master data',
  'power-bi': 'Power BI',
  'process-improvement-automation': 'تحليل فرص تحسين الإجراءات وأتمتتها',
  'real-estate-management': 'Real Estate Management (RE)',
  'requirements-clarification': 'توضيح المتطلبات',
  'sap-btp': 'SAP BTP',
  'sap-cap': 'SAP CAP',
  'sap-fi-co': 'SAP FI/CO',
  'sap-s4hana-finance': 'SAP S/4HANA Finance',
  'sit-uat-validation': 'اختبارات SIT وUAT والتحقق من الأعمال',
  treasury: 'الخزينة (Treasury)',
};

export const exposureAr: Record<string, string> = {
  'professional-experience': 'خبرة مهنية',
  'project-experience': 'خبرة مشروعات',
  'hands-on-exposure': 'خبرة عملية',
  positioning: 'مجال قيد التطوير',
};

export const programsAr: Record<string, { title?: string; organization?: string; location?: string; date?: string; summary?: string }> = {
  depi: {
    title: 'مبادرة رواد مصر الرقمية (DEPI)',
    organization: 'مبادرة رواد مصر الرقمية (DEPI)',
    summary: 'مسار تحليل البيانات وأخصائي Power BI. تم تطوير مشروع تحليلات دعم SAP على Power BI من خلال هذا البرنامج.',
  },
  'mdep-ce-cohort-7': {
    title: 'برنامج SAP للمهندسين متعددي الأبعاد، نسخة العملاء (MDEP-CE)، الدفعة السابعة',
    organization: 'SAP Institute for Product & Engineering',
    location: 'سان رامون، كاليفورنيا',
    date: 'أغسطس 2026',
    summary: 'برنامج الدفعة السابعة. شمل التعلم والخبرة العملية SAP BTP وCAP وSAP HANA Cloud وواجهات APIs وSAP Build وJoule Studio ووكلاء الذكاء الاصطناعي ومسارات العمل الذكية وSAP Business Data Cloud.',
  },
  'mdep-hackathon-win': {
    title: 'الفوز بهاكاثون MDEP-CE الدفعة السابعة: مخطط الصيانة بالذكاء الاصطناعي',
    organization: 'فريق BRICKS',
    summary: 'إنجاز جماعي: فاز فريق BRICKS بهاكاثون الدفعة السابعة من MDEP-CE بالنموذج التجريبي لمخطط الصيانة بالذكاء الاصطناعي.',
  },
};

export const certificationsAr: Record<string, { name?: string; issuer?: string }> = {
  'exin-bcs-artificial-intelligence-foundation': { name: 'EXIN BCS Artificial Intelligence Foundation' },
  'sap-certified-associate-s4hana-cloud-private-financial-accounting': { name: 'SAP Certified Associate: SAP S/4HANA Cloud Private Edition, Financial Accounting' },
};

export const educationAr: Record<string, { institution?: string; qualification?: string; fieldOfStudy?: string }> = {
  'cairo-university-bachelor-commerce': { institution: 'جامعة القاهرة', qualification: 'بكالوريوس التجارة', fieldOfStudy: 'المحاسبة' },
  'cairo-university-diploma-accounting-auditing': { institution: 'جامعة القاهرة', qualification: 'دبلومة', fieldOfStudy: 'المحاسبة والمراجعة' },
  'cairo-university-diploma-information-system-development': { institution: 'جامعة القاهرة', qualification: 'دبلومة', fieldOfStudy: 'تطوير نظم المعلومات' },
};

export const courseAr: Record<string, { title: string; description: string }> = {
  'sap-fi-foundations': {
    title: 'أساسيات SAP FI',
    description: 'ابدأ من هنا. ما هو SAP FI، وكيف تُعرَّف الشركة على النظام، وإعدادات الـ General Ledger وراء كل قيد، والـ G/L accounts، وأول قيود يومية لك.',
  },
  'sap-fi-subledgers-and-closing': {
    title: 'الـ Subledgers والإقفال في SAP FI',
    description: 'الخطوة التالية بعد الأساسيات. الـ Business partners، والحسابات الدائنة والمدينة، والبنوك والأصول الثابتة، والـ Document splitting، والإقفال الشهري والسنوي.',
  },
  'sap-joule-ai': {
    title: 'SAP Joule ووكلاء الذكاء الاصطناعي في المالية',
    description: 'ما هو Joule، وأي ميزات ووكلاء ذكاء اصطناعي مالية أصدرتها SAP وبأي حالة، وكيف يعمل الـ Agent، وما يحتاجه العميل، وJoule Studio وSAP AI Agent Hub، والحوكمة، ودور الاستشاري. كل حالة مأخوذة من مصادر SAP المؤرخة وروجعت حتى ديسمبر 2026.',
  },
  'sap-co-controlling': {
    title: 'المحاسبة الإدارية SAP CO',
    description: 'المحاسبة الإدارية في SAP S/4HANA. الـ Cost elements والـ Cost centers، والـ Activity types والتخطيط، والـ Internal orders، والتوزيعات، والـ Profit centers، وتكاليف المنتج، والـ Production orders، والـ Margin Analysis، وإقفال CO الشهري.',
  },
};
