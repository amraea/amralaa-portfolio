/**
 * Points an article to the question-bank topic it is closest to, so readers can test themselves.
 * Topic refs match public.topics.ref in Supabase (see the question bank seed). Only the topic is
 * linked; questions and answers stay in the database behind sign-in.
 */
type Rule = { ref: string; en: string; ar: string; match: RegExp };

const RULES: Rule[] = [
  { ref: 'DSP', en: 'Document Splitting', ar: 'Document Splitting (الـ Document splitting)', match: /document split|splitting/i },
  { ref: 'BP', en: 'Business Partner (BP)', ar: 'Business Partner (BP)', match: /business partner|\bcvi\b/i },
  { ref: 'AAT', en: 'Asset Transactions & Depreciation', ar: 'حركات الأصول والإهلاك', match: /depreciat|asset (acquisition|retirement|transfer)|\bauc\b/i },
  { ref: 'AAS', en: 'Asset Accounting Setup', ar: 'إعداد الـ Asset Accounting', match: /asset accounting|fixed asset|\bassets?\b/i },
  { ref: 'YEC', en: 'Year-End Close & Financial Statements', ar: 'إقفال نهاية السنة والقوائم المالية', match: /year[- ]end|financial statement|carry forward/i },
  { ref: 'MEC', en: 'Month-End Close', ar: 'إقفال نهاية الشهر', match: /month[- ]end|period[- ]end|financial clos|closing|\bclose\b|accrual/i },
  { ref: 'UJ', en: 'Universal Journal (ACDOCA) & Ledgers', ar: 'Universal Journal (ACDOCA) و Ledgers', match: /universal journal|acdoca|ledger|extension ledger/i },
  { ref: 'OPB', en: 'Opening Balances & Data Migration', ar: 'الأرصدة الافتتاحية ونقل البيانات', match: /migration|opening balance|data load|brownfield|greenfield/i },
  { ref: 'BANK', en: 'Bank Accounting', ar: 'المحاسبة البنكية', match: /bank|cash management|treasury|payment run|f110/i },
  { ref: 'AR', en: 'Accounts Receivable (AR)', ar: 'الحسابات المدينة (AR)', match: /receivable|\bar\b|dispute|collection|dunning|customer/i },
  { ref: 'AP', en: 'Accounts Payable (AP)', ar: 'الحسابات الدائنة (AP)', match: /payable|\bap\b|supplier|vendor invoice|e-invoic/i },
  { ref: 'P2P', en: 'P2P & MM-FI Integration', ar: 'دورة P2P وتكامل MM مع FI', match: /procure|purchase order|\bp2p\b|gr\/ir|goods receipt|inventory/i },
  { ref: 'CUR', en: 'Currencies & Exchange Rates', ar: 'العملات وأسعار الصرف', match: /currenc|exchange rate|foreign/i },
  { ref: 'COA', en: 'Chart of Accounts & G/L Master Data', ar: 'الـ Chart of accounts وبيانات G/L الرئيسية', match: /chart of accounts|g\/l account|cost element|master data/i },
  { ref: 'TOL', en: 'Tolerance Groups & Posting Limits', ar: 'Tolerance Groups وحدود الترحيل', match: /tolerance|segregation of duties|approval/i },
  { ref: 'FIORI', en: 'SAP Fiori & Navigation', ar: 'SAP Fiori والتنقل في النظام', match: /fiori|sap gui|user interface/i },
  { ref: 'FICO', en: 'FI vs CO', ar: 'الفرق بين FI و CO', match: /\bco-?pa\b|controlling|profit cent|cost cent|product cost|actual costing|margin analysis/i },
  { ref: 'ERP', en: 'ERP & SAP S/4HANA', ar: 'ERP و SAP S/4HANA', match: /s\/4hana|\becc\b|\berp\b|clean core|rise|cloud erp|sap/i },
];

export const practiceTopic = (post: { data: { title: string; description: string; tags: string[]; category: string } }) => {
  const text = [post.data.title, post.data.tags.join(' '), post.data.description].join(' ');
  return RULES.find((rule) => rule.match.test(text)) ?? null;
};
