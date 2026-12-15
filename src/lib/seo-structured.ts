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
