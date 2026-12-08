import type { APIRoute } from 'astro';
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
    .filter((p) => featureEnabled(p, 'search'))
    .map((p) => ({
      params: { publication: p.slug },
      props: { publication: p },
    }));
}

export const GET: APIRoute = async ({ props }) => {
  const { publication } = props as { publication: Publication };
  const posts = await getPublishedPosts(publication.slug);
  const index = posts.map((post) => ({
    title: post.data.title,
    description: post.data.description,
    author: post.data.author,
    tags: post.data.tags,
    date: post.data.publishDate.toISOString().slice(0, 10),
    url: `${base}/${publication.slug}/posts/${entrySlug(post.id)}/`,
  }));
  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
