import { loadPosts, postHref, type Post } from './posts';
import { slugOf } from './courses';

type Lang = 'en' | 'ar';

/**
 * Articles in the same topic group (category), oldest first, so a reader can go through a
 * topic in order with "Previous" and "Next" links. Uses the reader's language list, which
 * falls back to the English article where no Arabic version exists.
 */
export const seriesNav = async (post: Post, lang: Lang) => {
  const list = (await loadPosts(lang))
    .filter((item) => item.data.category === post.data.category)
    .sort((a, b) => a.data.date.valueOf() - b.data.date.valueOf() || a.data.title.localeCompare(b.data.title));
  const index = list.findIndex((item) => slugOf(item.id) === slugOf(post.id));
  if (index < 0 || list.length < 2) return null;
  const link = (item?: Post) => (item ? { title: item.data.title, href: postHref(item), lang: item.data.lang } : undefined);
  return { position: index + 1, total: list.length, prev: link(list[index - 1]), next: link(list[index + 1]) };
};
