/**
 * FICO interview questions: types, labels and the card markup shared by the
 * static page (rendered at build time) and the browser (rendered again when
 * the admin has edited the questions in Supabase).
 */

export type IvLang = 'en' | 'ar';
export type IvLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type IvKind = 'technical' | 'scenario' | 'behavioral';
export type IvTopic =
  | 'basics' | 'org' | 'gl' | 'ap' | 'ar' | 'aa' | 'bank' | 'tax' | 'co' | 'costing'
  | 'integration' | 's4' | 'migration' | 'close' | 'reporting' | 'project' | 'soft' | 'ai';
export type IvStatus = 'known' | 'review';

interface Pair { en: string; ar: string }

/** One question as kept in src/data/interview/*.json. */
export interface IvItem {
  ref: string;
  level: IvLevel;
  topic: IvTopic;
  kind: IvKind;
  q: Pair;
  a: Pair;
  wants: Pair;
  mistake: Pair;
  /** Lesson file name under src/content/lessons, when a lesson on the site covers it. */
  lesson?: string;
}

/** Same question as a row of public.interview_questions. */
export interface IvRow {
  id?: number;
  ref: string;
  level: number;
  topic: string;
  kind: string;
  question_en: string; question_ar: string;
  answer_en: string; answer_ar: string;
  wants_en: string; wants_ar: string;
  mistake_en: string; mistake_ar: string;
  lesson: string | null;
  sort: number;
  published: boolean;
}

export const ivLevels: IvLevel[] = [1, 2, 3, 4, 5, 6];
export const ivTopics: IvTopic[] = ['basics', 'org', 'gl', 'ap', 'ar', 'aa', 'bank', 'tax', 'co', 'costing', 'integration', 's4', 'migration', 'close', 'reporting', 'project', 'soft', 'ai'];
export const ivKinds: IvKind[] = ['technical', 'scenario', 'behavioral'];

const levelNames: Record<IvLang, Record<IvLevel, string>> = {
  en: { 1: 'Fresh graduate', 2: 'Junior consultant / key user', 3: 'Consultant', 4: 'Senior consultant', 5: 'Lead / solution architect', 6: 'FICO manager' },
  ar: { 1: 'حديث التخرج', 2: 'استشاري مبتدئ / Key user', 3: 'استشاري', 4: 'استشاري أول', 5: 'Lead / Solution architect', 6: 'مدير FICO' },
};
const levelNotes: Record<IvLang, Record<IvLevel, string>> = {
  en: {
    1: 'Accounting basics, what SAP is and how a company is set up.',
    2: 'Daily FI work: postings, invoices, payments and the standard reports.',
    3: 'Configuration across FI and CO, and solving real problems.',
    4: 'Integration, S/4HANA Finance, costing and leading a workstream.',
    5: 'Solution design, migration, project method and tough decisions.',
    6: 'Running a finance programme, the team and the business side.',
  },
  ar: {
    1: 'أساسيات المحاسبة، وما هو SAP، وكيف يتم إعداد الشركة.',
    2: 'العمل اليومي في FI: القيود والفواتير والمدفوعات والتقارير الأساسية.',
    3: 'الإعدادات في FI وCO، وحل المشكلات الحقيقية.',
    4: 'التكامل، وS/4HANA Finance، والتكاليف، وقيادة جزء من المشروع.',
    5: 'تصميم الحل، ونقل البيانات، ومنهجية المشروع، والقرارات الصعبة.',
    6: 'إدارة برنامج مالي كامل، والفريق، والجانب الإداري مع الأعمال.',
  },
};
const topicNames: Record<IvLang, Record<IvTopic, string>> = {
  en: {
    basics: 'Accounting and SAP basics', org: 'Enterprise structure', gl: 'General Ledger', ap: 'Accounts Payable', ar: 'Accounts Receivable',
    aa: 'Asset Accounting', bank: 'Bank and cash', tax: 'Tax', co: 'Controlling', costing: 'Product costing and CO-PA',
    integration: 'Integration with MM, SD and PP', s4: 'S/4HANA Finance', migration: 'Data migration', close: 'Period-end close',
    reporting: 'Reporting and consolidation', project: 'Projects and methodology', soft: 'Soft skills and leadership', ai: 'AI and Joule',
  },
  ar: {
    basics: 'أساسيات المحاسبة وSAP', org: 'الهيكل التنظيمي', gl: 'General Ledger (GL)', ap: 'الموردون (AP)', ar: 'العملاء (AR)',
    aa: 'الأصول الثابتة (AA)', bank: 'البنوك والنقدية', tax: 'الضرائب', co: 'محاسبة التكاليف (CO)', costing: 'تكلفة المنتج وCO-PA',
    integration: 'التكامل مع MM وSD وPP', s4: 'S/4HANA Finance', migration: 'نقل البيانات', close: 'الإقفال الشهري والسنوي',
    reporting: 'التقارير والتجميع', project: 'المشاريع والمنهجية', soft: 'المهارات الشخصية والقيادة', ai: 'الذكاء الاصطناعي وJoule',
  },
};
const kindNames: Record<IvLang, Record<IvKind, string>> = {
  en: { technical: 'Technical', scenario: 'Scenario', behavioral: 'Behavioral' },
  ar: { technical: 'تقني', scenario: 'سيناريو', behavioral: 'سلوكي' },
};

