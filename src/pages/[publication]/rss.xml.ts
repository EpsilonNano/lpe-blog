import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import {
  getPublications,
  featureEnabled,
  base,
  entrySlug,
  type Publication,
} from '../../publications';
import { getPublishedPosts } from '../../lib/content';

export async function getStaticPaths() {
  return getPublications()
    .filter((p) => featureEnabled(p, 'rss'))
    .map((p) => ({
      params: { publication: p.slug },
      props: { publication: p },
    }));
}

export async function GET(context: APIContext) {
  const { publication } = context.props as { publication: Publication };
  const posts = await getPublishedPosts(publication.slug);
  // Channel link points at the publication home; item links are built from
  // base-prefixed paths and resolved against the site origin by @astrojs/rss.
  const site = new URL(`${base}/${publication.slug}/`, context.site ?? 'https://example.com');

  return rss({
    title: publication.name,
    description: publication.description,
    site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishDate,
      link: `${base}/${publication.slug}/posts/${entrySlug(post.id)}/`,
      categories: post.data.tags,
      author: post.data.author,
    })),
    customData: `<language>en-us</language>`,
  });
}
