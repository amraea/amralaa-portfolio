import { env } from 'node:process';

/** Drafts are visible on the preview site and in local dev, never on the live build. */
export const showDrafts = env.SITE_ENV === 'preview' || import.meta.env.DEV;

export const isVisible = ({ data }: { data: { draft?: boolean } }) => showDrafts || !data.draft;

export const formatDate = (date: Date, lang: 'en' | 'ar' = 'en') =>
  new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