export const levelName = (lang: IvLang, level: number) => levelNames[lang][level as IvLevel] ?? `L${level}`;
export const levelNote = (lang: IvLang, level: number) => levelNotes[lang][level as IvLevel] ?? '';
export const topicName = (lang: IvLang, topic: string) => topicNames[lang][topic as IvTopic] ?? topic;
export const kindName = (lang: IvLang, kind: string) => kindNames[lang][kind as IvKind] ?? kind;

const strings = {
  en: {
    title: 'SAP FICO interview questions',
    seoTitle: 'SAP FICO Interview Questions and Answers',
    seoDescription: (n: number) => `${n} SAP FICO interview questions with model answers, from fresh graduate to FICO manager. Each one shows what the interviewer listens for and a common mistake.`,
    intro: 'Questions you can expect in a FICO interview, from your first job to a FICO manager role. Each one has a model answer, what the interviewer listens for, and a common mistake.',
    level: 'Level', allLevels: 'All levels', topic: 'Topic', allTopics: 'All topics', kind: 'Type', allKinds: 'All types',
    show: 'Show', showAll: 'All questions', showNew: 'Not marked yet', showKnown: 'I know these', showReview: 'To review',
    search: 'Search the questions', count: (n: number, total: number) => `${n} of ${total} questions`,
    answer: 'Model answer', wants: 'What the interviewer listens for', mistake: 'Common mistake', lesson: 'Related lesson',
    know: 'I know this', review: 'Review later', clear: 'Clear mark',
    progressTitle: 'Your progress', progressLocal: 'Saved on this device. Sign in to keep it on any device.', progressCloud: 'Saved to your account.',
    known: 'known', toReview: 'to review',
    cardsBtn: 'Flashcards', listBtn: 'List', cardsIntro: 'Think of your answer, then show the model answer and rate yourself.',
    reveal: 'Show the answer', gotIt: 'I knew it', notYet: 'Not yet', next: 'Next', prev: 'Previous', shuffle: 'Shuffle',
    cardOf: (i: number, n: number) => `Card ${i} of ${n}`, noCards: 'No questions match these filters.',
    done: (k: number, r: number) => `Round finished: ${k} known, ${r} to review.`, again: 'Start again',
    openAll: 'Open all answers', closeAll: 'Close all answers', signIn: 'Sign in',
  },
  ar: {
    title: 'أسئلة المقابلات الوظيفية في SAP FICO',
    seoTitle: 'أسئلة وإجابات مقابلات SAP FICO',
    seoDescription: (n: number) => `${n} سؤالًا من أسئلة مقابلات SAP FICO بإجابات نموذجية، من حديث التخرج حتى مدير FICO. لكل سؤال ما يريد المحاور سماعه وخطأ شائع.`,
    intro: 'أسئلة متوقعة في مقابلة عمل FICO، من أول وظيفة حتى منصب مدير FICO. لكل سؤال إجابة نموذجية، وما يريد المحاور سماعه، وخطأ شائع.',
    level: 'المستوى', allLevels: 'كل المستويات', topic: 'الموضوع', allTopics: 'كل الموضوعات', kind: 'النوع', allKinds: 'كل الأنواع',
    show: 'عرض', showAll: 'كل الأسئلة', showNew: 'لم تُحدَّد بعد', showKnown: 'أعرفها', showReview: 'للمراجعة',
    search: 'ابحث في الأسئلة', count: (n: number, total: number) => `${n} من ${total} سؤال`,
    answer: 'الإجابة النموذجية', wants: 'ما يريد المحاور سماعه', mistake: 'خطأ شائع', lesson: 'الدرس المرتبط',
    know: 'أعرفها', review: 'أراجعها لاحقًا', clear: 'إزالة العلامة',
    progressTitle: 'تقدمك', progressLocal: 'محفوظ على هذا الجهاز. سجّل الدخول لحفظه على أي جهاز.', progressCloud: 'محفوظ في حسابك.',
    known: 'أعرفها', toReview: 'للمراجعة',
    cardsBtn: 'الكروت', listBtn: 'القائمة', cardsIntro: 'فكّر في إجابتك، ثم اعرض الإجابة النموذجية وقيّم نفسك.',
    reveal: 'اعرض الإجابة', gotIt: 'كنت أعرفها', notYet: 'ليس بعد', next: 'التالي', prev: 'السابق', shuffle: 'ترتيب عشوائي',
    cardOf: (i: number, n: number) => `الكارت ${i} من ${n}`, noCards: 'لا توجد أسئلة تطابق هذه الاختيارات.',
    done: (k: number, r: number) => `انتهت الجولة: ${k} أعرفها، و${r} للمراجعة.`, again: 'ابدأ من جديد',
    openAll: 'افتح كل الإجابات', closeAll: 'أغلق كل الإجابات', signIn: 'تسجيل الدخول',
  },
};
export const ivText = (lang: IvLang) => strings[lang];

