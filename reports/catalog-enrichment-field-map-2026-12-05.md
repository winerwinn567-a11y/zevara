# BENITEZH catalog field map and enrichment specification

Date: 2026-12-05  
Repository: `winerwinn567-a11y/zevara`  
Branch: `work/catalog-enrichment-foundation-2026-12-05`  
Source of truth inspected: `features/catalog.json` on `main` (1,250 records)

## 1. Existing fields and treatment

| Existing field | Current role | Required treatment |
|---|---|---|
| `id`, `slug` | Catalog identity | Preserve stable IDs/slugs; resolve identity collisions only with reviewed mapping |
| `name` | Product display name | Confirm exact product name and vendor |
| `cat`, `category` | Category | Keep mapped category; review product/category fit |
| `desc` | Product summary | Rewrite only from official product scope and corroborating evidence |
| `bestFor` | Buyer-fit summary | Make specific to use case/team size; avoid unsupported superlatives |
| `officialWebsiteUrl` | Main official CTA | Verify domain ownership and destination; never replace with affiliate URL |
| `featuresUrl`, `featuresLink` | Product/features destination | Prefer product-specific page or documentation |
| `pricingUrl`, `pricingLink` | Pricing destination | Verify current pricing page; keep null if unavailable |
| `price`, `priceFree` | Legacy pricing fields | Treat as unverified until currency, region, billing period, unit, plan and checked date are known |
| `pros`, `cons` | Editorial strengths/limitations | Reassess each claim; no generic filler or invented disadvantages |
| `alternatives` | Comparable products | Retain only genuine alternatives with reason and trade-off |
| `g2Link`, `capterraLink` | Review-platform links | Link presence is not a rating; ratings need score, scale, count, date and source |
| `affiliate`, `affiliateUrl` | Monetization | Verify program status and approved destination; official CTA always remains separate |
| `sources` | Evidence URLs and checked dates | Validate relevance, source type, freshness and which claims each source supports |
| `verificationStatus`, `verifiedAt` | Editorial state | Never mark verified automatically because required fields are populated |
| `priceVerificationStatus` | Price state | Keep unverified until full price context and source are checked |
| `badge`, `risk` | Existing UI metadata | Audit meaning and evidence before presenting as objective claims |

## 2. Measured baseline

The current JSON contains 1,250 records. Populated counts:

- Name, ID, slug, category, description, best-for, official URL, sources: 1,250 each.
- Pros: 51; cons: 51; alternatives: 51.
- Price values and free flags: 51; pricing URL: 46.
- G2 link: 51; Capterra link: 51.
- Affiliate URL: 2.
- All 1,250 are `needs_review`; no record has a `verifiedAt` date.
- 1,199 records have empty pros, cons, alternatives and price fields.
- Existing values in the 51 legacy profiles are not verified merely because they exist. Some descriptions and pros/cons contain subjective claims that need editorial review.

These are field-presence counts, not evidence-quality scores.

## 3. Additive profile extension

New enrichment belongs under an optional `profile` object governed by `schemas/catalog-profile.schema.json`. This avoids breaking existing consumers while providing structured space for:

- Identity and lifecycle (vendor, product name, canonical product URL, active/acquired/renamed/discontinued state).
- Overview and buyer fit (job-to-be-done, use cases, segments, industries).
- Capabilities (features, integrations, platform support, deployment model, API availability).
- Pricing (model, free plan vs trial, currency, region, amount, billing interval/unit, minimum seats, plan-level data, source and checked date).
- Trust (security/compliance claims, data residency, status page and documentation).
- Support (channels, availability and support URL).
- Market context (reasoned alternatives and sourced third-party ratings).
- Monetization (affiliate lifecycle, network, approved tracking URL, approval date, disclosure requirement).
- Evidence (source IDs, URLs, source types, checked date, supported claims, evidence level).
- Review metadata (review date, reviewer, method and next review date).

## 4. Pricing normalization rules

A single numeric `price` is not enough to compare software fairly. Every public price needs:

