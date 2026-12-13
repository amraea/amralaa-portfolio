/** Shared code for accounts, the question bank, exams and results (Supabase migration 003). */
import type { SupabaseClient } from '@supabase/supabase-js';
import { authRedirect } from './comments-client';

export type LmsLang = 'en' | 'ar';
export type Role = 'admin' | 'instructor' | 'student' | 'blocked';

export interface Choice { en: string; ar?: string }
export interface Topic { id: number; title_en: string; title_ar: string; sort: number }
export interface Question {
  id: number; topic_id: number; kind: 'mcq' | 'tf' | 'multi'; body_en: string; body_ar: string; choices: Choice[];
  correct: number; correct_set: number[] | null; explanation_en: string; explanation_ar: string; active: boolean; created_at: string;
  difficulty?: Difficulty; choice_notes?: string[];
}
export type Difficulty = 'Foundation' | 'Intermediate' | 'Advanced';
export const difficulties: Difficulty[] = ['Foundation', 'Intermediate', 'Advanced'];
export interface Exam {
  id: number; topic_id: number | null; title_en: string; title_ar: string; question_count: number;
  time_limit_min: number; pass_percent: number; max_attempts: number | null; published: boolean; show_review?: boolean;
}
export interface Attempt {
  id: number; exam_id: number; user_id: string; started_at: string; deadline: string; submitted_at: string | null;
  score: number | null; total: number | null; percent: number | null; passed: boolean | null;
}
export interface Account { user_id: string; email: string | null; role: Role; blocked: boolean; created_at: string }

export const pick = (lang: LmsLang, en: string, ar?: string | null) => (lang === 'ar' && ar && ar.trim() ? ar : en);

export const trueFalse: Choice[] = [{ en: 'True', ar: 'صح' }, { en: 'False', ar: 'خطأ' }];

export async function myRole(sb: SupabaseClient): Promise<Role | null> {
  const { data, error } = await sb.rpc('my_role');
  if (error) return null;
  return (data as Role | null) ?? null;
}

/** True when migration 003 has not been run yet (the tables are missing). */
export function missingSetup(error: { code?: string; message?: string } | null | undefined) {
  if (!error) return false;
  return error.code === '42P01' || error.code === 'PGRST202' || error.code === 'PGRST205' || /does not exist|schema cache/i.test(error.message ?? '');
}

export async function signInGoogle(sb: SupabaseClient) {
  return sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: authRedirect() } });
}

export async function signInEmail(sb: SupabaseClient, email: string) {
  return sb.auth.signInWithOtp({ email, options: { emailRedirectTo: authRedirect() } });
}

