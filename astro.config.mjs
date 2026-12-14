import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const base = '/lpe-blog';

export default defineConfig({
  site: 'https://EpsilonNano.github.io',
  base,
  // 'ignore' keeps both /x and /x/ working. 'always' 404s file-like endpoints
  // (rss.xml, search-index.json) in the dev server and on static hosts that
  // redirect to a slash form which does not exist on disk.
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // Exclude the 404 and search pages from the sitemap.
      filter: (page) => {
        const path = new URL(page).pathname;
        if (path.endsWith('/404/') || path.endsWith('/404.html')) return false;
        if (path.endsWith('/search/')) return false;
        return true;
      },
    }),
  ],
});