1. Plan name and whether the plan is currently sold.
2. Amount and ISO currency code.
3. Billing interval (monthly, annual, one-time, usage-based or custom).
4. Billing unit (per user, per workspace, per contact, per 1,000 events, etc.).
5. Minimum seats/quantity and relevant usage limits.
6. Region/market where the price applies.
7. Annual-vs-monthly distinction and whether the displayed amount is an effective monthly equivalent.
8. Official pricing URL and date checked.
9. Any setup fee, paid add-on, overage or required commitment that materially changes total cost.

If any essential context is missing, show `Pricing not confirmed`, `Contact vendor`, or `Not publicly listed` rather than a misleading starting price. Never convert currencies without a dated FX source and clearly label the conversion.

## 5. Pros, cons and alternatives rules

- Strengths should describe a documented capability or a repeatable hands-on observation.
- Limitations should be documented by official plan restrictions, product documentation, reproducible testing, or consistent independent evidence.
- Do not use unsupported generic statements such as “easy to use”, “best”, “great support” or “expensive”.
- A competitor is an alternative only when it solves a materially similar job. Record why it is comparable and the key trade-off.
- Distinguish product limitations from plan restrictions and from the reviewer’s personal preference.

## 6. Evidence tiers and verification

- **Primary:** vendor product, pricing, documentation, security, status or integration page.
- **Independent:** established review platform or independent editorial/research source.
- **Observed:** reproducible hands-on test with test date, scope and environment.
- **Vendor supplied:** vendor statement or response not independently confirmed.
- **Unverified:** source not checked or claim not yet substantiated.

A record can be labelled reviewed only after required evidence has been inspected. A record should be labelled verified only when identity, core scope, material capabilities and current commercial claims have appropriate evidence. Pricing verification is a separate state and may expire sooner than product identity evidence.

Suggested review cadence:
- Pricing and affiliate status: monthly for high-traffic/high-intent profiles; otherwise quarterly.
- Product scope, integrations and lifecycle: quarterly or after a vendor announcement.
- Security/compliance claims: at least quarterly and whenever certification scope/date changes.
- Ratings: capture on the retrieval date; never imply live updates.

## 7. First enrichment batches

1. **Legacy claim audit (51 records):** first because they contain prices, pros/cons, alternatives and third-party review links. Do not carry these claims forward without checking.
2. **High-intent business categories:** CRM, email marketing, accounting, ecommerce, project management, analytics, security, automation and developer infrastructure.
3. **Remaining records:** category-by-category, prioritised by buyer intent, traffic potential and commercial relevance.
4. **Ongoing maintenance:** stale URL, price, lifecycle and affiliate checks.

Within every batch, use a review queue and record exact sources and dates. Keep facts unknown when they cannot be established. No bulk auto-verification.

## 8. Acceptance gates for a profile

A profile is not complete merely because it has text in every field. It must pass:

- Correct product/vendor identity and official destination.
- Accurate category and clear buyer use case.
- Core feature claims supported by evidence.
- Integrations distinguished as native, API, automation connector or unknown.
- Pricing is contextualised or explicitly marked unknown/custom.
- Free plan, free trial and demo are not conflated.
- Pros/cons and alternatives are defensible and balanced.
- Review ratings include platform, score scale, count, date and exact source.
- Affiliate status and destination are confirmed; disclosure is applied where required.
- Evidence links resolve to the stated claims and review dates are real.
- Editorial review and next-review date are recorded.
- Existing public UI remains functional; official CTA is never displaced by affiliate CTA.

## 9. Non-goals for this change

- No automatic scraping or mass-generated claims.
- No new tool records.
- No changes to the homepage, chatbot, articles, legal pages or marketplace.
- No changes to production or deployment.
- No changes to the 1,250 live catalog records in this documentation/schema-only PR.

## 10. Completion status

This PR establishes the measured baseline and additive data contract. It does **not** claim the 1,250 records are enriched, independently verified, browser-tested or production-published. The first actual record-enrichment batch must be a separate, source-backed, testable change with a reviewable diff.
