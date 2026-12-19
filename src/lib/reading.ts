import { readFileSync } from 'node:fs';

const WORDS_PER_MINUTE = { en: 220, ar: 180 } as const;

const stripMarkdown = (text: string) => text
  .replace(/^---[\s\S]*?\n---\s*/, ' ')       // front matter
  .replace(/```[\s\S]*?```/g, ' ')            // code blocks
  .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')      // images
  .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')    // links keep their text
  .replace(/<[^>]+>/g, ' ')                   // inline HTML
  .replace(/[#>*_`|~-]+/g, ' ');

const countWords = (text: string) => stripMarkdown(text).split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;

/** Reading time for Markdown text: about 220 words a minute in English and 180 in Arabic. */
export const readingMinutes = (body = '', lang: 'en' | 'ar' = 'en') =>
  Math.max(1, Math.round(countWords(body) / WORDS_PER_MINUTE[lang]));

type Entry = { body?: string; filePath?: string; data: { lang?: 'en' | 'ar' } };
const cache = new Map<string, number>();

/**
 * Reading time for a content entry. Uses the entry body when the loader kept it,
 * otherwise reads the Markdown file itself (the body can arrive empty, which made
 * every article show "1 min read").
 */
export const entryMinutes = (entry: Entry) => {
  const key = entry.filePath ?? entry.body ?? '';
  const hit = cache.get(key);
  if (hit) return hit;
  let text = entry.body ?? '';
  if (countWords(text) < 40 && entry.filePath) {
    try { text = readFileSync(entry.filePath, 'utf8'); } catch { /* keep the body we have */ }
  }
  const minutes = readingMinutes(text, entry.data.lang ?? 'en');
  cache.set(key, minutes);
  return minutes;
};

export const categorySlug = (category: string) => category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