const adminStrings = {
  en: {
    empty: 'The interview bank in the database is empty, so the site shows the built-in questions. Add them to the database to edit them here.',
    seed: (n: number) => `Add the ${n} built-in questions`, seeded: (n: number) => `${n} questions added. Questions that were already there were kept as they are.`,
    needTable: 'The interview tables are not in the database yet. Run the SQL file once in Supabase, then reload this page.',
    count: (shown: number, all: number) => `${shown} of ${all} questions`, filterText: 'Search',
    ref: 'Reference', level: 'Level', topic: 'Topic', kind: 'Type', question: 'Question', published: 'Published', hidden: 'Hidden',
    qEn: 'Question (English)', qAr: 'Question (Arabic)', aEn: 'Model answer (English)', aAr: 'Model answer (Arabic)',
    wEn: 'What the interviewer listens for (English)', wAr: 'What the interviewer listens for (Arabic)',
    mEn: 'Common mistake (English)', mAr: 'Common mistake (Arabic)', lesson: 'Lesson file name (optional)', sort: 'Order',
    publishedBox: 'Show on the site', newQ: 'New interview question', exportName: 'interview-questions',
    importDone: (n: number) => `${n} questions imported or updated.`, importErrors: 'These lines were skipped:',
  },
  ar: {
    empty: 'بنك أسئلة المقابلات في قاعدة البيانات فارغ، لذلك يعرض الموقع الأسئلة المدمجة. أضفها إلى قاعدة البيانات لتعدّلها من هنا.',
    seed: (n: number) => `أضف الأسئلة المدمجة (${n} سؤال)`, seeded: (n: number) => `تمت إضافة ${n} سؤال. الأسئلة الموجودة من قبل بقيت كما هي.`,
    needTable: 'جداول المقابلات غير موجودة في قاعدة البيانات بعد. شغّل ملف SQL مرة واحدة في Supabase ثم أعد تحميل الصفحة.',
    count: (shown: number, all: number) => `${shown} من ${all} سؤال`, filterText: 'بحث',
    ref: 'المرجع', level: 'المستوى', topic: 'الموضوع', kind: 'النوع', question: 'السؤال', published: 'منشور', hidden: 'مخفي',
    qEn: 'السؤال (إنجليزي)', qAr: 'السؤال (عربي)', aEn: 'الإجابة النموذجية (إنجليزي)', aAr: 'الإجابة النموذجية (عربي)',
    wEn: 'ما يريد المحاور سماعه (إنجليزي)', wAr: 'ما يريد المحاور سماعه (عربي)',
    mEn: 'خطأ شائع (إنجليزي)', mAr: 'خطأ شائع (عربي)', lesson: 'اسم ملف الدرس (اختياري)', sort: 'الترتيب',
    publishedBox: 'اعرضه على الموقع', newQ: 'سؤال مقابلة جديد', exportName: 'interview-questions',
    importDone: (n: number) => `تم استيراد أو تحديث ${n} سؤال.`, importErrors: 'تم تخطي هذه السطور:',
  },
};
export const ivAdminText = (lang: IvLang) => adminStrings[lang];

export const toRow = (item: IvItem, sort: number): IvRow => ({
  ref: item.ref, level: item.level, topic: item.topic, kind: item.kind,
  question_en: item.q.en, question_ar: item.q.ar, answer_en: item.a.en, answer_ar: item.a.ar,
  wants_en: item.wants.en, wants_ar: item.wants.ar, mistake_en: item.mistake.en, mistake_ar: item.mistake.ar,
  lesson: item.lesson ?? null, sort, published: true,
});

