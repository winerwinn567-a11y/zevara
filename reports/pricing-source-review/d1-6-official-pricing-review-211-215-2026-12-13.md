# D1.6 — Official pricing source review (catalog IDs 211–215)

- Review date: 2026-12-13
- Catalog baseline: 1,250 tools
- Prior profile draft inventory: 195 (IDs 1–195)
- Scope: source-research checkpoint only; no profile records created.
- State: `research_ready`; pricing claims are bounded to what the vendor page actually displays.

## Catalog identity verified

| ID | Exact catalog name | Category |
|---:|---|---|
| 211 | 6sense | Account-Based Marketing & Revenue Intelligence |
| 212 | Demandbase | Account-Based Marketing & Sales Intelligence |
| 213 | Chili Piper | Lead Routing & Meeting Scheduling |
| 214 | Highspot | Sales Enablement & Revenue Readiness |
| 215 | Seismic | Sales Enablement & Revenue Effectiveness |

## Official-source findings

| ID | Product | Official source | What is currently supported | Pricing status / follow-up |
|---:|---|---|---|---|
| 211 | 6sense | https://6sense.com/pricing | Vendor page explicitly says pricing is customized around the team's GTM journey and invites users to request a quote. It identifies Revenue Marketing, Sales Intelligence and 6sense Intelligence as starting areas, with optional add-ons such as AI Email, sandbox, professional services, credits, data packs and advanced security. | No public numeric price captured. Use custom_quote; retain add-ons and module scope so quote comparisons do not treat the base platform as one fixed SKU. |
| 212 | Demandbase | https://www.demandbase.com/pricing/ | Vendor page says pricing is customized; Sales & Marketing uses a platform fee plus a flat per-user fee. It also offers Advertising as a starting point and standalone Data solutions. | No numeric amount captured. Model platform fee and per-user component separately if the schema permits; do not mark as simple per-seat only. |
| 213 | Chili Piper | https://www.chilipiper.com/pricing | Growth starts at $1,250/month with 15 seats included and $45/seat/month thereafter; 45,000 AI credits/year. Scale starts at $3,500/month with 30 seats included and $50/seat/month thereafter; 150,000 AI credits/year. Enterprise starts at 250 seats with volume pricing. ChiliCal standalone is $12/user/month with a 200-seat minimum and no AI credits. | Price page uses $ symbol; ISO currency and locale must be confirmed before structured currency assignment. Preserve minimum seat count, included seats, extra-seat rate, credits/year and product tier. Contract duration discounts are displayed; do not omit them from TCO notes. |
| 214 | Highspot | https://www.highspot.com/pricing/ | Vendor page asks for GTM team size, desired outcomes and integrations, then offers three capability stages: Equip and Engage; Train and Practice; Coach and Reinforce. Each directs buyers to contact sales. No numeric price is displayed. | Treat public list price as not published / custom quote. Capture team-size input ranges and package capability scope; no numeric price or trial claim. |
| 215 | Seismic | https://www.seismic.com/ and https://www.seismic.com/platform/overview/ | Official pages inspected describe the Seismic Enablement Cloud and route prospects to Get a Demo; no numeric pricing schedule was displayed in the inspected primary pages. | Keep price unknown / requires confirmation until a current vendor-owned pricing page or official quote terms are captured. Do not use third-party estimates or assume Highspot and Seismic pricing are identical. |

## Interpretation and data-quality controls

1. 6sense and Demandbase both use configurable enterprise pricing, but their billing structures are not identical. Demandbase explicitly identifies a platform fee plus a flat user fee; do not transfer that structure to 6sense without evidence.
2. Chili Piper has published starting amounts, seat allowances and credit quantities. These must be represented as tier-specific plans, not a single flat starting price.
3. Highspot's public page is a quote funnel with tiered capability descriptions; it does not publish list prices in the captured content.
4. Seismic's inspected primary pages do not provide public numeric prices. Keep price unknown until a direct vendor price source is found.
5. Dollar symbols alone do not prove ISO currency or worldwide applicability. Keep region/currency unnormalized if the source does not specify them.
6. Do not infer free plan, trial, refund policy or billing interval where the official page does not state it.

## Next implementation step

- Create profile drafts only when exact evidence references and schema-compliant pricing details are available.
- For Chili Piper, represent Growth, Scale, Enterprise and standalone ChiliCal separately; include minimum seats, seat overages, AI-credit allowances and term discounts.
- For Demandbase, retain platform fee + user fee as distinct commercial components.
- For 6sense, retain quote-only and add-on scope.
- For Highspot and Seismic, keep numeric price null and continue primary-source discovery.
- Update baseline-dependent fixtures only when a complete batch is ready, then run schema, duplicate-ID, pricing and full regression checks.

## Integrity statement

This is a research-only report for catalog IDs 211–215. It does not increase the 195-profile draft inventory and does not modify Main, Supabase, the public catalog or Production.
