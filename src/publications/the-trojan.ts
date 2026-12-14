import type { Publication } from './types';

const theTrojan: Publication = {
  slug: 'the-trojan',
  name: 'The Trojan',
  description:
    'Stories and news from the North Park Collegiate Students\' Council.',
  organization: 'North Park Collegiate Students\' Council',
  logo: 'publications/the-trojan/logo.svg',
  // Cropped monochrome: https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05
  cover: 'publications/the-trojan/cover.webp',
  favicon: 'publications/the-trojan/favicon.svg',
  touchIcon: 'publications/the-trojan/apple-touch-icon.png',
  theme: {
    // The Trojan's existing green, with a brighter shade for dark mode.
    accent: '#108342',
    accentDark: '#3fd08c',
  },
  nav: [{ label: 'About', href: '/about/' }],
  footer: {
    text: 'North Park Collegiate Students\' Council',
    showAttribution: false,
  },
  socials: [],
  features: {
    search: true,
    rss: true,
  },
  listed: true,
};

export default theTrojan;
