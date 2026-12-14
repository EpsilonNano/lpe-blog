# LPE Blog

A multi-publication static site generator built with [Astro](https://astro.build). One repository and one GitHub Pages deployment can host any number of independent publications, each with its own URLs, branding, navigation, and feeds.

LPE Blog is for anyone who publishes in Markdown, whether school papers, clubs, or newsletters, and wants several independent publications from one repository without learning templates: write Markdown, describe each publication in one small config file, and push.

LPE Blog itself is a generic open-source project; its home page, documentation, and demo publication are for people considering the tool. **The Trojan** (the North Park Collegiate Students' Council publication) is its first real-world publication and lives at `/lpe-blog/the-trojan/`. The Trojan is a genuine student publication that happens to run on LPE Blog. It deliberately carries no LPE Blog branding (its config sets `footer.showAttribution: false`), so its readers go straight to `/the-trojan/` and never meet the platform pages.

## What's inside

| Path | Publication |
| --- | --- |
| `/lpe-blog/` | LPE Blog platform landing page |
| `/lpe-blog/docs/` | Full documentation |
| `/lpe-blog/the-trojan/` | The Trojan: NPC Students' Council publication |
| `/lpe-blog/demo/` | Demo publication (showcases every feature) |

Everything is static HTML generated at build time. There is no server, database, or client-side framework.

## Quick start

```bash
npm install
npm run dev       # dev server at http://localhost:4321/lpe-blog/
```

```bash
npm run build     # static build into dist/
npm run preview   # serve the production build locally
```

## How it works

- **Publications are data.** Each publication is one TypeScript file in `src/publications/` (auto-discovered) plus Markdown content in `src/content/<slug>/`.
- **One engine.** All publications share the same routes (`src/pages/[publication]/`), layouts, and components. Publication identity flows through explicit props, never through URL sniffing or globals.
- **Isolation by default.** Posts belong to exactly one publication. Homepages, search, and RSS are scoped per publication. Identical post slugs may exist in different publications.

```
src/
├── publications/         # Publication registry + one config per publication
│   ├── index.ts          #   auto-discovers every *.ts config in this folder
│   ├── types.ts
│   ├── the-trojan.ts
│   └── demo.ts
├── content/
│   ├── the-trojan/
│   │   ├── posts/        # Markdown posts (filename = URL slug)
│   │   ├── pages/        # Optional standalone pages (e.g. about.md)
│   │   └── images/
│   └── demo/…
├── pages/
│   ├── index.astro       # Platform landing page
│   ├── docs/             # Documentation
│   └── [publication]/    # All publication-scoped routes
├── components/           # Shared components (Header, Footer, PostCard, …)
├── layouts/              # Base + article layouts
└── styles/global.css     # One stylesheet, themed per publication via CSS variables
```

## Creating a publication

1. **Add a config** at `src/publications/my-pub.ts`:

   ```ts
   import type { Publication } from './types';

   const myPub: Publication = {
     slug: 'my-pub',                    // URL: /lpe-blog/my-pub/
     name: 'My Publication',
     description: 'What this publication is about.',
     organization: 'My Organization',
     theme: { accent: '#0b5fff', accentDark: '#6ea8ff' },
     nav: [{ label: 'About', href: '/about/' }],
     features: { search: true, rss: true },
   };

   export default myPub;
   ```

2. **Add content**:

   ```bash
   mkdir -p src/content/my-pub/posts
   ```

   ```markdown
   ---
   title: "Hello, world"
   description: "My first post."
   publishDate: 2026-12-01
   author: "Your Name"
   tags: ["news"]
   ---

   Write in Markdown.
   ```

3. **Build.** The publication is live at `/lpe-blog/my-pub/` with a homepage, post pages, search, and RSS. No engine changes required. The header carries a search bar that queries the publication's index as you type; `/<pub>/search/` is the full search page (its results are rendered with JavaScript).

Slugs must be lowercase letters, digits, and hyphens, and may not use reserved platform slugs (`docs`, `about`, `blog`, `404`, `posts`, …). The build fails with a clear error otherwise.

## Writing posts

- Posts live in `src/content/<publication>/posts/<slug>.md`; the filename becomes the URL slug.
- Frontmatter: `title`, `description` (≤ 200 chars), `publishDate`, `author` (default `Staff`), `tags`, `draft`, optional `thumbnail`. See `src/content/the-trojan/posts/template.md` for a fully commented example.
- Images live in `src/content/<publication>/images/` and are referenced relatively (`../images/photo.webp`); they're optimized at build time.
- `draft: true` hides a post everywhere (listings, feeds, search, output).

## Images in posts

Images are ordinary Markdown, embedded wherever they belong in the story. Put files in `src/content/<publication>/images/` and reference them with a relative path:

```markdown
![Wide shot of the lit stage](../images/stage.webp)

*Opening number*
```

- The `![...]` text is the alt text. Write it for every image. A caption is just an italic line in the paragraph right after the image.
- Images are optimized at build time, and because they're ordinary relative references they also render correctly when browsing the repository on GitHub. Only commit images you're allowed to make public.

For full-resolution originals that live elsewhere, link out in the Markdown body instead of committing large files, wherever it fits in the story (near the top often works best), and say so nearby if access is restricted:

```markdown
[View the full gallery](https://example.com/gallery). Access requires a school account.
```

For a "full album" link, point it at a Drive folder shared with the intended audience or a school-gated Microsoft SharePoint gallery. LPE Blog never proxies or embeds private assets; authentication is handled entirely by the external service.

## Configuration reference

| Field | Type | Description |
| --- | --- | --- |
| `slug` | string, required | URL slug; lowercase, digits, hyphens |
| `name` | string, required | Display name |
| `description` | string, required | One-liner (SEO + showcase cards) |
| `organization` | string? | Publisher; used in copyright and structured data |
| `logo` / `favicon` / `touchIcon` | string? | Paths under `public/`, e.g. `publications/my-pub/logo.svg` |
| `theme.accent` / `theme.accentDark` | string? | Accent color in light/dark mode |
| `cover` | string? | Landscape image in `public/`, e.g. `publications/my-pub/cover.webp`. Shown in the directory and publication header. |
| `nav` | `{ label, href }[]?` | `/`-rooted hrefs resolve inside the publication; absolute URLs are used as-is. Defaults to Home. |
| `footer.text` | string? | Copyright line |
| `footer.showAttribution` | boolean? | Show "Powered by LPE Blog" (default `true`) |
| `socials` | `{ label, href }[]?` | Footer links |
| `seo` | `{ title, description, image }?` | SEO overrides |
| `features` | object? | `search` and `rss` each default to `true`. `search` adds the header search bar and `/search/` page |
| `listed` | boolean? | Show in the platform showcase (default `true`) |

## Forking / redeploying elsewhere

1. Change `site` and `base` in `astro.config.mjs` (all internal links derive from `base`).
2. `npm install`, commit `package-lock.json`.
3. In **Settings → Pages**, set the source to **GitHub Actions**. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`.

## Documentation

Full documentation (routing, theming, feeds, deployment) lives at [`/lpe-blog/docs/`](https://epsilonnano.github.io/lpe-blog/docs/) and in [`src/pages/docs/index.astro`](src/pages/docs/index.astro).