const escapeHtml = (text: string) => text
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Paragraphs from plain text: blank lines split paragraphs, single new lines become line breaks. */
const paragraphs = (text: string) => text.trim().split(/\n\s*\n/).map((part) => `<p>${escapeHtml(part).replace(/\n/g, '<br>')}</p>`).join('');

/**
 * Markup of one question. Used at build time (set:html) and in the browser.
 * lessons maps a lesson file name to its address and title in this language.
 */
export type IvLessons = Record<string, { href: string; title: string }>;
export function cardHtml(row: IvRow, lang: IvLang, lessons: IvLessons): string {
  const T = ivText(lang);
  const pick = (en: string, ar: string) => (lang === 'ar' ? ar || en : en || ar);
  const lesson = row.lesson ? lessons[row.lesson] : undefined;
  const ref = escapeHtml(row.ref);
  return `<article class="iv-card" data-iv-card data-ref="${ref}" data-level="${row.level}" data-topic="${escapeHtml(row.topic)}" data-kind="${escapeHtml(row.kind)}">
<details>
<summary><span class="iv-q">${escapeHtml(pick(row.question_en, row.question_ar))}</span>
<span class="iv-tags"><span class="iv-tag">${escapeHtml(levelName(lang, row.level))}</span><span class="iv-tag">${escapeHtml(topicName(lang, row.topic))}</span><span class="iv-tag iv-tag--${escapeHtml(row.kind)}">${escapeHtml(kindName(lang, row.kind))}</span><span class="iv-mark" data-iv-mark></span></span></summary>
<div class="iv-body">
<h3>${T.answer}</h3>${paragraphs(pick(row.answer_en, row.answer_ar))}
<div class="iv-box iv-box--wants"><h3>${T.wants}</h3>${paragraphs(pick(row.wants_en, row.wants_ar))}</div>
<div class="iv-box iv-box--mistake"><h3>${T.mistake}</h3>${paragraphs(pick(row.mistake_en, row.mistake_ar))}</div>
${lesson ? `<p class="iv-lesson">${T.lesson}: <a href="${escapeHtml(lesson.href)}">${escapeHtml(lesson.title)}</a></p>` : ''}
<div class="iv-actions"><button type="button" class="lms-btn lms-btn--light" data-iv-set="known">${T.know}</button><button type="button" class="lms-btn lms-btn--light" data-iv-set="review">${T.review}</button><button type="button" class="lms-link" data-iv-set="">${T.clear}</button></div>
</div>
</details>
</article>`;
}

/** CSV columns for the admin import and export. */
export const ivCsvHeader = ['ref', 'level', 'topic', 'kind', 'question_en', 'question_ar', 'answer_en', 'answer_ar', 'wants_en', 'wants_ar', 'mistake_en', 'mistake_ar', 'lesson', 'sort', 'published'] as const;

export const ivRowToCsv = (row: IvRow) => ivCsvHeader.map((key) => {
  const value = row[key as keyof IvRow];
  return typeof value === 'boolean' ? (value ? 'yes' : 'no') : value ?? '';
});

/** Reads one CSV line into a row, or returns the reason it cannot. */
export function ivRowFromCsv(head: string[], cells: string[]): IvRow | string {
  const get = (key: string) => (cells[head.indexOf(key)] ?? '').trim();
  const ref = get('ref');
  const level = Number(get('level'));
  const topic = get('topic');
  const kind = get('kind') || 'technical';
  if (!ref) return 'ref is empty';
  if (!ivLevels.includes(level as IvLevel)) return `${ref}: level must be 1 to 6`;
  if (!ivTopics.includes(topic as IvTopic)) return `${ref}: unknown topic "${topic}"`;
  if (!ivKinds.includes(kind as IvKind)) return `${ref}: unknown type "${kind}"`;
  if (!get('question_en') && !get('question_ar')) return `${ref}: the question is empty`;
  const published = get('published').toLowerCase();
  return {
    ref, level, topic, kind,
    question_en: get('question_en'), question_ar: get('question_ar'),
    answer_en: get('answer_en'), answer_ar: get('answer_ar'),
    wants_en: get('wants_en'), wants_ar: get('wants_ar'),
    mistake_en: get('mistake_en'), mistake_ar: get('mistake_ar'),
    lesson: get('lesson') || null,
    sort: Number(get('sort')) || 0,
    published: !['no', 'false', '0', 'لا'].includes(published),
  };
}
