/**
 * Type definitions for LPE Blog publications.
 *
 * A publication is a self-contained site (name, branding, navigation,
 * content, feeds) hosted under `/<slug>/` inside a single LPE Blog build.
 * See `src/publications/index.ts` for the registry and the documentation
 * at /docs/ for a full authoring guide.
 */

export interface PublicationNavLink {
  /** Visible label. */
  label: string;
  /**
   * Publication-relative path such as `/about/` (resolved against
   * `/<slug>/`), or a fully-qualified external URL (http/https) used as-is.
   */
  href: string;
}

export interface SocialLink {
  /** Short label, e.g. "Instagram". */
  label: string;
  /** Full URL. */
  href: string;
}

export interface PublicationTheme {
  /** Accent color used in light mode (any valid CSS color). */
  accent: string;
  /** Accent color used in dark mode. Defaults to `accent`. */
  accentDark?: string;
}

export interface PublicationFeatures {
  /** Photo gallery support (post galleries + /gallery/ page). Default: true. */
  gallery?: boolean;
  /** Tag index and per-tag pages. Default: true. */
  tags?: boolean;
  /** Archive page listing all posts. Default: true. */
  archive?: boolean;
  /** Client-side site search. Default: true. */
  search?: boolean;
  /** RSS feed at /<slug>/rss.xml. Default: true. */
  rss?: boolean;
}

export interface PublicationFooter {
  /** Copyright line, e.g. "North Park Collegiate Students' Council". */
  text?: string;
  /**
   * Show a small "Powered by LPE Blog" attribution in the footer.
   * Default: true.
   */
  showAttribution?: boolean;
}

export interface PublicationSeo {
  /** Overrides the default document title template. */
  title?: string;
  /** Default meta description. Falls back to the publication description. */
  description?: string;
  /** Default Open Graph image, relative to the site base or absolute URL. */
  image?: string;
}

export interface Publication {
  /** URL slug, e.g. "the-trojan". Lowercase letters, digits, hyphens. */
  slug: string;
  /** Display name, e.g. "The Trojan". */
  name: string;
  /** One-sentence description used for SEO and the platform showcase. */
  description: string;
  /** Organization or author behind the publication. */
  organization?: string;
  /** Logo path relative to the site base, e.g. "publications/the-trojan/logo.svg". */
  logo?: string;
  /** Favicon path relative to the site base. Falls back to the platform default. */
  favicon?: string;
  /** Apple touch icon path relative to the site base. Falls back to the platform default. */
  touchIcon?: string;
  /** Theme colors. */
  theme?: PublicationTheme;
  /**
   * Navigation links. Publication-relative hrefs (starting with `/`) are
   * resolved against the publication root. Defaults to `[{ label: 'Home', href: '/' }]`
   * plus Archive when the archive feature is enabled.
   */
  nav?: PublicationNavLink[];
  footer?: PublicationFooter;
  /** Social links shown in the footer. */
  socials?: SocialLink[];
  seo?: PublicationSeo;
  features?: PublicationFeatures;
  /**
   * When false, the publication is hidden from the platform showcase and
   * cannot be discovered from the platform pages. Default: true.
   */
  listed?: boolean;
}
