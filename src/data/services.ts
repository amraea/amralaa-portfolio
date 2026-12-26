/** Services listed on /work-with-me/. Edit here to add, remove or reword a service. No prices on the site. */
export interface Service { id: 'consulting' | 'training' | 'analytics'; en: { title: string; text: string; points: string[] }; ar: { title: string; text: string; points: string[] } }

export const services: Service[] = [
  {
    id: 'consulting',
    en: {
      title: 'SAP FI and S/4HANA Finance consulting',
      text: 'Hands-on help from someone who supports SAP Finance every day.',
      points: ['Review of FI configuration and closing steps', 'Migration readiness: business partners, chart of accounts mapping and opening balances', 'Support during go-live and the first closes', 'Fixing recurring posting and reconciliation issues'],
    },
    ar: {
      title: 'استشارات SAP FI و S/4HANA Finance',
      text: 'مساعدة عملية من حد بيدعم SAP Finance كل يوم.',
      points: ['مراجعة إعدادات FI وخطوات الإقفال', 'تجهيز نقل البيانات: الشركاء وربط الـ Chart of accounts والأرصدة الافتتاحية', 'دعم وقت التشغيل الفعلي وأول إقفالات', 'حل مشاكل الترحيل والمطابقة المتكررة'],
    },
  },
  {
    id: 'training',
    en: {
      title: 'SAP FI training',
      text: 'Courses and workshops for accountants and new consultants, in Arabic or English.',
      points: ['Structured SAP FI course with practice in a real system', 'Workshops for finance teams on new S/4HANA processes', 'Interview and certification preparation'],
    },
    ar: {
      title: 'تدريب SAP FI',
      text: 'كورسات وورش للمحاسبين والاستشاريين الجدد، بالعربي أو الإنجليزي.',
      points: ['كورس SAP FI منظم مع تطبيق على سيستم حقيقي', 'ورش لفرق المالية على عمليات S/4HANA الجديدة', 'تحضير للمقابلات والشهادات'],
    },
  },
  {
    id: 'analytics',
    en: {
      title: 'Freelance finance analytics',
      text: 'Reports and models that turn finance data into decisions.',
      points: ['Power BI dashboards on finance and SAP data', 'Financial models and budgeting templates', 'Data clean-up before a migration'],
    },
    ar: {
      title: 'تحليلات مالية فري لانس',
      text: 'تقارير ونماذج بتحوّل بيانات المالية لقرارات.',
      points: ['داشبوردات Power BI على بيانات المالية و SAP', 'نماذج مالية وقوالب موازنة', 'تنظيف البيانات قبل نقلها لنظام جديد'],
    },
  },
];
