import { getCollection } from 'astro:content';
import { isVisible } from './publishing';
import { lessonHref, loadCourses, slugOf, type Lesson } from './courses';
import { loadPosts, postHref, type Post } from './posts';

type Lang = 'en' | 'ar';

/**
 * Links articles and lessons that talk about the same thing, so readers (and Google)
 * can move between the blog and the courses. Matching always uses the English text,
 * which shares SAP terms and T-codes, then resolves to the page in the reader's language.
 */
const STOP = new Set(('the and for from with into that this are why when what how does your you can not but its '
  + 'sap finance financial accounting system systems guide explained step steps new using use used lesson course '
  + 'practical plain language one two three more most about after before over under every each part what\'s '
  + 'learn learning work works working real daily day days level basics overview introduction notes '
  + 'process management company companie team teams people').split(' '));

const tokens = (...parts: (string | undefined)[]) => new Set(
  parts.filter(Boolean).join(' ').toLowerCase()
    .replace(/s\/4\s?hana/g, 's4hana').replace(/gr\/ir/g, 'grir')
    .split(/[^a-z0-9]+/)
    .filter((word) => !STOP.has(word) && word !== 'business')
    .map((word) => (word.length > 4 && word.endsWith('s') ? word.slice(0, -1) : word))
    .filter((word) => word.length >= 3 && !STOP.has(word)),
);

const MIN_SCORE = 5;
const score = (a: Set<string>, b: Set<string>, strong: Set<string>) => {
  let total = 0;
  a.forEach((word) => { if (b.has(word)) total += strong.has(word) ? 3 : 1; });
  return total;
};

type LessonInfo = { courseId: string; courseTitle: string; lesson: Lesson; words: Set<string>; strong: Set<string> };
let lessonCache: Promise<LessonInfo[]> | undefined;
const englishLessons = () => (lessonCache ??= loadCourses('en').then((courses) => courses.flatMap(({ course, lessons }) =>
  lessons.map((lesson) => ({
    courseId: course.id,
    courseTitle: course.data.title,
    lesson,
    words: tokens(lesson.data.title, lesson.data.description, lesson.data.module, lesson.data.tcodes.join(' ')),
    strong: tokens(lesson.data.title, lesson.data.tcodes.join(' ')),
  })))));

const postWords = (post: Post) => tokens(post.data.title, post.data.description, post.data.tags.join(' '));
const postStrong = (post: Post) => tokens(post.data.title, post.data.tags.join(' '));

export type RelatedLesson = { title: string; href: string; course: string; description: string };

/** Up to `limit` lessons that match an article. */
export async function relatedLessons(post: Post, lang: Lang, limit = 3): Promise<RelatedLesson[]> {
  const slug = slugOf(post.id);
  const all = await getCollection('blog', isVisible);
  const source = all.find((item) => item.data.lang === 'en' && item.id === slug) ?? post;
  const words = postWords(source);
  const strong = postStrong(source);
  const ranked = (await englishLessons())
    .map((info) => ({ info, value: score(words, info.words, new Set([...strong, ...info.strong])) }))
    .filter(({ value }) => value >= MIN_SCORE)
    .sort((a, b) => b.value - a.value)
    .slice(0, limit);
  if (!ranked.length) return [];
  const localized = await loadCourses(lang);
  return ranked.map(({ info }) => {
    const entry = localized.find(({ course }) => course.id === info.courseId);
    const lesson = entry?.lessons.find((item) => slugOf(item.id) === slugOf(info.lesson.id)) ?? info.lesson;
    return {
      title: lesson.data.title,
      href: lessonHref(info.courseId, lesson),
      course: entry?.course.data.title ?? info.courseTitle,
      description: lesson.data.description,
    };
  });
}

/** Up to `limit` articles that match a lesson. */
export async function relatedPosts(lesson: Lesson, lang: Lang, limit = 3): Promise<Post[]> {
  const slug = slugOf(lesson.id);
  const info = (await englishLessons()).find((item) => slugOf(item.lesson.id) === slug);
  if (!info) return [];
  const english = await loadPosts('en');
  const ranked = english
    .map((post) => ({ post, value: score(info.words, postWords(post), new Set([...info.strong, ...postStrong(post)])) }))
    .filter(({ value }) => value >= MIN_SCORE)
    .sort((a, b) => b.value - a.value)
    .slice(0, limit);
  if (lang === 'en') return ranked.map(({ post }) => post);
  const localized = await loadPosts(lang);
  return ranked.map(({ post }) => localized.find((item) => slugOf(item.id) === post.id) ?? post);
}

export { postHref };
