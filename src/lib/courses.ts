import { getCollection, type CollectionEntry } from 'astro:content';
import { isVisible } from './publishing';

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

/** Visible courses that have at least one visible lesson, with their lessons in order. */
export const loadCourses = async () => {
  const [courses, lessons] = await Promise.all([getCollection('courses', isVisible), getCollection('lessons', isVisible)]);
  return courses
    .map((course) => ({ course, lessons: sortLessons(lessons.filter((lesson) => lesson.data.course.id === course.id)) }))
    .filter(({ lessons: courseLessons }) => courseLessons.length > 0)
    .sort((a, b) => a.course.data.order - b.course.data.order);
};

export const levelLabel = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' } as const;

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