/** Spreadsheet export that opens in Excel with Arabic intact (UTF-8 with BOM). */
export function downloadCsv(name: string, rows: (string | number | boolean | null | undefined)[][]) {
  const cell = (value: string | number | boolean | null | undefined) => {
    const text = value === null || value === undefined ? '' : String(value);
    return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  const csv = '﻿' + rows.map((row) => row.map(cell).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Small CSV reader: quoted cells, doubled quotes, commas and new lines inside quotes. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  const src = text.replace(/^﻿/, '');
  // Excel in some regions saves with semicolons; decide from the header line.
  const firstLine = src.split(/\r?\n/, 1)[0] ?? '';
  const sep = !firstLine.includes(',') && firstLine.includes(';') ? ';' : ',';
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (quoted) {
      if (ch === '"' && src[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === sep) { row.push(cell); cell = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && src[i + 1] === '\n') i++;
      row.push(cell); cell = '';
      if (row.some((value) => value.trim() !== '')) rows.push(row);
      row = [];
    } else cell += ch;
  }
  row.push(cell);
  if (row.some((value) => value.trim() !== '')) rows.push(row);
  return rows;
}

export const csvTemplateHeader = ['topic', 'type', 'question_en', 'question_ar', 'choice_a', 'choice_b', 'choice_c', 'choice_d', 'choice_e', 'choice_f', 'correct', 'explanation_en', 'explanation_ar', 'difficulty', 'why_a', 'why_b', 'why_c', 'why_d', 'why_e', 'why_f'];

export interface ParsedQuestion { topic: string; row: Omit<Question, 'id' | 'topic_id' | 'created_at'> }

/** The right choices of a question, as indexes. */
export const rightChoices = (question: Pick<Question, 'kind' | 'correct' | 'correct_set'>) =>
  question.kind === 'multi' && question.correct_set?.length ? question.correct_set : [question.correct];

/**
 * Reads one CSV row in the template format. A choice cell may hold "English || العربية".
 * correct is a letter (A to F) or a number from 1; for type tf it may be TRUE or FALSE.
 * Several right answers are written "A,C" (or "1,3") and make the question type multi.
 */
export function readQuestionRow(cells: string[], header: string[]): ParsedQuestion | string {
  const get = (name: string) => (cells[header.indexOf(name)] ?? '').trim();
  const topic = get('topic');
  let kind: Question['kind'] = /^(tf|true ?\/ ?false|true_false)$/i.test(get('type')) ? 'tf' : 'mcq';
  const body_en = get('question_en');
  const body_ar = get('question_ar');
  if (!topic) return 'topic is empty';
  if (!body_en && !body_ar) return 'question is empty';
  let choices: Choice[];
  let notes: string[];
  const letters = ['a', 'b', 'c', 'd', 'e', 'f'];
  if (kind === 'tf') { choices = trueFalse; notes = ['a', 'b'].map((letter) => get(`why_${letter}`)); }
  else {
    const used = letters.filter((letter) => get(`choice_${letter}`));
    choices = used.map((letter) => {
      const [en, ar] = get(`choice_${letter}`).split('||').map((part) => part.trim());
      return ar ? { en: en || ar, ar } : { en };
    });
    notes = used.map((letter) => get(`why_${letter}`));
    if (choices.length < 2) return 'needs at least two choices';
  }
  const level = readDifficulty(get('difficulty'));
  if (level === null) return 'difficulty must be Foundation, Intermediate or Advanced';
  const raw = get('correct').toUpperCase().replace(/\s+/g, '');
  const parts = raw.split(/[,;+&/]/).filter(Boolean);
  const indexOf = (part: string) => {
    if (kind === 'tf' && /^(TRUE|T|صح|صحيح)$/.test(part)) return 0;
    if (kind === 'tf' && /^(FALSE|F|خطأ|خطا)$/.test(part)) return 1;
    if (/^[A-F]$/.test(part)) return part.charCodeAt(0) - 65;
    if (/^\d+$/.test(part)) return Number(part) - 1;
    return -1;
  };
  const set = [...new Set(parts.map(indexOf))];
  if (!set.length || set.some((index) => index < 0 || index >= choices.length)) return 'correct answer is missing or out of range';
  if (set.length > 1 && kind === 'tf') return 'a true or false question has one answer';
  if (set.length > 1) kind = 'multi';
  else if (kind === 'mcq' && /^multi/i.test(get('type'))) return 'a multi question needs two or more right answers';
  const correct = set[0];
  return {
    topic,
    row: {
      kind, body_en: body_en || body_ar, body_ar, choices, correct, correct_set: kind === 'multi' ? set : null,
      explanation_en: get('explanation_en'), explanation_ar: get('explanation_ar'), active: true,
      difficulty: level, choice_notes: notes.some(Boolean) ? notes : [],
    },
  };
}

/** Accepts the English level names, easy/medium/hard and the Arabic names; empty means Intermediate. */
export function readDifficulty(text: string): Difficulty | null {
  const value = text.trim().toLowerCase();
  if (!value) return 'Intermediate';
  if (/^(foundation|basic|easy|أساسي|اساسي|سهل)$/.test(value)) return 'Foundation';
  if (/^(intermediate|medium|متوسط)$/.test(value)) return 'Intermediate';
  if (/^(advanced|hard|متقدم|صعب)$/.test(value)) return 'Advanced';
  return null;
}

export function formatDate(iso: string | null, lang: LmsLang) {
  if (!iso) return '';
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso));
}

