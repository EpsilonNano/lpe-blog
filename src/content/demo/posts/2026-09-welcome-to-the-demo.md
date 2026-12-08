---
title: "Welcome to the LPE Demo"
description: "What this demo publication is for, plus a look at the Markdown features LPE Blog supports."
publishDate: 2026-09-05
author: "LPE Blog Team"
tags: ["demo", "markdown"]
---

This site is a working example of what [LPE Blog](/lpe-blog/) can do. It runs on the same code as every other publication. Nothing here is wired up specially for the demo.

## What is LPE Blog?

LPE Blog is a static blogging tool built on [Astro](https://astro.build). A publication is a config file plus a folder of Markdown. There are no new templates to write and no theme to install.

## Markdown features

Standard Markdown works:

- **Bold**, *italic*, and ~~strikethrough~~ text
- [Links](https://github.com/EpsilonNano/lpe-blog) to anywhere
- Inline `code` and fenced code blocks with language hints:

```ts
const publication = {
  slug: 'my-pub',
  name: 'My Publication',
  description: 'A publication built with LPE Blog.',
};
```

- Lists, blockquotes, and tables:

| Feature        | Supported |
| -------------- | --------- |
| Draft posts    | Yes       |
| Tags           | Yes       |
| RSS            | Yes       |
| Search         | Yes       |

> "The best blog engine is the one you never have to think about."
> — Every maintainer, probably

## Drafts

Set `draft: true` in a post's frontmatter and it disappears from builds, feeds, and listings. Handy for work in progress.
