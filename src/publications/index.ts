/**
 * Central publication registry.
 *
 * Every `*.ts` file in this directory (other than this one and `types.ts`)
 * is loaded automatically via `import.meta.glob` and must default-export a
 * {@link Publication} object. Adding a new publication therefore requires
 * no changes to this file or any shared template — only a new file here,
 * plus Markdown content under `src/content/<slug>/`.
 */

import type { Publication } from './types';

export type { Publication } from './types';
export type {
  PublicationNavLink,
  SocialLink,
  PublicationTheme,
  PublicationFeatures,
  PublicationFooter,
  PublicationSeo,
} from './types';

/** Slugs that may not be used by publications because the platform owns them. */
export const RESERVED_SLUGS = [
  'docs',
  'about',
  'blog',
  '404',
  'posts',
  'tags',
  'archive',
  'gallery',
  'search',
  'rss.xml',
  'subscribe',
  'favicon.ico',
] as const;

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const modules = import.meta.glob<{ default?: Publication }>('./*.ts', {
  eager: true,
});

function loadPublications(): Publication[] {
  const publications: Publication[] = [];

  for (const [path, mod] of Object.entries(modules)) {
    if (path === './index.ts' || path === './types.ts') continue;
    const config = mod.default;
    if (!config) {
      throw new Error(`Publication config ${path} must default-export a Publication object.`);
    }
    publications.push(config);
  }

  const seen = new Set<string>();
  for (const publication of publications) {
    if (!SLUG_PATTERN.test(publication.slug)) {
      throw new Error(
        `Invalid publication slug "${publication.slug}". Use lowercase letters, digits, and hyphens.`
      );
    }
    if ((RESERVED_SLUGS as readonly string[]).includes(publication.slug)) {
      throw new Error(
        `Publication slug "${publication.slug}" is reserved for the platform. Choose another slug.`
      );
    }
    if (seen.has(publication.slug)) {
      throw new Error(`Duplicate publication slug "${publication.slug}".`);
    }
    seen.add(publication.slug);
  }

  return publications.sort((a, b) => a.name.localeCompare(b.name));
}

const publications: Publication[] = loadPublications();

/** All registered publications (sorted by name). */
export function getPublications(): Publication[] {
  return publications;
}

/** Look up a publication by slug, or undefined if it doesn't exist. */
export function getPublication(slug: string | undefined): Publication | undefined {
  return publications.find((p) => p.slug === slug);
}

/** Base path (without origin) of the site, e.g. "/lpe-blog". */
export const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Absolute base path of a publication, e.g. "/lpe-blog/the-trojan". */
export function publicationBase(publication: Publication): string {
  return `${base}/${publication.slug}`;
}

/** Resolve a publication-relative href against the publication root. */
export function resolveHref(publication: Publication, href: string): string {
  if (/^(https?:)?\/\//.test(href) || href.startsWith('mailto:') || href.startsWith('#')) {
    return href;
  }
  if (href.startsWith('/')) {
    return `${publicationBase(publication)}${href}`;
  }
  return `${publicationBase(publication)}/${href}`;
}

/** Default-on feature check. */
export function featureEnabled(
  publication: Publication,
  feature: keyof NonNullable<Publication['features']>
): boolean {
  return publication.features?.[feature] !== false;
}

/** Resolved navigation for a publication (publication-relative hrefs resolved). */
export function resolveNav(
  publication: Publication
): { label: string; href: string; external: boolean }[] {
  const nav = publication.nav ?? [{ label: 'Home', href: '/' }];
  return nav.map((item) => {
    const external = /^(https?:)?\/\//.test(item.href);
    return {
      label: item.label,
      href: external ? item.href : resolveHref(publication, item.href),
      external,
    };
  });
}

/** Extract the publication slug from a content entry id like "the-trojan/my-post". */
export function publicationOfId(id: string): string {
  return id.split('/')[0];
}

/**
 * Extract the slug of a content entry within its publication.
 * Entry ids look like "<publication>/posts/<slug>" or "<publication>/pages/<slug>",
 * so the first two segments are dropped.
 */
export function entrySlug(id: string): string {
  return id.split('/').slice(2).join('/');
}

/** Slugify a tag for use in URLs. */
export function tagSlug(tag: string): string {
  return tag
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/** Publication filtered by content entry id. */
export function publicationForId(id: string): Publication | undefined {
  return getPublication(publicationOfId(id));
}
