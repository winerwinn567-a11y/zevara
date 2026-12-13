# D1.6 — Official pricing source review (catalog IDs 206–210)

- Review date: 2026-12-13
- Catalog baseline: 1,250 tools
- Prior profile draft inventory: 195 (IDs 1–195)
- Scope: official-source research checkpoint; no profile drafts created in this report.
- State: `research_ready`; vendor-specific evidence gaps are recorded explicitly.

## Catalog identity verified

| ID | Exact catalog name | Category |
|---:|---|---|
| 206 | ZoomInfo | B2B Data & Sales Intelligence |
| 207 | Outreach | Revenue Orchestration & Sales Engagement |
| 208 | Salesloft | Revenue Orchestration & Sales Engagement |
| 209 | Gong | Revenue Intelligence & Conversation Analytics |
| 210 | Clari | Revenue Operations & Forecasting |

## Official-source findings

| ID | Product | Official source | What is currently supported | Pricing status / follow-up |
|---:|---|---|---|---|
| 206 | ZoomInfo | https://www.zoominfo.com/pricing | Current pricing page states Teams packages start at $3,000/year; package includes every capability unlocked, signals and standard datasets, with pay-once-per-record language. Enterprise is contact sales. The page presents a free-trial CTA but does not state trial duration in the captured page. | Do not describe all ZoomInfo products as quote-only: current page publishes a Teams starting amount. Preserve annual minimum/package scope; clarify what $3K includes and region/currency before creating normalized numeric price fields. Free trial duration and free community/Lite plan details need official help-center confirmation. |
| 207 | Outreach | https://www.outreach.ai/pricing (legacy https://www.outreach.io/pricing may redirect) | Direct current vendor pricing content was not independently captured in this pass. Secondary pages report package names and quote-only terms, but those are not acceptable as primary evidence for profile fields. | Hold price, plan ladder, trial and free-plan claims as unknown until the current Outreach-owned pricing page and FAQ are fetched and archived. Do not use third-party per-seat estimates. |
| 208 | Salesloft | https://www.salesloft.com/pricing | Official page describes Sales Execution, Revenue Predictability and Connected Revenue packages. It states price depends on selected package and team size, pricing is per user, add-ons may be added per seat, and buyers start with a quote. No numeric plan price is displayed. | Treat public list price as not published / custom quote, pending capture of exact product-specific package names and current order terms. Do not copy third-party estimates. |
| 209 | Gong | https://www.gong.io/pricing | Official page states licenses are priced per user and there is also a platform fee based on the number of users supported; customized proposal is requested. No public numeric price is shown. | Treat as custom quote with a per-user license plus platform fee. Capture exact modules and contract scope from vendor quote or official FAQ; do not use external estimates. |
| 210 | Clari | https://www.clari.com/ | Current official public numeric pricing was not located in this pass. Clari-owned materials describe a configurable revenue platform; older vendor-hosted Forrester material says licensing is based on number of users and deployment scope, but it is not a current pricing offer. | Do not create numeric price or definitive quote-only status from old material. Find current official pricing/quote page and confirm current Clari product packaging. Keep price unknown pending current primary evidence. |

## Critical interpretation

- ZoomInfo's current pricing page has changed from older plan structures; use the current page, not cached/third-party descriptions of Professional/Copilot plans.
- Salesloft and Gong both describe hybrid packaging structures; compare package scope, seat count and platform fee rather than assuming a flat per-seat amount.
- Outreach and Clari remain source gaps for this pass. A third-party quote estimate is not a vendor-published price.
- Never mark a profile verified based only on this scan.

## Next implementation step

1. Fetch and retain direct vendor page content for Outreach and Clari, including redirect destination and current package names.
2. Recheck ZoomInfo's $3,000/year starting package scope, market and currency.
3. Capture Salesloft and Gong quote-based pricing units and platform fees as separate fields.
4. Create draft profile records only after the schema's evidence references, pricing status and review-state rules are met.
5. Update inventory-dependent test fixtures only when a complete batch is ready; run full schema, pricing, duplicate-ID and regression tests.

## Integrity statement

This is a research-only report for IDs 206–210. It does not increase the 195-profile draft inventory and does not modify Main, Supabase, the public catalog or Production.
