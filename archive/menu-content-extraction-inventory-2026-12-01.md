# BENITEZH — Menu Content Extraction Inventory
Date: 2026-12-01

## Preservation boundary
The original `index.html` is preserved unchanged at:
`archive/index-before-menu-extraction-2026-12-01.html`

This branch was created from `main`:
`benitezh-extract-menu-content`

No changes have been made to `main` or the live deployment.

## Core elements explicitly retained on the homepage
- Existing homepage/top-picks area
- Published articles section (`#blog`, `#zevara-published-articles`)
- Chatbot UI/script (`#zevara-chat-sparkle`)
- Legal/compliance modals: disclosure, privacy, terms, cookies/storage, methodology
- Existing affiliate disclosure and legal footer content

## Existing legacy content found in index.html
These content blocks are currently embedded in the same HTML document and are candidates to be extracted from the homepage/menu presentation without deleting their source:
- `#decision-os` (currently display:none)
- `#browse` (tool catalog)
- `#how-it-works`
- `#pricing`
- `#compare`
- `#quiz` (tool matcher)
- `#alternatives`
- `#zevara-score`
- `#about`
- `#newsletter` (currently describes a disconnected signup)

## Existing navigation links observed
- Pill navigation: Top Picks, Compare, Quiz, All 51
- Footer links: Browse Tools, Compare, Blog & Reviews, Pricing, How It Works, Affiliate Disclosure, Privacy Policy, Terms of Service, Methodology, Cookie & Storage Policy, Newsletter

## Risks requiring dependency review before moving blocks
- The page includes scripts that bind to element IDs and may expect the legacy sections to remain in the same document.
- The article loader and some stale Hybrid scripts still refer to `#hybrid-home`, which is absent from the current markup.
- The visibility CSS `#hybrid-legacy-visibility` hides large parts of `#main-content`; this may be responsible for missing or inaccessible sections.
- The chatbot must remain present and working.
- Legal modals and article loading must be tested after any extraction.

## Next safe implementation step
Move the identified legacy sections to a separate legacy-content page or pages, preserving all original markup and required scripts. Keep the homepage limited to the retained core elements. Do not delete source, data, assets, or feature logic. Validate links, IDs, scripts, mobile layout, chatbot, articles, and legal modals before proposing production deployment.
