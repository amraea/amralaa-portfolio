import {testsOf, type BuildStep} from './build';
import type {Lang} from '../i18n';

const carries = new Set(['FI-P15-021','FI-P19-006','FI-P19-007']);
const model = new Set(['FI-P08-005','FI-P18-001','FI-P19-008','FI-P20-008','FI-P20-009']);
const reports = new Set(['FI-P06-004','FI-P08-001','FI-P08-006','FI-P12-008','FI-P13-009','FI-P14-007','FI-P16-009','FI-P18-007','FI-P20-001','FI-P20-002','FI-P20-003','FI-P20-004','FI-P20-005','FI-P20-006','FI-P20-007','FI-P20-010']);
export const practiceLearningImpact = (step:BuildStep,lang:Lang):[string,string[]] => {
 const ar=lang==='ar';
 const postingTests=testsOf(step.id).filter(t=>t.lines.length>0).map(t=>t.id);
 if(carries.has(step.id)) return [ar?'الـ Balance carryforward بيأثر على افتتاح السنة حسب التصميم؛ مش قيد بيع أو مصروف جديد. قارن رصيد الافتتاح بالإقفال على نفس الـ Ledger والعملة.':'Carryforward changes the opening-balance state per design; it is not a new sale or expense. Compare the opening and closing balances for the same ledger and currency.',[]];
 if(model.has(step.id)) return [ar?'الخطوة تخطيط أو اختبار أو عرض في نطاقها الحالي؛ ما تعتبرهاش إثبات لترحيل أو تسوية فعلية. طابق المستند الفعلي عند وجود تشغيل منفصل معتمد.':'In this step’s current scope, this is a plan, test or display. Do not treat it as posting or clearing evidence. Reconcile any separately authorized executed document.',[]];
 if(reports.has(step.id)) return [ar?'دي خطوة تحقق ودليل؛ فتح التقرير أو توثيقه ما بيعملش قيد جديد. راجع الفترة والعملة والنطاق قبل تفسير أي فرق.':'This is a verification or evidence step. Displaying or documenting results creates no new entry; check period, currency and scope before interpreting a difference.',[]];
 if(step.id==='FI-P14-003') return [ar?'الـ Payment proposal لا يرحّل؛ تشغيل دفع معتمد ممكن يرحّل ويسوّي بنود المورد. أثبت الفرق من لوج الـ Proposal ومستند التسوية.':'A payment proposal is not a posting; an authorized payment run can post and clear supplier items. Distinguish the proposal log from the clearing document.',[]];
 if(postingTests.length) return [ar?'في المرجع فيه أثر محاسبي متوقع للاختبارات دي عند تحقق حدث الترحيل. راجع جدول المدين والدائن أدناه واربطه بالمستند، وما تعتبرش وجود اختبار إثبات تنفيذ.':'The reference lists expected accounting entries for these tests when the posting event occurs. Check the debit/credit table and document evidence below; a listed test does not prove execution.',postingTests];
 return [ar?'الإعداد أو إنشاء البيانات أو التنفيذ الإداري في الخطوة دي مش قيد مالي مباشر. الأثر المحتمل يظهر عند تطبيقه على معاملة لاحقة، مش بمجرد الحفظ.':'The setup, master-data change, or administrative action here is not itself an FI journal. Its effect is observed in a later applicable transaction, not merely by saving.',[]];
};