const en = {
  loading: 'Loading…',
  notEnabled: 'Accounts are not switched on yet.',
  needSetup: 'This part switches on after the database update (supabase/migrations/003) is run in Supabase.',
  signInTitle: 'Sign in',
  signInIntro: 'Sign in to take exams and keep your progress and results.',
  google: 'Continue with Google',
  or: 'or',
  emailLabel: 'Your email',
  emailSend: 'Email me a sign-in link',
  emailSent: 'Check your email and open the link in this same browser.',
  signInError: 'Sign-in did not work. Please try again.',
  signOut: 'Sign out',
  blocked: 'This account is blocked. Contact the site owner if you think this is a mistake.',
  roles: { admin: 'Admin', instructor: 'Instructor', student: 'Student', blocked: 'Blocked' } as Record<Role, string>,
  // My account
  accountTitle: 'My account',
  signedInAs: 'Signed in as',
  role: 'Role',
  displayName: 'Display name',
  save: 'Save',
  saved: 'Saved.',
  progressTitle: 'Practice progress',
  progressSteps: (done: number, total: number) => `${done} of ${total} steps done`,
  progressNone: 'No steps marked done yet.',
  openPractice: 'Open the practice project',
  resultsTitle: 'My exam results',
  resultsNone: 'No exams taken yet.',
  goExams: 'Go to exams',
  goAdmin: 'Open the admin area',
  // Exams
  examsTitle: 'Exams',
  examsIntro: 'Short timed exams on SAP FI, CO and Joule topics. Questions are picked at random, and your answers are graded on the server.',
  examsNone: 'No exams are open yet.',
  questions: (n: number) => `${n} questions`,
  minutes: (n: number) => `${n} min`,
  passMark: (n: number) => `Pass mark ${n}%`,
  attemptsLeft: (left: number) => `${left} attempts left`,
  start: 'Start exam',
  resume: 'Continue exam',
  timeLeft: 'Time left',
  submit: 'Submit answers',
  confirmSubmit: 'Submit your answers now? You cannot change them after this.',
  unanswered: (n: number) => `${n} questions have no answer yet.`,
  chooseN: (n: number) => `Choose ${n} answers.`,
  wholeCourse: 'Whole course',
  timeUp: 'Time is up. Your saved answers were submitted.',
  resultTitle: 'Your result',
  score: (s: number, t: number, p: number) => `${s} of ${t} correct (${p}%)`,
  passed: 'Passed',
  failed: 'Not passed yet',
  right: 'Correct',
  wrong: 'Wrong',
  practiceCta: 'Practice mode: answer one question at a time and see the explanation straight away.',
  openPracticeMode: 'Open practice mode',
  reviewTitle: 'Review your answers',
  reviewHidden: 'The answers for this exam are not shown to students.',
  submitNow: 'Submit exam',
  difficulty: 'Level', choiceNotes: 'Why each choice is right or wrong (one line per choice, optional)', showReview: 'Show the right answers after the exam',
  backToExams: 'Back to exams',
  examError: 'Something went wrong. Please try again.',
  // Admin
  adminTitle: 'Admin',
  notStaff: 'This account is not an admin or instructor.',
  tabs: { users: 'Users', topics: 'Topics', questions: 'Question bank', exams: 'Exams', results: 'Results', interview: 'Interview questions' },
  name: 'Name', email: 'Email', joined: 'Joined', status: 'Status', actions: '',
  active: 'Active', block: 'Block', unblock: 'Unblock',
  onlyAdminEdits: 'Only an admin can change roles or block accounts.',
  topicEn: 'Title (English)', topicAr: 'Title (Arabic)', order: 'Order', add: 'Add', edit: 'Edit', del: 'Delete', cancel: 'Cancel',
  confirmDelete: 'Delete this for good?',
  topicFirst: 'Add a topic first.',
  allTopics: 'All topics', topic: 'Topic', type: 'Type', mcq: 'Multiple choice', tf: 'True or false', multi: 'More than one answer',
  bodyEn: 'Question (English)', bodyAr: 'Question (Arabic)',
  choicesHelp: 'One choice per line. Add Arabic after two bars: English || العربية',
  correct: 'Correct answer', correctMany: 'Tick every right answer (two or more)', explanationEn: 'Explanation (English, shown to staff only)', explanationAr: 'Explanation (Arabic)',
  newQuestion: 'New question', saveQuestion: 'Save question',
  importTitle: 'Import from Excel (CSV)',
  importHelp: 'Save your sheet as CSV UTF-8 with the template columns. Unknown topics are created. For more than one right answer write the letters with a comma, for example A,C.',
  template: 'Download the template',
  importBtn: 'Import file',
  imported: (ok: number, bad: number) => `${ok} questions imported${bad ? `, ${bad} rows skipped` : ''}.`,
  questionCount: (n: number) => `${n} questions`,
  activeQ: (n: number) => `${n} active questions in this topic`,
  inactive: 'Hidden',
  examTitleEn: 'Exam title (English)', examTitleAr: 'Exam title (Arabic)',
  qCount: 'Questions per attempt', timeLimit: 'Time limit (minutes)', passPercent: 'Pass mark (%)', maxAttempts: 'Attempts allowed (empty for no limit)',
  published: 'Open to students', draft: 'Draft', newExam: 'New exam', saveExam: 'Save exam',
  exam: 'Exam', allExams: 'All exams', student: 'Student', started: 'Started', submitted: 'Submitted', result: 'Result', inProgress: 'In progress',
  exportCsv: 'Export to Excel (CSV)', resetAttempt: 'Delete attempt',
  summary: (n: number, pass: number, avg: number) => `${n} finished attempts, ${pass} passed, average ${avg}%`,
  failedSave: 'Could not save. Check the fields and try again.',
};

