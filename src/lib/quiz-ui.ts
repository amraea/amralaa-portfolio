/** One-question-at-a-time player shared by the practice page and timed exams (migration 005). */
import { el } from './comments-client';
import { pick, type Choice, type LmsLang } from './lms';

export type Answer = number | number[];
export interface PlayQuestion {
  id: number; topic_id?: number; kind: string; difficulty?: string; body_en: string; body_ar: string; choices: Choice[]; pick?: number;
}
export interface Graded { right: boolean; correct: number[]; explanation_en?: string; explanation_ar?: string; notes?: string[] }
export interface ReviewQuestion extends PlayQuestion, Graded { given: Answer | null }

const en = {
  question: (i: number, n: number) => `Question ${i} of ${n}`,
  chooseOne: 'Choose one answer.',
  chooseN: (n: number) => `Choose ${n} answers.`,
  check: 'Check answer',
  previous: 'Previous',
  next: 'Next',
  flag: 'Mark for review',
  flagged: 'Marked for review',
  bookmark: 'Bookmark',
  bookmarked: 'Bookmarked',
  right: 'Correct',
  wrong: 'Incorrect',
  unanswered: 'Not answered',
  yourAnswer: 'Your answer',
  rightAnswer: 'Right answer',
  why: 'Why',
  pickFirst: 'Choose an answer first.',
  pickMore: (n: number) => `Choose ${n} answers.`,
  levels: { Foundation: 'Foundation', Intermediate: 'Intermediate', Advanced: 'Advanced' } as Record<string, string>,
  map: 'Questions',
  legend: 'Answered · Marked · Current',
};
const ar: typeof en = {
  question: (i, n) => `السؤال ${i} من ${n}`,
  chooseOne: 'اختر إجابة واحدة.',
  chooseN: (n) => `اختر ${n} إجابات.`,
  check: 'تحقق من الإجابة',
  previous: 'السابق',
  next: 'التالي',
  flag: 'علّم للمراجعة',
  flagged: 'معلّم للمراجعة',
  bookmark: 'أضف للمفضلة',
  bookmarked: 'في المفضلة',
  right: 'صحيحة',
  wrong: 'خاطئة',
  unanswered: 'بلا إجابة',
  yourAnswer: 'إجابتك',
  rightAnswer: 'الإجابة الصحيحة',
  why: 'السبب',
  pickFirst: 'اختر إجابة أولًا.',
  pickMore: (n) => `اختر ${n} إجابات.`,
  levels: { Foundation: 'أساسي', Intermediate: 'متوسط', Advanced: 'متقدم' },
  map: 'الأسئلة',
  legend: 'مُجاب · معلّم · الحالي',
};
export const quizText = (lang: LmsLang) => (lang === 'ar' ? ar : en);

const letter = (index: number) => String.fromCharCode(65 + index);
const asList = (answer: Answer | null | undefined) => (answer === null || answer === undefined ? [] : Array.isArray(answer) ? answer : [answer]);
export const hasAnswer = (answer: Answer | null | undefined) => asList(answer).length > 0;

/** Marks right and wrong choices and adds the note for each choice and the explanation. */
function showGrading(box: HTMLElement, question: PlayQuestion, graded: Graded, given: Answer | null | undefined, lang: LmsLang) {
  const T = quizText(lang);
  const chosen = asList(given);
  box.querySelectorAll<HTMLElement>('[data-choice]').forEach((row) => {
    const index = Number(row.dataset.choice);
    const isRight = graded.correct.includes(index);
    row.classList.toggle('is-correct', isRight);
    row.classList.toggle('is-picked-wrong', !isRight && chosen.includes(index));
    row.querySelector('input')?.setAttribute('disabled', '');
    const note = graded.notes?.[index];
    row.querySelector('.quiz-note')?.remove();
    if (note) row.querySelector('.quiz-choice-text')?.append(el('span', { class: 'quiz-note', dir: 'auto' }, note));
  });
  box.querySelector('.quiz-verdict')?.remove();
  const verdict = el('div', { class: `quiz-verdict ${graded.right ? 'is-right' : 'is-wrong'}` });
  verdict.append(el('strong', {}, hasAnswer(given) ? (graded.right ? T.right : T.wrong) : T.unanswered));
  const rightText = graded.correct.map((index) => `${letter(index)}. ${pick(lang, question.choices[index]?.en ?? '', question.choices[index]?.ar)}`).join(' · ');
  verdict.append(el('p', { dir: 'auto' }, `${T.rightAnswer}: ${rightText}`));
  const explanation = lang === 'ar' ? graded.explanation_ar || graded.explanation_en : graded.explanation_en || graded.explanation_ar;
  if (explanation) verdict.append(el('p', { dir: 'auto' }, explanation));
  box.append(verdict);
}

