export type Lang = 'en' | 'ar';

/** Path of a page in the given language. English lives at the root, Arabic under /ar. */
export const localePath = (lang: Lang, path: string) => (lang === 'ar' ? `/ar${path === '/' ? '/' : path}` : path);

/** Strip the /ar prefix from a path. */
export const basePath = (path: string) => (path === '/ar' || path === '/ar/' ? '/' : path.replace(/^\/ar(?=\/)/, ''));

export const otherLang = (lang: Lang): Lang => (lang === 'ar' ? 'en' : 'ar');

export const numberLabel = (lang: Lang, value: number) => new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en').format(value);

const en = {
  brandName: 'AMR ALAAELDIN AHMED',
  brandTag: 'Finance × SAP',
  nav: { home: 'Home', blog: 'Blog', learn: 'Courses', build: 'Practice', cv: 'Download CV', switchTo: 'العربية', switchLabel: 'Read this page in Arabic', menu: 'Menu', mainNav: 'Main navigation', mobileNav: 'Mobile navigation', openMenu: 'Open navigation menu', search: 'Search', searchLabel: 'Search the site', exams: 'Exams', interview: 'Interview', resources: 'Resources', account: 'My account', start: 'Start here', learnMenu: 'Learn', learnHub: 'All learning', topics: 'Topics', work: 'Work with me', glossary: 'Glossary', downloads: 'Free downloads' },
  footer: { tagline: 'Finance × SAP × Business Transformation', backToTop: 'Back to top ↑' },
  minRead: (n: number) => `${n} min read`,
  minutes: (m: number) => {
    if (m < 60) return `${m} min`;
    const h = Math.floor(m / 60);
    const rest = m % 60;
    return rest ? `${h} h ${rest} min` : `${h} h`;
  },
};

const ar: typeof en = {
  brandName: 'عمرو علاء الدين أحمد',
  brandTag: 'المالية × SAP',
  nav: { home: 'الرئيسية', blog: 'المدونة', learn: 'الكورسات', build: 'تطبيق عملي', cv: 'تحميل السيرة الذاتية', switchTo: 'English', switchLabel: 'Read this page in English', menu: 'القائمة', mainNav: 'القائمة الرئيسية', mobileNav: 'قائمة الجوال', openMenu: 'افتح القائمة', search: 'بحث', searchLabel: 'ابحث في الموقع', exams: 'الامتحانات', interview: 'المقابلات', resources: 'الموارد', account: 'حسابي', start: 'ابدأ من هنا', learnMenu: 'تعلّم', learnHub: 'كل مسارات التعلّم', topics: 'الموضوعات', work: 'اعمل معايا', glossary: 'قاموس المصطلحات', downloads: 'ملفات مجانية' },
  footer: { tagline: 'المالية × SAP × التحول المؤسسي', backToTop: 'العودة للأعلى ↑' },
  minRead: (n: number) => (n <= 1 ? 'قراءة في دقيقة' : n === 2 ? 'قراءة في دقيقتين' : n <= 10 ? `قراءة في ${n} دقائق` : `قراءة في ${n} دقيقة`),
  minutes: (m: number) => {
    const mins = (n: number) => (n === 1 ? 'دقيقة' : n === 2 ? 'دقيقتان' : n <= 10 ? `${n} دقائق` : `${n} دقيقة`);
    if (m < 60) return mins(m);
    const h = Math.floor(m / 60);
    const rest = m % 60;
    const hours = h === 1 ? 'ساعة' : h === 2 ? 'ساعتان' : h <= 10 ? `${h} ساعات` : `${h} ساعة`;
    return rest ? `${hours} و${mins(rest)}` : hours;
  },
};

export const ui = { en, ar };
export const t = (lang: Lang) => ui[lang];

/** Arabic count phrase: 1 درس واحد, 2 درسان, 3-10 دروس, 11+ درسًا. */
export function arCount(n: number, one: string, two: string, few: string, many: string): string {
  if (n === 1) return `${one} واحد${one.endsWith('ة') ? 'ة' : ''}`;
  if (n === 2) return two;
  if (n >= 3 && n <= 10) return `${n} ${few}`;
  return `${n} ${many}`;
}
