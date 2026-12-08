---
title: "Tags, Dates, and Other Metadata"
description: "How frontmatter drives dates, authors, tags, ordering, RSS, and tag pages in an LPE Blog publication."
publishDate: 2026-11-20
author: "LPE Blog Team"
tags: ["demo", "metadata"]
thumbnail: ../images/demo-cover.webp
---

Every post in this demo has the same frontmatter block. Here is what each field does.

## Frontmatter reference

```yaml
title: "Tags, Dates, and Other Metadata"   # required
description: "Shown in cards, feeds, and search results."  # required, max 200 chars
publishDate: 2026-11-20                     # required, coerced to a date
author: "LPE Blog Team"                     # defaults to "Staff"
tags: ["demo", "metadata"]                  # empty by default
draft: false                                # drafts are excluded from the build
thumbnail: ./images/demo-cover.webp         # optional card image
```

## What it powers

- **Ordering.** The homepage, archive, and feeds sort by `publishDate`, newest first.
- **Tags.** The [tags index](/lpe-blog/demo/tags/) lists every tag in this publication and links to one page per tag.
- **Feeds.** The [RSS feed](/lpe-blog/demo/subscribe/) is built from this same metadata.
- **Search.** The [search page](/lpe-blog/demo/search/) indexes title, description, author, and tags.
- **Cards.** The thumbnail above shows up on post listings.

None of this metadata mixes with the other publications in the same repository. Each publication has its own posts, tags, feed, and search index.