/** Builds the card for one question. */
export function questionCard(question: PlayQuestion, opts: {
  lang: LmsLang; index: number; total: number; answer?: Answer | null; onChange?: (answer: Answer) => void;
  topicName?: (id: number) => string; readOnly?: boolean;
}) {
  const T = quizText(opts.lang);
  const multi = question.kind === 'multi';
  const card = el('div', { class: 'lms-card quiz-q' });
  const meta = el('div', { class: 'quiz-meta' });
  meta.append(el('span', {}, T.question(opts.index + 1, opts.total)));
  if (question.topic_id && opts.topicName) meta.append(el('span', {}, opts.topicName(question.topic_id)));
  if (question.difficulty) meta.append(el('span', { class: `lms-pill quiz-level quiz-level--${question.difficulty.toLowerCase()}` }, T.levels[question.difficulty] ?? question.difficulty));
  card.append(meta);
  const set = el('fieldset');
  set.append(el('legend', { dir: 'auto' }, pick(opts.lang, question.body_en, question.body_ar)));
  set.append(el('p', { class: 'lms-muted' }, multi ? T.chooseN(question.pick ?? 2) : T.chooseOne));
  const chosen = asList(opts.answer);
  question.choices.forEach((choice, index) => {
    const row = el('label', { 'data-choice': String(index), dir: 'auto' });
    const input = el('input', { type: multi ? 'checkbox' : 'radio', name: `q${question.id}`, value: String(index) }) as HTMLInputElement;
    input.checked = chosen.includes(index);
    if (opts.readOnly) input.disabled = true;
    input.addEventListener('change', () => {
      const value: Answer = multi ? [...set.querySelectorAll<HTMLInputElement>('input:checked')].map((box) => Number(box.value)) : index;
      opts.onChange?.(value);
    });
    const text = el('span', { class: 'quiz-choice-text' });
    text.append(el('b', {}, `${letter(index)}.`), ' ', pick(opts.lang, choice.en, choice.ar));
    row.append(input, text);
    set.append(row);
  });
  card.append(set);
  return card;
}

export interface PlayerOptions {
  lang: LmsLang;
  questions: PlayQuestion[];
  answers?: Record<string, Answer>;
  graded?: Record<string, Graded>;
  flagged?: number[];
  start?: number;
  mode: 'practice' | 'exam';
  topicName?: (id: number) => string;
  bookmarks?: Set<number>;
  onBookmark?: (id: number, on: boolean) => Promise<boolean>;
  onAnswer?: (id: number, answer: Answer) => void;
  check?: (id: number, answer: Answer) => Promise<Graded | string>;
  onChange?: () => void;
}

