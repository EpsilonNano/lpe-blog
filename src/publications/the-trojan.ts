import type { Publication } from './types';

const theTrojan: Publication = {
  slug: 'the-trojan',
  name: 'The Trojan',
  description:
    'Stories and news from the North Park Collegiate Students\' Council.',
  organization: 'North Park Collegiate Students\' Council',
  logo: 'publications/the-trojan/logo.svg',
  favicon: 'publications/the-trojan/favicon.svg',
  touchIcon: 'publications/the-trojan/apple-touch-icon.png',
  theme: {
    // The Trojan's existing green, with a brighter shade for dark mode.
    accent: '#108342',
    accentDark: '#3fd08c',
  },
  nav: [
    { label: 'About', href: '/about/' },
    { label: 'Tags', href: '/tags/' },
    { label: 'Archive', href: '/archive/' },
    { label: 'Gallery', href: '/gallery/' },
    { label: 'Search', href: '/search/' },
  ],
  footer: {
    text: 'North Park Collegiate Students\' Council',
    showAttribution: false,
  },
  socials: [],
  features: {
    gallery: true,
    tags: true,
    archive: true,
    search: true,
    rss: true,
  },
  listed: true,
};

export default theTrojan;
