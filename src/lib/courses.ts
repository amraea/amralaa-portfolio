import { getCollection, type CollectionEntry } from 'astro:content';
import { isVisible } from './publishing';
import { courseAr } from '../i18n/content-ar';

type Lang = 'en' | 'ar';

/** URL slug of a lesson or post: the file name, without the ar/ folder. */
export const slugOf = (id: string) => id.replace(/^ar\//, '');

/** Address of a lesson. A lesson with no Arabic version yet links to its English page. */
export const lessonHref = (courseId: string, lesson: Lesson) =>
  lesson.data.lang === 'ar' ? `/ar/learn/${courseId}/${slugOf(lesson.id)}/` : `/learn/${courseId}/${lesson.id}/`;

export const courseHref = (lang: Lang, courseId: string) => (lang === 'ar' ? `/ar/learn/${courseId}/` : `/learn/${courseId}/`);

export type Lesson = CollectionEntry<'lessons'>;
export type Course = CollectionEntry<'courses'>;
export type Module = { title: string; order: number; lessons: Lesson[] };

/** Lessons are ordered by moduleOrder, then order. Their filename (without .md) is the URL slug. */
export const sortLessons = (lessons: Lesson[]) => [...lessons].sort((a, b) =>
  a.data.moduleOrder - b.data.moduleOrder || a.data.order - b.data.order || a.id.localeCompare(b.id));

export const groupModules = (lessons: Lesson[]): Module[] => {
  const modules = new Map<string, Module>();
  for (const lesson of sortLessons(lessons)) {
    const key = `${lesson.data.moduleOrder}:${lesson.data.module}`;
    if (!modules.has(key)) modules.set(key, { title: lesson.data.module, order: lesson.data.moduleOrder, lessons: [] });
    modules.get(key)!.lessons.push(lesson);
  }
  return [...modules.values()];
};

/**
 * Visible courses that have at least one visible lesson, with their lessons in order.
 * In Arabic, each lesson uses its Arabic version (src/content/lessons/ar/<same-file>.md) when there is one,
 * and falls back to the English lesson otherwise.
 */
export const loadCourses = async (lang: Lang = 'en') => {
  const [courses, lessons] = await Promise.all([getCollection('courses', isVisible), getCollection('lessons', isVisible)]);
  const english = lessons.filter((lesson) => lesson.data.lang === 'en');
  const arabic = new Map(lessons.filter((lesson) => lesson.data.lang === 'ar').map((lesson) => [slugOf(lesson.id), lesson]));
  const pick = (lesson: Lesson) => (lang === 'ar' ? arabic.get(lesson.id) ?? lesson : lesson);
  return courses
    .filter((course) => course.data.lang === 'en')
    .map((course) => ({
      course: lang === 'ar' ? { ...course, data: { ...course.data, ...(courseAr[course.id] ?? {}) } } : course,
      lessons: sortLessons(english.filter((lesson) => lesson.data.course.id === course.id)).map(pick),
    }))
    .filter(({ lessons: courseLessons }) => courseLessons.length > 0)
    .sort((a, b) => a.course.data.order - b.course.data.order);
};

export const levelLabel = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' } as const;
export const levelLabelAr = { beginner: 'مبتدئ', intermediate: 'متوسط', advanced: 'متقدم' } as const;

/** Minutes from a duration like "20 min"; 0 when missing or unreadable. */
export const durationMinutes = (lesson: Lesson) => Number.parseInt(lesson.data.duration ?? '', 10) || 0;

export const totalMinutes = (lessons: Lesson[]) => lessons.reduce((sum, lesson) => sum + durationMinutes(lesson), 0);

/** "3 h 20 min" style label for a number of minutes. */
export const formatMinutes = (minutes: number) => {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${hours} h ${rest} min` : `${hours} h`;
};

/** Lesson number inside its course, such as "3.2" for the second lesson of module 3. */
export const lessonNumbers = (modules: Module[]) => {
  const numbers = new Map<string, string>();
  modules.forEach((module, moduleIndex) => module.lessons.forEach((lesson, lessonIndex) => numbers.set(lesson.id, `${moduleIndex + 1}.${lessonIndex + 1}`)));
  return numbers;
};
