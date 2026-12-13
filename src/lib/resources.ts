import { getCollection, type CollectionEntry } from 'astro:content';
import { isVisible } from './publishing';
import { slugOf } from './courses';

type Lang = 'en' | 'ar';
export type Resource = CollectionEntry<'resources'>;

export const resourceHref = (lang: Lang, slug: string) => (lang === 'ar' ? `/ar/resources/${slug}/` : `/resources/${slug}/`);

/** Visible resources for one language, in their set order. Arabic falls back to English where no translation exists. */
export const loadResources = async (lang: Lang = 'en') => {
  const all = (await getCollection('resources', isVisible)).sort((a, b) => a.data.order - b.data.order);
  const english = all.filter((r) => r.data.lang === 'en');
  if (lang === 'en') return english;
  const arabic = new Map(all.filter((r) => r.data.lang === 'ar').map((r) => [slugOf(r.id), r]));
  return english.map((r) => arabic.get(r.id) ?? r);
};

export const ownResources = async (lang: Lang) =>
  (await getCollection('resources', isVisible)).filter((r) => r.data.lang === lang);

export const kindLabel: Record<Lang, Record<Resource['data']['kind'], string>> = {
  en: { 'cheat-sheet': 'Cheat sheet', guide: 'Guide', cases: 'Real-work cases', tips: 'Tips' },
  ar: { 'cheat-sheet': 'ورقة مراجعة', guide: 'دليل', cases: 'حالات من الواقع العملي', tips: 'نصائح' },
};

/** Bundles group resources, lessons and the interview section for one goal. Items are resource slugs or site paths. */
export const bundles: { id: string; en: { title: string; text: string }; ar: { title: string; text: string }; items: string[] }[] = [
  {
    id: 'starter',
    en: { title: 'Starting SAP FICO', text: 'For fresh graduates and accountants moving into SAP.' },
    ar: { title: 'بداية SAP FICO', text: 'لحديثي التخرج والمحاسبين المنتقلين إلى SAP.' },
    items: ['fico-one-page-cheat-sheet', 'journal-entries-cheat-sheet', '/learn/sap-fi-foundations/', 'fico-submodule-guides', '/interview/'],
  },
  {
    id: 'interview',
    en: { title: 'Interview week', text: 'Everything to revise in the days before a FICO interview.' },
    ar: { title: 'أسبوع المقابلة', text: 'كل ما تراجعه في الأيام التي تسبق مقابلة FICO.' },
    items: ['/interview/', 'fico-incidents-part-1', 'fico-incidents-part-2', 'ecc-to-s4hana-finance-changes', 'fico-tips-and-tricks'],
  },
  {
    id: 'support',
    en: { title: 'Support and month-end', text: 'For consultants and key users who solve tickets and close the books.' },
    ar: { title: 'الدعم والإقفال الشهري', text: 'للاستشاريين والمستخدمين الرئيسيين الذين يحلون المشكلات ويقفلون الدفاتر.' },
    items: ['fico-incidents-part-1', 'fico-incidents-part-2', '/learn/sap-fi-subledgers-and-closing/', 'fico-tips-and-tricks', 'journal-entries-cheat-sheet'],
  },
  {
    id: 's4',
    en: { title: 'Moving to S/4HANA', text: 'What changes in finance and controlling, and the new AI layer.' },
    ar: { title: 'الانتقال إلى S/4HANA', text: 'ما الذي يتغير في المالية والتكاليف، وطبقة الذكاء الاصطناعي الجديدة.' },
    items: ['ecc-to-s4hana-finance-changes', '/learn/sap-co-controlling/', '/learn/sap-joule-ai/', 'fico-submodule-guides'],
  },
];
