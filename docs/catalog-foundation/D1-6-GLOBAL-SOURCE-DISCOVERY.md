# D1.6 — Global Official-Source Discovery Queue

## Purpose

Generate a deterministic research queue for every record in `features/catalog.json`, not a manually selected sample. The queue joins the complete catalog to all existing files in `reports/enrichment-batches/`.

## Run

```sh
node scripts/build-catalog-source-discovery-queue.js
node --test tests/catalog-source-discovery.test.js
```

The generator writes `reports/catalog-source-discovery-queue.json` and prints a coverage summary. It uses Node.js built-ins only; no paid API, external service, database write, or Vercel deployment is required.

## Safety and evidence rules

- A catalog homepage or pricing URL is a discovery lead only. It is never counted as evidence merely because it appears in the catalog.
- A pricing candidate is retained only when it is HTTPS and its hostname is the official homepage host or a subdomain of that host. Off-domain links are sent to manual source discovery.
- Existing primary evidence URLs are listed as references but are not re-fetched or independently re-verified by this queue builder.
- The tool does not infer prices, free plans, trials, limits, currencies, billing periods, regional terms, or whether a page is currently accessible.
- Missing pricing URLs remain research tasks, not proof that the vendor has no public pricing.
- Profiles remain internal until their claims have evidence, schema validation, independent review, and freshness checks.

## Scope and interpretation

The queue contains exactly one item per catalog ID and fails closed on duplicate catalog IDs, duplicate profile IDs, or profile IDs outside the catalog. It is an operational coverage and source-discovery layer; it does not claim that all 1,250 pricing profiles are complete or verified. The next enrichment stage must fetch candidate pages, record page identity and retrieval outcome, extract claims with source locations, and send ambiguous or blocked pages to human review.
