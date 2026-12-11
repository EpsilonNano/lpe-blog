---
title: "Photos in Posts"
description: "Embedding images in LPE Blog posts: place them anywhere in the Markdown, add alt text and captions, and link out to a full-resolution gallery when originals live elsewhere."
publishDate: 2026-10-18
author: "LPE Blog Team"
tags: ["demo", "photos"]
---

Images go in the post itself, like in any Markdown file. Put them in `src/content/<publication>/images/` and embed them with a relative path wherever they belong in the story:

![A harbor at sunset with sailboat silhouettes on calm water](../images/harbor-sunset.webp)

*Harbor at sunset — SVG artwork by the LPE Blog team*

Alt text describes the image for people who cannot see it (and when the image fails to load), so write it in the `![...]` brackets every time. A caption is just an italic line in the next paragraph.

![Snow-capped mountains above a green meadow with wildflowers](../images/mountain-meadow.webp)

*Mountain meadow — generated placeholder artwork*

There is no separate gallery page and nothing to configure: the Markdown is the layout. Images are optimized at build time, and because they're ordinary relative images, they also show up correctly when browsing the repository on GitHub.

![A city skyline at night with lit windows](../images/city-lights.webp)

*City lights — generated placeholder artwork*

If a publication keeps full-resolution originals elsewhere, link out to them with an ordinary Markdown link, placed wherever it makes sense in the story, instead of committing large files. For example: [View the full gallery](https://example.com/gallery). (That's an example link — real publications may point it at an access-controlled album, such as a shared Google Drive folder or a SharePoint gallery, and should say so nearby, like "access requires a school account.") Authentication then happens wherever those assets live: LPE Blog never proxies or embeds private content.
