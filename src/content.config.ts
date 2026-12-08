import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  // Each post lives at src/content/<publication>/posts/<slug>.md and its
  // collection id is "<publication>/<slug>", which is how posts are scoped
  // to their publication at build time.
  loader: glob({ pattern: '*/posts/*.md', base: './src/content' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      description: z.string().max(200),
      publishDate: z.coerce.date(),
      author: z.string().default('Staff'),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      thumbnail: image().optional(),
      gallery: z
        .array(
          z.object({
            src: image(),
            alt: z.string().min(1),
            caption: z.string().optional(),
          })
        )
        .optional(),
      externalGallery: z
        .object({
          url: z.string().url(),
          label: z.string().default('View full gallery'),
          accessNotice: z.string().optional(),
        })
        .optional(),
    }),
});

const pages = defineCollection({
  // Optional publication-specific pages. Each markdown file at
  // src/content/<publication>/pages/<slug>.md is served at /<publication>/<slug>/.
  loader: glob({ pattern: '*/pages/*.md', base: './src/content' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().max(200).optional(),
  }),
});

export const collections = { posts, pages };
