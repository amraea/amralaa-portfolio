import type { MarkdownInstance } from 'astro';
export type Locale = 'en' | 'ar';
type TopicLink = [string, string, string]; // canonical course/slug, English text, Arabic text
export type Day = {
  n: string; title: [string,string]; hours: [number,number,number];
  links: TopicLink[]; labs: string[]; advanced: string;
};
const foundation = (slug: string, en: string, ar: string): TopicLink => ['sap-fi-foundations/'+slug,en,ar];
const subledger = (slug: string, en: string, ar: string): TopicLink => ['sap-fi-subledgers-and-closing/'+slug,en,ar];
export const days: Day[] = [
 {n:'01',title:['FI basics and the accounting cycle','أساسيات FI والدورة المحاسبية'],hours:[2,2,1],links:[foundation('what-is-sap-fi','SAP FI and business processes','المحاسبة المالية وإجراءات الأعمال'),foundation('navigating-s4hana','Navigation','التنقّل'),foundation('accounting-refresher','Accounting refresher','مراجعة المحاسبة')],labs:['00'],advanced:''},
 {n:'02',title:['Enterprise structure and reporting dimensions','الهيكل التنظيمي وأبعاد التقارير'],hours:[2,2,1],links:[foundation('fi-enterprise-structure','Company structure workshop','ورشة هيكل الشركة')],labs:['01','05'],advanced:''},
 {n:'03',title:['Global settings and posting controls','الإعدادات العامة وضوابط الترحيل'],hours:[3,2,1],links:[foundation('fiscal-year-and-posting-periods','Fiscal years and periods','السنوات والفترات'),foundation('ledgers-and-universal-journal','Ledgers and Universal Journal','الـ Ledgers وUniversal Journal'),foundation('field-status','Field status','Field status'),foundation('document-types-and-number-ranges','Document numbering','ترقيم المستندات'),foundation('posting-keys','Posting keys','Posting keys'),foundation('currencies-and-exchange-rates','Currencies','العملات')],labs:['02','03'],advanced:'L01 · L02'},
 {n:'04',title:['G/L master data • Part 1','بيانات الـ General Ledger • الجزء الأول'],hours:[2,2,1],links:[foundation('chart-of-accounts','Chart of accounts','Chart of accounts'),foundation('gl-account-groups','Account groups','Account groups'),foundation('creating-gl-accounts','Account design workshop','ورشة تصميم الحسابات'),foundation('reconciliation-and-open-items','Reconciliation and open items','التسوية والـ Open items')],labs:['04','05','06'],advanced:''},
 {n:'05',title:['Revision: design and posting checks','مراجعة: التصميم وفحوص الترحيل'],hours:[1,2,1],links:[],labs:['00','02','06'],advanced:''},
 {n:'06',title:['G/L accounting • Part 2','الـ General Ledger • الجزء الثاني'],hours:[3,3,1],links:[subledger('document-splitting','Document splitting','Document splitting'),foundation('park-and-post','Park and post','الـ Parking والترحيل'),foundation('recurring-entries','Recurring entries','القيود الدورية'),foundation('reversals','Reversals','العكس')],labs:['03','08','19'],advanced:'L02'},
 {n:'07',title:['VAT and tax configuration','ضريبة القيمة المضافة وإعداداتها'],hours:[2,3,1],links:[],labs:['07'],advanced:'L01'},
 {n:'08',title:['Extended withholding tax','Withholding tax'],hours:[3,3,1],links:[],labs:[],advanced:'L01'},
 {n:'09',title:['Business Partner, Accounts Payable and payments','Business Partner والحسابات الدائنة والدفع'],hours:[3,3,1],links:[subledger('business-partner','Business Partner and CVI','Business Partner وCVI'),subledger('vendor-invoices','Supplier invoices','فواتير الموردين'),subledger('vendor-down-payments','Supplier advances','الدفعات المقدمة'),subledger('outgoing-payments','Outgoing payments','المدفوعات')],labs:['09','10','11','12','14'],advanced:'L02'},
 {n:'10',title:['Revision: G/L, tax and AP','مراجعة: الـ General Ledger والضرائب والموردون'],hours:[1,3,1],links:[],labs:['07','08','12'],advanced:'L01 · L02'},
 {n:'11',title:['Accounts Receivable, collection and dunning','العملاء والتحصيل والـ Dunning'],hours:[3,3,1],links:[subledger('customer-invoices','Customer invoices','فواتير العملاء'),subledger('incoming-payments','Incoming payments','التحصيل'),subledger('dunning','Dunning','Dunning')],labs:['13'],advanced:'L02'},
 {n:'12',title:['Banks, statements and reconciliation','البنوك وكشوف الحساب والمطابقة'],hours:[3,3,1],links:[subledger('house-banks','House banks','بنوك الشركة'),subledger('bank-statements','Bank statements','الكشوف البنكية')],labs:['11','14'],advanced:'L03'},
 {n:'13',title:['Cash, liquidity and treasury risk','النقدية والسيولة ومخاطر الخزانة'],hours:[3,2,1],links:[],labs:['14'],advanced:'L03'},
 {n:'14',title:['Investment management and settlement','إدارة الاستثمارات والتسوية'],hours:[2,3,1],links:[subledger('asset-accounting-setup','Asset Accounting setup','إعداد الـ Asset Accounting'),subledger('asset-acquisition','Asset acquisition','اقتناء الأصول')],labs:['15','16'],advanced:'L03'},
 {n:'15',title:['Revision and midterm practice','المراجعة وتدريب منتصف المسار'],hours:[1,3,1],links:[],labs:['12','13','14','16'],advanced:'L03'},
 {n:'16',title:['FI–MM: procurement, inventory and GR/IR','تكامل FI–MM: الشراء والمخزون وGR/IR'],hours:[3,3,1],links:[subledger('fi-mm-integration','FI–MM integration workshop','ورشة تكامل FI–MM')],labs:['17','18'],advanced:'L04'},
 {n:'17',title:['FI–SD and FI–CO: revenue, cost and margin','تكامل FI–SD وFI–CO: الإيراد والتكلفة والهامش'],hours:[3,3,1],links:[subledger('fi-sd-integration','FI–SD and FI–CO workshop','ورشة FI–SD وFI–CO')],labs:['05','20'],advanced:'L04'},
 {n:'18',title:['Asset Accounting configuration','تهيئة الـ Asset Accounting'],hours:[3,3,1],links:[subledger('asset-accounting-setup','Asset Accounting setup','إعداد الـ Asset Accounting')],labs:['15'],advanced:'L01'},
 {n:'19',title:['Asset lifecycle, valuation and closing','دورة حياة الأصل والتقييم والإقفال'],hours:[3,4,1],links:[subledger('asset-acquisition','Asset acquisition','اقتناء الأصول'),subledger('depreciation-and-asset-year-end','Depreciation and asset year-end','الإهلاك وإقفال الأصول')],labs:['16','19','20'],advanced:'L01 · L05'},
 {n:'20',title:['Close, report and deliver the implementation','الإقفال والتقارير وتسليم المشروع'],hours:[5,6,2],links:[subledger('month-end-close','Month-end close','إقفال الشهر'),subledger('year-end-close','Year-end close','إقفال السنة'),subledger('opening-balances','Opening balances','الأرصدة الافتتاحية')],labs:['19','20'],advanced:'L04 · L05'}
];
const pages = import.meta.glob<MarkdownInstance<Record<string, never>>>('../content/fi-workshops/*/*.md', {eager:true});
export const workshop = (locale: Locale, n: string) => pages[`../content/fi-workshops/${locale}/${n}.md`];
export const publicWorkshop = (n: string) => !!workshop('en',n) && !!workshop('ar',n);
export const workshopPaths = () => days.filter(d => publicWorkshop(d.n)).map(day => ({params:{day:day.n}}));

