import { getCollection, type CollectionEntry } from 'astro:content';
import { isVisible } from './publishing';
import { slugOf } from './courses';

type Lang = 'en' | 'ar';
export type Post = CollectionEntry<'blog'>;

const byDate = (a: Post, b: Post) => b.data.date.valueOf() - a.data.date.valueOf() || a.data.title.localeCompare(b.data.title);

/** Address of an article. Arabic articles live in src/content/blog/ar/ and are served under /ar/blog/. */
export const postHref = (post: Post) => (post.data.lang === 'ar' ? `/ar/blog/${slugOf(post.id)}/` : `/blog/${post.id}/`);

/**
 * Visible articles for one language, newest first.
 * The Arabic list uses each article's Arabic version when there is one and falls back to the English article otherwise.
 */
export const loadPosts = async (lang: Lang = 'en') => {
  const all = await getCollection('blog', isVisible);
  const english = all.filter((post) => post.data.lang === 'en');
  if (lang === 'en') return english.sort(byDate);
  const arabic = all.filter((post) => post.data.lang === 'ar');
  const translated = new Set(arabic.map((post) => slugOf(post.id)));
  return [...arabic, ...english.filter((post) => !translated.has(post.id))].sort(byDate);
};

/** Only the articles written in this language, for building their pages. */
export const ownPosts = async (lang: Lang) => (await getCollection('blog', isVisible)).filter((post) => post.data.lang === lang).sort(byDate);

/** Path of the same article in the other language, when it exists. */
export const alternatePostPath = async (post: Post) => {
  const all = await getCollection('blog', isVisible);
  const slug = slugOf(post.id);
  const en = all.find((item) => item.data.lang === 'en' && item.id === slug);
  const ar = all.find((item) => item.data.lang === 'ar' && slugOf(item.id) === slug);
  return { en: en ? `/blog/${slug}/` : undefined, ar: ar ? `/ar/blog/${slug}/` : undefined };
};

export const categoryAr: Record<string, string> = {
  'SAP FI': 'SAP FI',
  'SAP CO': 'SAP CO',
  'S/4HANA Finance': 'S/4HANA المالية',
  'Finance & Controlling': 'المالية والتكاليف',
  'Data & Analytics': 'البيانات والتحليلات',
  'Career & Learning': 'المسار المهني والتعلم',
  'ERP & SAP': 'أنظمة ERP و SAP',
  'Egyptian Accounting Standards': 'معايير المحاسبة المصرية',
  IFRS: 'المعايير الدولية IFRS',
  'Cost & Industrial Accounting': 'محاسبة التكاليف والمحاسبة الصناعية',
  'Commercial Accounting': 'المحاسبة التجارية',
  'Digital Transformation': 'التحول الرقمي',
  'Financial Reporting': 'التقارير المالية',
  'Financial Analysis': 'التحليل المالي',
};
