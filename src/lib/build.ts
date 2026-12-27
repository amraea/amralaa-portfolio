import data from '../data/build-fi.json';
import type { Lang } from '../i18n';

export type BuildStep = (typeof data.steps)[number];
export type BuildTest = (typeof data.tests)[number];
export type BuildPhase = (typeof data.phases)[number];

export const project = data;
export const projectSlug = 'fi';

export const base = (lang: Lang) => (lang === 'ar' ? '/ar/build/' : '/build/');
export const projectHref = (lang: Lang) => `${base(lang)}${projectSlug}/`;
export const phaseHref = (lang: Lang, phase: BuildPhase | string) => `${projectHref(lang)}${typeof phase === 'string' ? phase.toLowerCase() : phase.slug}/`;
export const stepHref = (lang: Lang, step: BuildStep) => `${phaseHref(lang, step.phase)}#${step.id}`;

export const stepsOf = (phaseId: string) => data.steps.filter((step) => step.phase === phaseId);
export const testsOf = (stepId: string) => data.tests.filter((test) => test.step === stepId);
export const coreSteps = data.steps.filter((step) => step.profile === 'core');
export const coreMinutes = coreSteps.reduce((sum, step) => sum + step.minutes, 0);

export const profileLabel = (lang: Lang, profile: string) => {
  const en: Record<string, string> = { core: 'Core', full: 'Full challenge', optional: 'Optional' };
  const ar: Record<string, string> = { core: 'أساسي', full: 'التحدي الكامل', optional: 'اختياري' };
  return (lang === 'ar' ? ar : en)[profile] ?? profile;
};

