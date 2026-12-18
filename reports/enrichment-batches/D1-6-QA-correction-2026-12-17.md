# D1.6 QA correction — 2026-12-17

The pricing-audit regression test expectations now reflect measured results after adding the two profiles in batch 004:

- Profiles: 570
- Plans: 2,104
- Available plans: 1,593
- Custom-quote plans: 498
- Available plans without numeric prices: 396
- Catalog IDs without a pricing profile: 680

These are count updates only. Validation assertions remain enabled. Numeric price and currency requirements, evidence matching, duplicate-ID checks, and the requirement to keep every profile in `in_progress` are unchanged.

Latest correction commit for the custom-quote count: `918bfafa6eea0122c528bfd7f5308b7328606aad`.
