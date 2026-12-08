---
title: "Gallery Showcase"
description: "Photo galleries in LPE Blog: responsive grids, captions, a lightbox, and links to external full-resolution galleries."
publishDate: 2026-10-18
author: "LPE Blog Team"
tags: ["demo", "gallery"]
gallery:
  - src: ../images/harbor-sunset.webp
    alt: "A harbor at sunset with sailboat silhouettes on calm water"
    caption: "Harbor at sunset — SVG artwork by the LPE Blog team"
  - src: ../images/mountain-meadow.webp
    alt: "Snow-capped mountains above a green meadow with wildflowers"
    caption: "Mountain meadow — generated placeholder artwork"
  - src: ../images/city-lights.webp
    alt: "A city skyline at night with lit windows"
    caption: "City lights — generated placeholder artwork"
externalGallery:
  url: "https://example.com/gallery"
  label: "View the full gallery"
  accessNotice: "Example link — real publications may point this at an access-controlled gallery (for example, a school Microsoft account–gated SharePoint gallery)."
---

Posts can carry a `gallery` frontmatter array of locally hosted images. LPE Blog renders them as a responsive, lazy-loaded grid with a lightbox. Captions and alt text are preserved, and each image is optimized at build time.

The gallery below is rendered from the frontmatter of this very post:

> **Accessibility note:** every image has alt text, and the lightbox can be closed with the Escape key or the Close button, and returns focus to the thumbnail you activated.

If a publication keeps full-resolution assets elsewhere, use `externalGallery` instead. Authentication then happens wherever those assets live — LPE Blog never proxies or embeds private content.