export const ui = (lang: Lang) => lang === 'ar' ? {
  section: 'تطبيق عملي', hubTitle: 'ابنِ شركة على SAP خطوة بخطوة',
  hubLead: 'مشروعات عملية كاملة تنفذها بنفسك على نظام SAP تدريبي، من إنشاء الشركة حتى إقفال السنة. يتابع الموقع تقدمك خطوة بخطوة حتى تنتهي.',
  projectName: 'مشروع SAP FI الكامل: NTI Instructor Reference Company',
  projectLead: 'أنشئ شركة صناعية وهمية على SAP S/4HANA، وسجّل أحداث سنة 2026 كاملة، ثم طابق الأرصدة. كل خطوة فيها المسار والقيم بالضبط وطريقة التحقق والأخطاء الشائعة.',
  start: 'ابدأ المشروع', continue: 'تابع من حيث توقفت', open: 'افتح المرحلة', phases: 'المراحل', steps: 'خطوات', step: 'خطوة', tests: 'اختبارات', hours: 'ساعة تقريبًا للمسار الأساسي',
  progress: 'تقدمك', of: 'من', done: 'تمت', coreOnly: 'الأساسي فقط', showAll: 'كل الخطوات',
  keys: 'مفاتيحك', data: 'Master data', help: 'حل المشاكل', overview: 'نظرة عامة على المشروع',
  markDone: 'تمت', refLabel: 'الـ Document number أو الكائن', prereq: 'المتطلبات', tcode: 'T-code', path: 'المسار', values: 'القيم',
  existing: 'هل الكائن موجود؟', verify: 'الحفظ والتحقق', evidence: 'الدليل', errors: 'أخطاء شائعة', recovery: 'الإصلاح الآمن',
  minutes: 'دقيقة', day: 'اليوم', testsTitle: 'اختبار في هذه الخطوة', inputs: 'المدخلات', expected: 'النتيجة المتوقعة', check: 'التحقق', duplicate: 'منع التكرار',
  journal: 'القيد المتوقع', debit: 'مدين', credit: 'دائن', account: 'الحساب', text: 'البيان', partner: 'الشريك / الأصل', costObject: 'Cost object', docType: 'Document type', postingDate: 'Posting date', reference: 'المرجع',
  prev: 'المرحلة السابقة', next: 'المرحلة التالية', phase: 'المرحلة',
  saveLocal: 'يُحفظ تقدمك في هذا المتصفح. سجّل الدخول ليُحفظ في حسابك وتكمل من أي جهاز.',
  saveBrowser: 'يُحفظ تقدمك في هذا المتصفح.', saveCloud: 'تقدمك محفوظ في حسابك.', google: 'الدخول بحساب Google', emailBtn: 'أرسل رابط الدخول', emailLabel: 'بريدك الإلكتروني', signout: 'تسجيل الخروج',
  sent: 'افتح بريدك، أرسلنا لك رابط الدخول.', reset: 'مسح تقدمي', resetConfirm: 'هل تريد مسح كل تقدمك في هذا المشروع؟',
  rulesTitle: 'قواعد العمل', rules: [
    'أنشئ الكائنات بمفاتيحك فقط، ولا تعدّل كائنات غيرك أو كائنات الشركات المرجعية.',
    'الجداول المشتركة للعرض وإعادة الاستخدام فقط، ولا تعدلها إلا بموافقة المدرب.',
    'لا تحذف بيانات أو مستندات أبدًا. المستند الخاطئ يُعكس (FB08, AB08, MR8M, إلغاء MIGO) وتسجل الرقمين.',
    'كل ترحيل يدوي يحمل المرجع CP26-<Test ID>. ابحث عنه أولًا حتى لا ترحّل مرتين.',
    'سجّل الـ Baseline (FI-P00-010) قبل أول ترحيل في المشروع.',
  ],
  howTitle: 'كيف يعمل هذا القسم', how: [
    ['افتح المراحل بالترتيب.', 'كل مرحلة تبني على التي قبلها، من الهيكل التنظيمي حتى الاعتماد.'],
    ['علّم كل خطوة تنهيها.', 'اكتب الـ Document number أو الكائن بجوارها، كما في Execution Tracker.'],
    ['ارجع في أي وقت.', 'زر "تابع من حيث توقفت" يأخذك لأول خطوة لم تنتهِ منها.'],
  ],
  keysLead: 'هذه مفاتيح الشركة التدريبية ST00. إذا أعطاك المدرب مفاتيح أخرى، اكتبها هنا وستظهر بدلًا منها في كل الخطوات.',
  keyDefault: 'المفتاح في الدليل', keyYours: 'مفتاحك', area: 'المجال', object: 'الكائن', resetKeys: 'إرجاع المفاتيح الأصلية',
  dataLead: 'الـ Master data التي ستدخلها: الحسابات، والشركاء، والبنوك، والأصول، والـ Account determination. كلها بيانات تدريبية وهمية.',
  helpLead: 'إذا ظهر خطأ: اقرأ الرسالة، وابحث عنها هنا، ونفّذ الإصلاح الآمن، وسجّل كود الخطأ. لا تحذف ولا تعمل Reset.',
  symptom: 'الرسالة أو العرض', cause: 'السبب المعتاد', fix: 'الإصلاح الآمن (الخطوة)', escalate: 'التصعيد إلى', situation: 'الموقف', doIt: 'افعل', never: 'لا تفعل أبدًا', envCodes: 'أكواد مشاكل النظام', code: 'الكود', meaning: 'المعنى',
  liveTitle: 'ماذا حدث في تشغيل حقيقي', liveLead: 'من تنفيذ كامل لنفس المشروع على نظام SAP S/4HANA 2023 تدريبي (بمفاتيح ST00 نفسها المستخدمة في الخطوات). افتحه بعد ما تنفذ الخطوة لتقارن نتيجتك.',
  liveStatus: 'الحالة', liveAction: 'ما تم فعلًا', liveResult: 'النتيجة', liveError: 'رسالة SAP', liveCause: 'السبب', liveFix: 'الإصلاح', liveIssue: 'ملاحظة مفتوحة', liveTip: 'تصحيح للتعليمات', shotCaption: 'لقطة من التشغيل المرجعي (الشركة ST00). أرقامك ستختلف حسب مفاتيحك.', shotAlt: 'لقطة شاشة SAP للخطوة', shotFixTitle: 'إعداد إضافي احتاجه نظام التدريب (ليس جزءا من الدليل)',
  liveRulesTitle: 'دروس من التشغيل الحقيقي', liveRules: [
    'ارجع إلى SAP Easy Access بـ F3 قبل كتابة أي T-code. في شاشات Change View يكون المؤشر في أول خانة، والكتابة بدون تركيز على حقل الأوامر تغيّر البيانات.',
    'بعد أي خطوة عرض فقط، إذا ظهر سؤال Save changes? أجب No.',
    'عند الخروج من FINSC_LEDGER أجب No على الحفظ، إلا إذا غيّرت Company Code الخاص بك فقط.',
    'تنسيق الأرقام قد يكون 1.234.567,89. اكتب المبالغ بدون فواصل آلاف.',
    'اسم الشركة في OX15 حده 30 حرفًا. استخدم Name 2 للباقي.',
    'إذا لم تظهر نافذة Transport Request عند الحفظ، فالعميل لا يسجل التغييرات. أكمل وسجّل ذلك.',
    'أدخل كل حقل على حدة وتأكد منه قبل الحقل التالي، ولا تنقر ثلاث مرات داخل SAP GUI.',
  ],
  commonTitle: 'أخطاء شائعة وحلها',
  fictional: 'كل الأسماء والبنوك والأرقام في هذا المشروع وهمية لأغراض التدريب.',
  companyTitle: 'الشركة', companyFacts: [['الشركة', 'NTI Instructor Reference Company (STC00)'], ['Company Code', 'ST00 · القاهرة · EGP'], ['Chart of accounts', 'SA00'], ['السنة المالية', '2026 · YZ (12 + 4 فترات خاصة)'], ['Controlling Area', 'ST00'], ['Chart of Depreciation', 'CD00']],
} : {
  section: 'Practice', hubTitle: 'Build a company in SAP, step by step',
  hubLead: 'Complete hands-on projects you run yourself in an SAP training system, from creating the company to closing the year. The site tracks your progress step by step until you finish.',
  projectName: 'Full SAP FI project: NTI Instructor Reference Company',
  projectLead: 'Set up a fictional manufacturing company in SAP S/4HANA, record a full year of 2026 business events, then reconcile the balances. Every step gives the path, the exact values, how to verify and the common errors.',
  start: 'Start the project', continue: 'Continue where you left off', open: 'Open phase', phases: 'Phases', steps: 'steps', step: 'step', tests: 'tests', hours: 'hours for the core path, roughly',
  progress: 'Your progress', of: 'of', done: 'done', coreOnly: 'Core only', showAll: 'All steps',
  keys: 'Your keys', data: 'Master data', help: 'Troubleshooting', overview: 'Project overview',
  markDone: 'Done', refLabel: 'Document or object number', prereq: 'Prerequisites', tcode: 'T-code', path: 'Path', values: 'Values',
  existing: 'Existing-object check', verify: 'Save & verify', evidence: 'Evidence', errors: 'Common errors', recovery: 'Safe recovery',
  minutes: 'min', day: 'Day', testsTitle: 'Test in this step', inputs: 'Inputs', expected: 'Expected result', check: 'Check', duplicate: 'Duplicate check',
  journal: 'Expected journal entry', debit: 'Debit', credit: 'Credit', account: 'G/L', text: 'Text', partner: 'Partner / asset', costObject: 'Cost object', docType: 'Doc type', postingDate: 'Posting date', reference: 'Reference',
  prev: 'Previous phase', next: 'Next phase', phase: 'Phase',
  saveLocal: 'Your progress is saved in this browser. Sign in to keep it in your account and continue on any device.',
  saveBrowser: 'Your progress is saved in this browser.', saveCloud: 'Your progress is saved to your account.', google: 'Continue with Google', emailBtn: 'Email me a sign-in link', emailLabel: 'Your email', signout: 'Sign out',
  sent: 'Check your inbox for the sign-in link.', reset: 'Clear my progress', resetConfirm: 'Clear all your progress on this project?',
  rulesTitle: 'Ground rules', rules: [
    'Create objects with your own keys only. Never change another learner’s or a reference company’s objects.',
    'Shared tables are for display and reuse. Change them only with the instructor’s approval.',
    'Never delete data or documents. Reverse a wrong document (FB08, AB08, MR8M, MIGO cancel) and record both numbers.',
    'Every manual posting carries the reference CP26-<Test ID>. Search for it first so you never post twice.',
    'Capture the baseline (FI-P00-010) before the first project posting.',
  ],
  howTitle: 'How this section works', how: [
    ['Open the phases in order.', 'Each phase builds on the one before it, from enterprise structure to sign-off.'],
    ['Tick every step you finish.', 'Write the document or object number next to it, just like the Execution Tracker.'],
    ['Come back any time.', 'The "Continue where you left off" button takes you to the first step you have not finished.'],
  ],
  keysLead: 'These are the keys of the training company ST00. If your instructor gave you different keys, type them here and they replace the originals in every step.',
  keyDefault: 'Key in the guide', keyYours: 'Your key', area: 'Area', object: 'Object', resetKeys: 'Restore the original keys',
  dataLead: 'The master data you will enter: G/L accounts, partners, banks, assets and account determination. All of it is fictional training data.',
  helpLead: 'If an error appears: read the message, find it here, apply the safe fix and record the error code. Never delete or reset.',
  symptom: 'Message / symptom', cause: 'Typical cause', fix: 'Safe fix (step)', escalate: 'Escalate to', situation: 'Situation', doIt: 'Do', never: 'Never', envCodes: 'Environment codes', code: 'Code', meaning: 'Meaning',
  liveTitle: 'What happened in a live run', liveLead: 'From a full run of this same project on an SAP S/4HANA 2023 training system (the same ST00 keys used in the steps). Open it after you do the step and compare your result.',
  liveStatus: 'Status', liveAction: 'What was actually done', liveResult: 'Result', liveError: 'SAP message', liveCause: 'Cause', liveFix: 'Fix', liveIssue: 'Open note', liveTip: 'Correction to the instructions', shotCaption: 'Screenshot from the reference run (company ST00). Your numbers will differ with your keys.', shotAlt: 'SAP screenshot for step', shotFixTitle: 'Extra setting the practice system needed (not part of the guide)',
  liveRulesTitle: 'Lessons from the live run', liveRules: [
    'Press F3 back to SAP Easy Access before typing any T-code. In change views the cursor sits in the first editable cell, and typing without command-field focus overwrites data.',
    'After any display-only check, if SAP asks "Save changes?", answer No.',
    'When you leave FINSC_LEDGER, answer No to saving unless you changed only your own company code.',
    'Decimal notation may be 1.234.567,89. Type amounts without thousand separators.',
    'The company name in OX15 holds 30 characters. Use Name 2 for the rest.',
    'If no transport request dialog appears when you save, the client does not record changes. Continue and note it.',
    'Enter one field at a time and check it before the next one. Never triple-click inside SAP GUI.',
  ],
  commonTitle: 'Common errors and fixes',
  fictional: 'All names, banks and numbers in this project are fictional and for training only.',
  companyTitle: 'The company', companyFacts: [['Company', 'NTI Instructor Reference Company (STC00)'], ['Company code', 'ST00 · Cairo · EGP'], ['Chart of accounts', 'SA00'], ['Fiscal year', '2026 · YZ (12 + 4 special periods)'], ['Controlling area', 'ST00'], ['Chart of depreciation', 'CD00']],
};

