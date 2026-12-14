---
title: "Tags, Dates, and Other Metadata"
description: "How frontmatter drives dates, authors, tags, ordering, RSS, and search in an LPE Blog publication."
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
thumbnail: ../images/demo-cover.webp        # optional card image
```

## What it powers

- **Ordering.** The homepage and the RSS feed sort by `publishDate`, newest first.
- **Tags.** Tags are metadata, not pages; there is no tag index. They are searchable: typing a tag into the header search bar finds every post carrying it.
- **Feeds.** The [RSS feed](/lpe-blog/demo/subscribe/) is built from this same metadata.
- **Search.** The header search bar (and the [search page](/lpe-blog/demo/search/)) indexes title, description, author, and tags, but not post body text.
- **Cards and articles.** The thumbnail shows up on post listings and at the top of the article itself, above the title.

None of this metadata mixes with the other publications in the same repository. Each publication has its own posts, tags, feed, and search index.
