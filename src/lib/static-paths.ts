import { getPublications, type Publication } from '../publications';

/** getStaticPaths helper for routes scoped to /[publication]/. */
export function publicationPaths(): { params: { publication: string }; props: { publication: Publication } }[] {
  return getPublications().map((publication) => ({
    params: { publication: publication.slug },
    props: { publication },
  }));
}