const ar: typeof en = {
  loading: 'جارٍ التحميل…',
  notEnabled: 'الحسابات غير مفعّلة بعد.',
  needSetup: 'هذا الجزء يعمل بعد تشغيل تحديث قاعدة البيانات (supabase/migrations/003) في Supabase.',
  signInTitle: 'تسجيل الدخول',
  signInIntro: 'سجّل الدخول لتؤدي الامتحانات وتحفظ تقدّمك ونتائجك.',
  google: 'الدخول بحساب Google',
  or: 'أو',
  emailLabel: 'بريدك الإلكتروني',
  emailSend: 'أرسل لي رابط الدخول',
  emailSent: 'افتح بريدك واضغط الرابط في المتصفح نفسه.',
  signInError: 'لم ينجح تسجيل الدخول. حاول مرة أخرى.',
  signOut: 'تسجيل الخروج',
  blocked: 'هذا الحساب موقوف. تواصل مع صاحب الموقع إن كان هذا خطأ.',
  roles: { admin: 'مدير', instructor: 'محاضر', student: 'طالب', blocked: 'موقوف' },
  accountTitle: 'حسابي',
  signedInAs: 'مسجّل باسم',
  role: 'الصلاحية',
  displayName: 'الاسم الظاهر',
  save: 'حفظ',
  saved: 'تم الحفظ.',
  progressTitle: 'التقدّم في التطبيق العملي',
  progressSteps: (done, total) => `أنجزت ${done} من ${total} خطوة`,
  progressNone: 'لم تُعلّم أي خطوة كمنجزة بعد.',
  openPractice: 'افتح مشروع التطبيق العملي',
  resultsTitle: 'نتائج امتحاناتي',
  resultsNone: 'لم تؤدِّ أي امتحان بعد.',
  goExams: 'اذهب إلى الامتحانات',
  goAdmin: 'افتح لوحة الإدارة',
  examsTitle: 'الامتحانات',
  examsIntro: 'امتحانات قصيرة بوقت محدد في موضوعات SAP FI وCO وJoule. الأسئلة تُختار عشوائيًا، والتصحيح يتم على الخادم.',
  examsNone: 'لا توجد امتحانات متاحة بعد.',
  questions: (n) => `${n} سؤال`,
  minutes: (n) => `${n} دقيقة`,
  passMark: (n) => `درجة النجاح ${n}%`,
  attemptsLeft: (left) => `متبقٍ ${left} محاولة`,
  start: 'ابدأ الامتحان',
  resume: 'أكمل الامتحان',
  timeLeft: 'الوقت المتبقي',
  submit: 'سلّم الإجابات',
  confirmSubmit: 'هل تريد تسليم إجاباتك الآن؟ لن تستطيع تعديلها بعد ذلك.',
  unanswered: (n) => `يوجد ${n} سؤال بلا إجابة.`,
  chooseN: (n) => `اختر ${n} إجابات.`,
  wholeCourse: 'المنهج كاملًا',
  timeUp: 'انتهى الوقت، وتم تسليم إجاباتك المحفوظة.',
  resultTitle: 'نتيجتك',
  score: (s, t, p) => `${s} صحيحة من ${t} (${p}%)`,
  passed: 'ناجح',
  failed: 'لم تنجح بعد',
  right: 'صحيحة',
  wrong: 'خاطئة',
  practiceCta: 'وضع التدريب: أجب سؤالًا سؤالًا وشاهد الشرح فورًا.',
  openPracticeMode: 'افتح وضع التدريب',
  reviewTitle: 'مراجعة إجاباتك',
  reviewHidden: 'إجابات هذا الامتحان لا تظهر للطلاب.',
  submitNow: 'إنهاء الامتحان',
  difficulty: 'المستوى', choiceNotes: 'سبب صحة أو خطأ كل اختيار (سطر لكل اختيار، اختياري)', showReview: 'إظهار الإجابات الصحيحة بعد الامتحان',
  backToExams: 'العودة إلى الامتحانات',
  examError: 'حدث خطأ. حاول مرة أخرى.',
  adminTitle: 'لوحة الإدارة',
  notStaff: 'هذا الحساب ليس مديرًا ولا محاضرًا.',
  tabs: { users: 'المستخدمون', topics: 'الموضوعات', questions: 'بنك الأسئلة', exams: 'الامتحانات', results: 'النتائج', interview: 'أسئلة المقابلات' },
  name: 'الاسم', email: 'البريد', joined: 'تاريخ التسجيل', status: 'الحالة', actions: '',
  active: 'نشط', block: 'إيقاف', unblock: 'إلغاء الإيقاف',
  onlyAdminEdits: 'المدير وحده يغيّر الصلاحيات أو يوقف الحسابات.',
  topicEn: 'العنوان (إنجليزي)', topicAr: 'العنوان (عربي)', order: 'الترتيب', add: 'إضافة', edit: 'تعديل', del: 'حذف', cancel: 'إلغاء',
  confirmDelete: 'هل تريد الحذف نهائيًا؟',
  topicFirst: 'أضف موضوعًا أولًا.',
  allTopics: 'كل الموضوعات', topic: 'الموضوع', type: 'النوع', mcq: 'اختيار من متعدد', tf: 'صح أو خطأ', multi: 'أكثر من إجابة',
  bodyEn: 'السؤال (إنجليزي)', bodyAr: 'السؤال (عربي)',
  choicesHelp: 'كل اختيار في سطر. اكتب العربي بعد خطين: English || العربية',
  correct: 'الإجابة الصحيحة', correctMany: 'علّم كل الإجابات الصحيحة (اثنتان أو أكثر)', explanationEn: 'الشرح (إنجليزي، يظهر للإدارة فقط)', explanationAr: 'الشرح (عربي)',
  newQuestion: 'سؤال جديد', saveQuestion: 'حفظ السؤال',
  importTitle: 'استيراد من Excel (CSV)',
  importHelp: 'احفظ الشيت بصيغة CSV UTF-8 بنفس أعمدة القالب. الموضوعات غير الموجودة تُنشأ تلقائيًا. لأكثر من إجابة صحيحة اكتب الحروف بفاصلة، مثل A,C.',
  template: 'تحميل القالب',
  importBtn: 'استيراد الملف',
  imported: (ok, bad) => `تم استيراد ${ok} سؤال${bad ? `، وتم تخطي ${bad} صف` : ''}.`,
  questionCount: (n) => `${n} سؤال`,
  activeQ: (n) => `${n} سؤال نشط في هذا الموضوع`,
  inactive: 'مخفي',
  examTitleEn: 'عنوان الامتحان (إنجليزي)', examTitleAr: 'عنوان الامتحان (عربي)',
  qCount: 'عدد الأسئلة في كل محاولة', timeLimit: 'الوقت (بالدقائق)', passPercent: 'درجة النجاح (%)', maxAttempts: 'عدد المحاولات (اتركه فارغًا بلا حد)',
  published: 'متاح للطلاب', draft: 'مسودة', newExam: 'امتحان جديد', saveExam: 'حفظ الامتحان',
  exam: 'الامتحان', allExams: 'كل الامتحانات', student: 'الطالب', started: 'البداية', submitted: 'التسليم', result: 'النتيجة', inProgress: 'جارٍ',
  exportCsv: 'تصدير إلى Excel (CSV)', resetAttempt: 'حذف المحاولة',
  summary: (n, pass, avg) => `${n} محاولة منتهية، نجح منها ${pass}، والمتوسط ${avg}%`,
  failedSave: 'تعذّر الحفظ. راجع الحقول وحاول مرة أخرى.',
};

export const lmsText = (lang: LmsLang) => (lang === 'ar' ? ar : en);

/** Hooks up the sign-in box rendered by components/lms/SignInBox.astro. */
export function wireSignIn(box: HTMLElement, sb: SupabaseClient, lang: LmsLang) {
  const L = lmsText(lang);
  const status = box.querySelector<HTMLElement>('[data-signin-status]')!;
  box.querySelector('[data-google]')?.addEventListener('click', async () => {
    const { error } = await signInGoogle(sb);
    if (error) status.textContent = L.signInError;
  });
  box.querySelector<HTMLFormElement>('[data-email-form]')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const input = box.querySelector<HTMLInputElement>('input[type=email]')!;
    const { error } = await signInEmail(sb, input.value.trim());
    status.textContent = error ? L.signInError : L.emailSent;
  });
}