/** Shows one question at a time with Previous, Next, a question map and (in practice) Check answer. */
export function createPlayer(root: HTMLElement, opts: PlayerOptions) {
  const T = quizText(opts.lang);
  const answers: Record<string, Answer> = { ...(opts.answers ?? {}) };
  const graded: Record<string, Graded> = { ...(opts.graded ?? {}) };
  const flagged = new Set<number>(opts.flagged ?? []);
  let current = Math.min(Math.max(0, opts.start ?? 0), opts.questions.length - 1);
  const stage = el('div', { class: 'quiz-stage' });
  const status = el('p', { class: 'lms-status', role: 'status' });
  const nav = el('div', { class: 'quiz-nav' });
  const map = el('nav', { class: 'quiz-map', 'aria-label': T.map });
  root.replaceChildren(stage, status, nav, map);
  const rtl = opts.lang === 'ar';

  const prev = el('button', { type: 'button', class: 'lms-btn lms-btn--light' }, T.previous);
  const next = el('button', { type: 'button', class: 'lms-btn lms-btn--light' }, T.next);
  const check = el('button', { type: 'button', class: 'lms-btn' }, T.check);
  const flag = el('button', { type: 'button', class: 'lms-link' });
  const mark = el('button', { type: 'button', class: 'lms-link' });
  prev.addEventListener('click', () => go(current - 1));
  next.addEventListener('click', () => go(current + 1));
  flag.addEventListener('click', () => {
    const id = opts.questions[current].id;
    if (flagged.has(id)) flagged.delete(id); else flagged.add(id);
    render(); opts.onChange?.();
  });
  mark.addEventListener('click', async () => {
    if (!opts.onBookmark || !opts.bookmarks) return;
    const id = opts.questions[current].id;
    const on = !opts.bookmarks.has(id);
    if (await opts.onBookmark(id, on)) { if (on) opts.bookmarks.add(id); else opts.bookmarks.delete(id); render(); }
  });
  check.addEventListener('click', async () => {
    const question = opts.questions[current];
    const given = answers[question.id];
    const need = question.kind === 'multi' ? question.pick ?? 2 : 1;
    if (!hasAnswer(given)) { status.textContent = T.pickFirst; return; }
    if (question.kind === 'multi' && asList(given).length !== need) { status.textContent = T.pickMore(need); return; }
    check.setAttribute('disabled', '');
    const result = await opts.check!(question.id, given);
    check.removeAttribute('disabled');
    if (typeof result === 'string') { status.textContent = result; return; }
    graded[question.id] = result;
    render(); opts.onChange?.();
  });

  function go(index: number) {
    if (index < 0 || index >= opts.questions.length) return;
    current = index;
    render(); opts.onChange?.();
    stage.scrollIntoView({ block: 'nearest' });
  }

  function render() {
    status.textContent = '';
    const question = opts.questions[current];
    const done = graded[question.id];
    const card = questionCard(question, {
      lang: opts.lang, index: current, total: opts.questions.length, answer: answers[question.id], topicName: opts.topicName,
      readOnly: Boolean(done),
      onChange: (value) => { answers[question.id] = value; opts.onAnswer?.(question.id, value); paintMap(); opts.onChange?.(); },
    });
    if (done) showGrading(card, question, done, answers[question.id], opts.lang);
    const tools = el('div', { class: 'lms-row quiz-tools' });
    flag.textContent = flagged.has(question.id) ? `⚑ ${T.flagged}` : `⚐ ${T.flag}`;
    tools.append(flag);
    if (opts.bookmarks && opts.onBookmark) { mark.textContent = opts.bookmarks.has(question.id) ? `★ ${T.bookmarked}` : `☆ ${T.bookmark}`; tools.append(mark); }
    card.append(tools);
    stage.replaceChildren(card);
    nav.replaceChildren(prev);
    if (opts.mode === 'practice' && !done) nav.append(check);
    nav.append(next);
    prev.toggleAttribute('disabled', current === 0);
    next.toggleAttribute('disabled', current === opts.questions.length - 1);
    paintMap();
  }

  function paintMap() {
    map.replaceChildren(...opts.questions.map((question, index) => {
      const button = el('button', { type: 'button', 'aria-label': T.question(index + 1, opts.questions.length) }, String(index + 1));
      const result = graded[question.id];
      if (hasAnswer(answers[question.id])) button.classList.add('is-answered');
      if (result) button.classList.add(result.right ? 'is-right' : 'is-wrong');
      if (flagged.has(question.id)) button.classList.add('is-flagged');
      if (index === current) button.setAttribute('aria-current', 'true');
      button.addEventListener('click', () => go(index));
      return button;
    }));
  }

  const onKey = (event: KeyboardEvent) => {
    const target = event.target as HTMLElement | null;
    if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) && (target as HTMLInputElement).type !== 'radio' && (target as HTMLInputElement).type !== 'checkbox') return;
    if (!root.isConnected || root.closest('[hidden]')) return;
    if (event.key === 'ArrowRight') { event.preventDefault(); go(current + (rtl ? -1 : 1)); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); go(current + (rtl ? 1 : -1)); }
  };
  document.addEventListener('keydown', onKey);
  render();

  return {
    answers, graded, flagged,
    get current() { return current; },
    go,
    unanswered: () => opts.questions.filter((question) => !hasAnswer(answers[question.id])).length,
    destroy: () => document.removeEventListener('keydown', onKey),
  };
}

/** Full list of graded questions: the student's answer, the right answer and the notes. */
export function reviewList(questions: ReviewQuestion[], lang: LmsLang, topicName?: (id: number) => string) {
  return questions.map((question, index) => {
    const card = questionCard(question, { lang, index, total: questions.length, answer: question.given, readOnly: true, topicName });
    showGrading(card, question, question, question.given, lang);
    card.classList.add(question.right ? 'is-right' : 'is-wrong');
    return card;
  });
}