import { existsSync } from 'node:fs';
import { join } from 'node:path';
import shotSizes from '../data/build-fi-shots.json';

const SHOT_EXT = ['webp', 'png', 'jpg', 'jpeg'];
export interface StepShot { src: string; width?: number; height?: number }
/** Screenshot for a step: public/build/fi/shots/<STEP-ID>.<ext>. Files added later from the admin panel show without a size entry. */
export function shotOf(id: string): StepShot | undefined {
  for (const ext of SHOT_EXT) {
    if (existsSync(join(process.cwd(), 'public/build/fi/shots', `${id}.${ext}`))) {
      const size = (shotSizes as Record<string, number[]>)[id];
      return { src: `/build/fi/shots/${id}.${ext}`, width: ext === 'webp' ? size?.[0] : undefined, height: ext === 'webp' ? size?.[1] : undefined };
    }
  }
  return undefined;
}

import extraShots from '../data/build-fi-shots-extra.json';

export interface StepShotItem extends StepShot { caption?: string; fix: boolean }
type ExtraShot = { file: string; w: number; h: number; kind: 'step' | 'fix'; en: string; ar: string };
/**
 * All screenshots for a step: the per-step captions list (src/data/build-fi-shots-extra.json)
 * when it has the step, otherwise the single <STEP-ID> file. "fix" shots are extra settings
 * the practice system needed that are not part of the guide.
 */
export function shotsOf(id: string, lang: 'en' | 'ar'): StepShotItem[] {
  const list = (extraShots as Record<string, ExtraShot[]>)[id];
  if (list?.length) {
    return list.map((x) => ({ src: `/build/fi/shots/${x.file}`, width: x.w, height: x.h, caption: lang === 'ar' ? x.ar : x.en, fix: x.kind === 'fix' }));
  }
  const one = shotOf(id);
  return one ? [{ ...one, fix: false }] : [];
}
