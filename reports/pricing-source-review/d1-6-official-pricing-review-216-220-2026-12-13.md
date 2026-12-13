# D1.6 — Official pricing source review (catalog IDs 216–220)

- Review date: 2026-12-13
- Catalog baseline: 1,250 tools
- Prior enriched profile drafts: 195 (IDs 1–195)
- Scope: source research only; no profile records created in this report.
- State: `research_ready`; do not publish claims until locale, billing meter and plan scope are validated.

## Catalog identity verified

| ID | Exact catalog name | Category |
|---:|---|---|
| 216 | Showpad | Sales Enablement & Buyer Engagement |
| 217 | Braze | Customer Engagement & Marketing Automation |
| 218 | Iterable | Customer Engagement & Marketing Automation |
| 219 | Customer.io | Customer Engagement & Lifecycle Messaging |
| 220 | Drip | Ecommerce Email Marketing & Automation |

## Official-source findings

| ID | Product | Official source | What is currently supported | Pricing status / follow-up |
|---:|---|---|---|---|
| 216 | Showpad | https://www.showpad.com/pricing | Vendor pricing page lists Professional, Advanced and Expert packages, each with Request a quote. FAQ says licenses are per-user and packages are customizable. Add-on families include Empower+, Learn+ and Collaborate+. | No numeric price captured; use custom_quote. Preserve per-user basis, package scope and optional add-ons. Do not invent a free plan or trial. |
| 217 | Braze | https://www.braze.com/pricing | Vendor page lists Braze Go, Select, Pro and Enterprise editions, offers Get Pricing and Start a Free Trial, and says pricing scales with Monthly Active Users. Contract composition includes platform edition, MAUs and profiles, Action Credits and CX Services; add-on SKUs are available. | No numeric price published in captured content. Do not model it as a simple seat price. Capture MAU/profile volume, Action Credits, platform edition, CX Services and add-ons separately. Trial duration and eligibility remain unknown. |
| 218 | Iterable | https://iterable.com/contact-sales/ | Official sales page offers a pricing estimate based on channels and sending volume and invites a sales conversation/demo. | No numeric price captured. Treat as custom quote / usage and channel-volume dependent only when supported by current vendor quote. Do not infer seat or MAU pricing. |
| 219 | Customer.io | https://customer.io/pricing | Flex is free to start/pay-as-you-go, with 250 active profiles, 250 stored profiles, 50 segments, 2 workspaces, 100k AI credits and unlimited seats; metered email is $0.55/1,000 sends, webhooks $0.55/1,000 calls, active profiles $0.02 each after 250, stored-profile packs from $30/month, and SMS at carrier rates. Premium starts at $1,000/month billed yearly and has a 14-day trial; Enterprise custom. | This is a multi-meter plan, not a single starting price. Preserve active vs stored profiles, email sends, webhooks, AI/agent credits, segments and annual contract. Verify any market/currency selector before assigning ISO currency. |
| 220 | Drip | https://www.drip.com/pricing | Vendor page shows an email plan at $39/month for 1–2,500 people with unlimited email sends, plus SMS from $39/month billed separately; SMS is for US brands and requires approval. Vendor FAQ confirms a 14-day trial with no credit card; bill depends on active people, email sends, SMS subscribers and SMS segments. | Preserve the contact/list-size tier and usage meter. SMS must be a separate US-only add-on, not included in the email base price. Price page uses $ symbol; confirm currency/locale before normalization. Billing uses a high-watermark system; note this because removing contacts mid-cycle may not reduce the current bill. |

## Additional identity / market caution

- Salesforce announced a definitive agreement to acquire Braze on 2026-10-20. This is an announced transaction, not evidence in this pricing review that the acquisition has closed. Keep Braze's product identity and vendor pricing source distinct unless an official close notice is verified.
- Do not infer that Braze's trial is 14 days or any other duration from third-party sources.
- Customer.io's free Flex plan has variable charges; "free to start" does not mean unlimited free email or unlimited active profiles.
- Drip's SMS offer is explicitly US-brand scoped in the captured source. Do not show it as available globally.

## Next implementation step

1. Create profile drafts only after the exact meter/plan details are represented by the schema and evidence refs.
2. For Braze and Customer.io, model multiple billing dimensions rather than a single price.
3. For Drip, preserve high-watermark billing and US-only SMS conditions.
4. Keep Showpad and Iterable quote-based with numeric prices null.
5. Update audit fixtures only when a complete profile batch is ready; run schema, duplicate-ID, pricing and regression tests.

## Integrity statement

This report records vendor-source findings for IDs 216–220 only. It does not increase the 195-profile draft inventory and does not modify Main, Supabase, the public catalog or Production.
