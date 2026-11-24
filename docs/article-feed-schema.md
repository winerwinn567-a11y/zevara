# Zevara published article feed

The Hybrid Guides view reads `/articles.json` from the same site. The feed is intentionally empty until an article has passed editorial checks and is ready to publish.

## Format

Use a JSON array. Each published item should contain:

- `slug`: stable URL-safe identifier
- `title`: article title
- `type` or `category`: Comparison, Review, Guide, Best of, or Alternatives
- `excerpt`: short summary
- `body`: plain text article body; line breaks are preserved
- `publishedAt`: ISO date or readable publication date
- `readTime`: estimated reading time in minutes
- `status`: must be exactly `published` to appear in Guides
- `affiliateDisclosure`: optional article-specific disclosure

Optional `url` is displayed as an external original-article link. The site renders `body` as text, not raw HTML.

## Example

```json
[
  {
    "slug": "example-tool-comparison",
    "title": "Example Tool A vs Tool B",
    "type": "Comparison",
    "excerpt": "A concise summary of the comparison.",
    "body": "Full article text goes here.",
    "publishedAt": "2026-11-24",
    "readTime": 6,
    "status": "published",
    "affiliateDisclosure": "Some links may be affiliate links, marked [Ad]."
  }
]
```

Make should write only reviewed, publication-ready records to this feed. A draft or an item without a publication date remains hidden.