const practiceEn = {
  title: 'Practice mode',
  intro: 'Answer SAP FI questions one at a time and see why each choice is right or wrong. Your progress is saved to your account.',
  toExams: 'Timed exams are on the exams page.',
  signInFirst: 'Sign in to practice and keep your progress.',
  needSetup: 'Practice mode switches on after the database update (supabase/migrations/005) is run in Supabase.',
  dashTitle: 'Your progress',
  accuracyAll: (n: number) => `Accuracy over ${n} answers`,
  attempted: 'Questions tried',
  masteredLong: 'Mastered (last answer right)',
  wrongNow: 'Still wrong',
  quickNew: 'Practice new questions',
  quickWrong: (n: number) => `Practice my mistakes (${n})`,
  quickBookmarks: (n: number) => `Practice bookmarks (${n})`,
  setupTitle: 'Start a practice session',
  topic: 'Topic', allTopics: 'All topics',
  level: 'Level', allLevels: 'All levels',
  kind: 'Question type', allKinds: 'All types',
  source: 'Questions', sources: { all: 'All questions', new: 'Not tried yet', wrong: 'My mistakes', bookmarked: 'Bookmarks' },
  count: 'How many', all: 'All',
  order: 'Order', random: 'Random', sequential: 'In order',
  startBtn: 'Start practice',
  noneFound: 'No questions match these choices.',
  byTopic: 'By topic (weakest first)',
  byLevel: 'By level',
  accuracy: 'Accuracy', mastered: 'Mastered',
  notYet: 'Not tried yet',
  practiceThis: 'Practice',
  answersOf: (answers: number, bank: number) => `${answers} answers, ${bank} questions`,
  levels: { Foundation: 'Foundation', Intermediate: 'Intermediate', Advanced: 'Advanced' } as Record<string, string>,
  progress: (done: number, total: number, right: number) => `${done} / ${total} checked · ${right} right`,
  finish: 'Finish session',
  finishAsk: (n: number) => `${n} questions are not checked yet. Finish anyway?`,
  summaryTitle: 'Session summary',
  summaryScore: (right: number, done: number, total: number, p: number) => `${right} right out of ${done} checked (${p}%), from ${total} questions.`,
  retryWrong: (n: number) => `Retry the ${n} wrong`,
  retryFlagged: (n: number) => `Retry the ${n} marked`,
  retryTag: 'retry', flagTag: 'marked',
  backHome: 'Back to progress',
};
const practiceAr: typeof practiceEn = {
  title: 'وضع التدريب',
  intro: 'أجب عن أسئلة SAP FI سؤالًا سؤالًا، وشاهد سبب صحة أو خطأ كل اختيار. يُحفظ تقدمك في حسابك.',
  toExams: 'الامتحانات المؤقتة في صفحة الامتحانات.',
  signInFirst: 'سجّل الدخول لتتدرب ويُحفظ تقدمك.',
  needSetup: 'يعمل وضع التدريب بعد تشغيل تحديث قاعدة البيانات (supabase/migrations/005) في Supabase.',
  dashTitle: 'تقدمك',
  accuracyAll: (n) => `نسبة الصواب في ${n} إجابة`,
  attempted: 'أسئلة جربتها',
  masteredLong: 'أتقنتها (آخر إجابة صحيحة)',
  wrongNow: 'ما زالت خاطئة',
  quickNew: 'تدرب على أسئلة جديدة',
  quickWrong: (n) => `تدرب على أخطائي (${n})`,
  quickBookmarks: (n) => `تدرب على المفضلة (${n})`,
  setupTitle: 'ابدأ جلسة تدريب',
  topic: 'الموضوع', allTopics: 'كل الموضوعات',
  level: 'المستوى', allLevels: 'كل المستويات',
  kind: 'نوع السؤال', allKinds: 'كل الأنواع',
  source: 'الأسئلة', sources: { all: 'كل الأسئلة', new: 'لم أجربها بعد', wrong: 'أخطائي', bookmarked: 'المفضلة' },
  count: 'العدد', all: 'الكل',
  order: 'الترتيب', random: 'عشوائي', sequential: 'بالترتيب',
  startBtn: 'ابدأ التدريب',
  noneFound: 'لا توجد أسئلة تطابق هذه الاختيارات.',
  byTopic: 'حسب الموضوع (الأضعف أولًا)',
  byLevel: 'حسب المستوى',
  accuracy: 'نسبة الصواب', mastered: 'أتقنتها',
  notYet: 'لم تجربه بعد',
  practiceThis: 'تدرب',
  answersOf: (answers, bank) => `${answers} إجابة، ${bank} سؤال`,
  levels: { Foundation: 'أساسي', Intermediate: 'متوسط', Advanced: 'متقدم' },
  progress: (done, total, right) => `${done} / ${total} تم التحقق · ${right} صحيحة`,
  finish: 'إنهاء الجلسة',
  finishAsk: (n) => `${n} سؤال لم تتحقق منه بعد. هل تنهي الجلسة؟`,
  summaryTitle: 'ملخص الجلسة',
  summaryScore: (right, done, total, p) => `${right} صحيحة من ${done} تم التحقق منها (${p}%)، من ${total} سؤال.`,
  retryWrong: (n) => `أعد الأسئلة الخاطئة (${n})`,
  retryFlagged: (n) => `أعد الأسئلة المعلّمة (${n})`,
  retryTag: 'إعادة', flagTag: 'معلّمة',
  backHome: 'العودة إلى التقدم',
};
export const practiceText = (lang: LmsLang) => (lang === 'ar' ? practiceAr : practiceEn);
