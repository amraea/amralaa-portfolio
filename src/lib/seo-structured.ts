interface Crumb { name: string; path: string }
const fallbackSite = 'https://amralaa.site';

/** Render only visible, linked ancestors; do not invent a category URL. */
export function breadcrumbSchema(site: URL | undefined, links: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: links.map(({ name, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: new URL(path, site ?? fallbackSite).href,
    })),
  };
}

/** Keep JSON-LD data inert even if editorial text contains HTML. */
export function jsonLd(value: unknown) {
  return JSON.stringify(value).replaceAll('<', '\\u003c');
}

const SITE = 'https://amralaa.site';
export const authorRef = { '@type': 'Person', '@id': `${SITE}/#person`, name: 'Amr AlaaEldin Ahmed', url: `${SITE}/` };

/** ISO-8601 duration from minutes (e.g. 95 -> PT1H35M). */
export const isoDuration = (minutes: number) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `PT${h ? `${h}H` : ''}${m || !h ? `${m}M` : ''}`;
};

interface CourseInput {
  name: string; description: string; url: string; lang: string;
  level?: string; minutes?: number; lessons?: { name: string; url: string }[];
}

/** Free online course, taught by Amr, for Google's course rich results. */
export function courseSchema({ name, description, url, lang, level, minutes, lessons = [] }: CourseInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    '@id': `${url}#course`,
    name,
    description,
    url,
    inLanguage: lang,
    ...(level ? { educationalLevel: level } : {}),
    isAccessibleForFree: true,
    provider: authorRef,
    author: authorRef,
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD', category: 'Free', availability: 'https://schema.org/InStock', url },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'Online',
      ...(minutes ? { courseWorkload: isoDuration(minutes) } : {}),
      instructor: authorRef,
    },
    ...(lessons.length ? {
      syllabusSections: lessons.slice(0, 60).map(({ name: lessonName, url: lessonUrl }) => ({ '@type': 'Syllabus', name: lessonName, url: lessonUrl })),
    } : {}),
  };
}

interface LessonInput {
  name: string; description: string; url: string; lang: string;
  minutes?: number; course: { name: string; url: string }; position?: number; keywords?: string[];
}

/** A single lesson inside a course. */
export function lessonSchema({ name, description, url, lang, minutes, course, position, keywords = [] }: LessonInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name,
    description,
    url,
    inLanguage: lang,
    learningResourceType: 'Lesson',
    isAccessibleForFree: true,
    author: authorRef,
    ...(minutes ? { timeRequired: isoDuration(minutes) } : {}),
    ...(position ? { position } : {}),
    ...(keywords.length ? { keywords: keywords.join(', ') } : {}),
    isPartOf: { '@type': 'Course', '@id': `${course.url}#course`, name: course.name, url: course.url },
  };
}

/** Site-wide WebSite entity with the Pagefind search page as SearchAction. */
export function websiteSchema(lang: string) {
  const base = lang === 'ar' ? `${SITE}/ar/` : `${SITE}/`;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE}/#website`,
    name: lang === 'ar' ? 'عمرو علاء الدين أحمد' : 'Amr AlaaEldin Ahmed',
    url: base,
    inLanguage: lang,
    publisher: authorRef,
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${base}search/?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };
}
