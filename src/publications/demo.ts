import type { Publication } from './types';

const demo: Publication = {
  slug: 'demo',
  name: 'LPE Demo',
  description:
    'The demo publication: example posts, a photo gallery, and the usual site features.',
  organization: 'LPE Blog project',
  logo: 'publications/demo/logo.svg',
  favicon: 'publications/demo/favicon.svg',
  touchIcon: 'publications/demo/apple-touch-icon.png',
  theme: {
    accent: '#0f766e',
    accentDark: '#5eead4',
  },
  nav: [
    { label: 'About', href: '/about/' },
    { label: 'Tags', href: '/tags/' },
    { label: 'Archive', href: '/archive/' },
    { label: 'Gallery', href: '/gallery/' },
    { label: 'Search', href: '/search/' },
  ],
  footer: {
    text: 'LPE Demo — a sample publication',
    showAttribution: true,
  },
  socials: [
    { label: 'GitHub', href: 'https://github.com/EpsilonNano/lpe-blog' },
  ],
  features: {
    gallery: true,
    tags: true,
    archive: true,
    search: true,
    rss: true,
  },
  listed: true,
};

export default demo;
