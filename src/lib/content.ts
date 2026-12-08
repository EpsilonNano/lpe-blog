/**
 * Shared content queries. Everything here is scoped per publication;
 * posts from different publications never mix.
 */

import { getCollection, type CollectionEntry } from 'astro:content';
import {
  getPublication,
  publicationOfId,
  entrySlug,
  tagSlug,
  type Publication,
} from '../publications';

export type Post = CollectionEntry<'posts'>;

/** Slug of a post within its publication ("2026-11-news" from "the-trojan/posts/2026-11-news"). */
export function postSlug(post: Post): string {
  return entrySlug(post.id);
}

/** The publication a post belongs to. Always defined for valid content. */
export function postPublication(post: Post): Publication | undefined {
  return getPublication(publicationOfId(post.id));
}

/** All non-draft posts, newest first, optionally scoped to one publication. */
export async function getPublishedPosts(publicationSlug?: string): Promise<Post[]> {
  const posts = await getCollection('posts', ({ id, data }) => {
    if (data.draft) return false;
    if (publicationSlug && publicationOfId(id) !== publicationSlug) return false;
    return true;
  });
  return posts.sort(
    (a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf()
  );
}

/** Count of posts per tag for a publication: Map<tagSlug, { tag, count }>. */
export function collectTags(posts: Post[]): Map<string, { tag: string; count: number }> {
  const tags = new Map<string, { tag: string; count: number }>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      const slug = tagSlug(tag);
      if (!slug) continue;
      const existing = tags.get(slug);
      if (existing) existing.count += 1;
      else tags.set(slug, { tag, count: 1 });
    }
  }
  return tags;
}

/** Posts in one publication that carry a given (slugified) tag. */
export function postsWithTag(posts: Post[], tag: string): Post[] {
  const slug = tagSlug(tag);
  return posts.filter((post) => post.data.tags.some((t) => tagSlug(t) === slug));
}