/* V1.2.1: course landing data. Totals are computed from `days`, so they stay in step with the curriculum. */
export type Week = { n: number; title: [string,string]; goal: [string,string]; tone: 'blue'|'teal'|'amber'|'violet' };
export const weeks: Week[] = [
  {n:1,tone:'blue',title:['Foundations and G/L design','الأساسيات وتصميم الـ General Ledger'],goal:['Accounting basics, enterprise structure, global settings and the G/L master data that every posting depends on.','أساسيات المحاسبة والهيكل التنظيمي والإعدادات العامة وبيانات الـ General Ledger التي يعتمد عليها كل قيد.']},
  {n:2,tone:'teal',title:['G/L operations, tax and payables','عمليات الـ General Ledger والضرائب والموردون'],goal:['Document splitting, recurring entries, VAT, withholding tax, Business Partner and the supplier payment cycle.','الـ Document splitting والقيود الدورية وضريبة القيمة المضافة والخصم من المنبع والـ Business partner ودورة سداد الموردين.']},
  {n:3,tone:'amber',title:['Receivables, bank and treasury','العملاء والبنوك والخزانة'],goal:['Customer invoicing and collection, bank statements and reconciliation, liquidity, investments and a midterm review.','فواتير العملاء والتحصيل وكشوف البنوك والمطابقة والسيولة والاستثمارات، ثم مراجعة منتصف المسار.']},
  {n:4,tone:'violet',title:['Integration, assets, close and handover','التكامل والأصول والإقفال والتسليم'],goal:['FI–MM and FI–SD integration, Asset Accounting from configuration to year-end, financial close and the project handover.','تكامل FI مع MM وSD، والـ Asset Accounting من الإعداد حتى نهاية السنة، والإقفال المالي وتسليم المشروع.']},
];
export const weekDays = (n: number) => days.slice((n-1)*5, n*5);
export const sumHours = (list: Day[]) => list.reduce((t, d) => [t[0]+d.hours[0], t[1]+d.hours[1], t[2]+d.hours[2]] as [number,number,number], [0,0,0] as [number,number,number]);
export const pathTotals = () => { const h = sumHours(days); return {study:h[0], practice:h[1], review:h[2], all:h[0]+h[1]+h[2]}; };
/** Where a day card or a "continue" button should send the learner first. */
export const dayHref = (locale: Locale, d: Day) => {
  const base = locale === 'ar' ? '/ar' : '';
  if (publicWorkshop(d.n)) return `${base}/learn/fi-study-path/${d.n}/`;
  if (d.links.length) return `${base}/learn/${d.links[0][0]}/`;
  return `${base}/learn/fi-study-path/#day-${d.n}`;
};
/** Days of the 20-day course that use a given original lesson (course/slug). */
export const daysForLesson = (slug: string) => days.filter(d => d.links.some(([s]) => s === slug)).map(d => d.n);
export const FI_PATH_PROGRESS = 'fi-study-path';
