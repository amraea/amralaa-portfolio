import { categorySlug } from './reading';
import type { Lang } from '../i18n';

/** Plain descriptions for each blog topic hub page (EN + AR). */
export const categoryInfo: Record<string, { en: string; ar: string }> = {
  'SAP FI': {
    en: 'SAP Financial Accounting in practice: general ledger, payables, receivables, assets, banks and closing.',
    ar: 'المحاسبة المالية في SAP عمليًا: الـ General Ledger والموردون والعملاء والأصول والبنوك والإقفال.',
  },
  'SAP CO': {
    en: 'SAP Controlling: cost centers, internal orders, product costing, profitability and how CO meets FI.',
    ar: 'المحاسبة الإدارية في SAP: الـ Cost centers والـ Internal orders وتكاليف المنتجات والربحية وعلاقة CO بـ FI.',
  },
  'S/4HANA Finance': {
    en: 'What changed in S/4HANA Finance: the Universal Journal, new assets, business partner, Fiori and AI assistants.',
    ar: 'ما الذي تغيّر في S/4HANA المالية: Universal Journal والأصول الجديدة و Business Partner و Fiori ومساعدات الذكاء الاصطناعي.',
  },
  'Finance & Controlling': {
    en: 'Finance and controlling topics that sit between accounting rules and the SAP system.',
    ar: 'موضوعات المالية والتكاليف التي تقع بين قواعد المحاسبة ونظام SAP.',
  },
  'Data & Analytics': {
    en: 'Finance data, reporting tools and analytics: Power BI, data quality and turning SAP data into decisions.',
    ar: 'بيانات المالية وأدوات التقارير والتحليلات: Power BI وجودة البيانات وتحويل بيانات SAP إلى قرارات.',
  },
  'Career & Learning': {
    en: 'Building a career in SAP finance: learning paths, certification, interviews and the move from accounting to consulting.',
    ar: 'بناء مسار مهني في مالية SAP: طرق التعلم والشهادات والمقابلات والانتقال من المحاسبة إلى الاستشارات.',
  },
  'ERP & SAP': {
    en: 'ERP systems explained for finance people: what an ERP does, how SAP is organised and how projects run.',
    ar: 'أنظمة ERP مشروحة لأهل المالية: ماذا يفعل نظام ERP، وكيف ينتظم SAP، وكيف تُدار مشروعات التطبيق.',
  },
  'Egyptian Accounting Standards': {
    en: 'Egyptian Accounting Standards (EAS) and local rules that shape how companies in Egypt record and report.',
    ar: 'معايير المحاسبة المصرية والقواعد المحلية التي تحدد كيف تسجّل الشركات في مصر عملياتها وتعرضها.',
  },
  IFRS: {
    en: 'International Financial Reporting Standards in plain language, including new standards and their effective dates.',
    ar: 'المعايير الدولية لإعداد التقارير المالية بلغة بسيطة، ومنها المعايير الجديدة ومواعيد تطبيقها.',
  },
  'Cost & Industrial Accounting': {
    en: 'Cost and manufacturing accounting: standard costing, variances, overheads and inventory valuation.',
    ar: 'محاسبة التكاليف والمحاسبة الصناعية: التكاليف المعيارية والانحرافات والتكاليف غير المباشرة وتقييم المخزون.',
  },
  'Commercial Accounting': {
    en: 'Accounting for trading companies: purchases, sales, inventory, VAT and e-invoicing.',
    ar: 'المحاسبة في الشركات التجارية: المشتريات والمبيعات والمخزون وضريبة القيمة المضافة والفاتورة الإلكترونية.',
  },
  'Digital Transformation': {
    en: 'Digital transformation in finance: automation, AI, cloud ERP and how finance teams change the way they work.',
    ar: 'التحول الرقمي في المالية: الأتمتة والذكاء الاصطناعي و ERP السحابي وكيف تغيّر فرق المالية طريقة عملها.',
  },
  'Financial Reporting': {
    en: 'Preparing and presenting financial statements, disclosures and management reports that people can trust.',
    ar: 'إعداد القوائم المالية والإفصاحات وتقارير الإدارة وعرضها بطريقة يثق بها القارئ.',
  },
  'Financial Analysis': {
    en: 'Financial analysis that improves performance: ratios, working capital, cash flow and reading the numbers behind them.',
    ar: 'تحليل مالي يرفع الكفاءة: النسب ورأس المال العامل والتدفقات النقدية وقراءة الأرقام التي وراءها.',
  },
};

export const categoryDescription = (category: string, lang: Lang) =>
  categoryInfo[category]?.[lang] ?? '';

export const categoryPath = (category: string, lang: Lang) =>
  `${lang === 'ar' ? '/ar' : ''}/blog/topic/${categorySlug(category)}/`;
