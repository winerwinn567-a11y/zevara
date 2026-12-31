# D1.6 — Passionfroot (catalog 1218) source conflict and partner pricing resolution

Date: 2027-01-01
PR: #208
Scope: newly added `requires_confirmation` queue item 1218; source evidence was checked before profile enrichment.

## Official-source findings

1. Creator core product: the official Creator Pricing page lists Free at USD 0 and says creators can sign up/use the product with no upfront costs.
2. Current creator pricing page: says a 2% fee is added to every transaction and paid by the brand, with a 15% fee when Passionfroot matches a creator with a brand.
3. Help Center Pricing page: says a 5% fee is charged to the partner on creator-sourced deals and a 15% sourcing fee applies to Partner Network deals. The page explicitly labels the fee schedule 'Pricing as of Feb 2024' even though the article itself was updated this week.
4. A separate official FAQ still says Passionfroot charges a 5% service fee to the partner, plus 15% on marketplace advertisements. This leaves an unresolved 2% vs 5% direct-deal fee conflict; do not pick one as settled.
5. Partner/brand workspace subscriptions are separate from the free creator product: Starter USD 199/month, Scale USD 499/month, Enterprise custom pricing. The official Help Center says plans are billed monthly by credit card; invoice billing can be arranged in-app.
6. Help Center says brand partners need a paid plan after a free trial, but the reviewed official pages do not state trial duration or whether a card is required. The creator core product is free, not a creator trial.

## Profile change

Updated `reports/enrichment-batches/pricing-2026-12-official-source-1216-1225-001.json`, catalog ID 1218:
- Added primary evidence `passionfroot-partner-plans-2027-01-01`.
- Added Partner Starter ($199/month), Partner Scale ($499/month), and Partner Enterprise (custom) plan entries.
- Changed pricing model from `usage_based` to `mixed` because the product combines free creator access, partner workspace subscriptions, and transaction/sourcing fees.
- Set top-level `startingPrice` to null because $0 creator access is not representative of the paid brand workspace and no single starting price covers both roles.
- Kept `status=requires_confirmation` and `reviewState=in_progress` because the direct-deal fee conflict remains unresolved.
- Kept the free-trial status for partner plans, but made the audience and missing duration/card requirement explicit in trial notes.
- No claim was marked verified and no reviewer identity was added.

## Evidence URLs

- Creator pricing: https://www.passionfroot.me/creator-pricing
- Partner plan pricing: https://help.passionfroot.me/en/articles/11564193-partner-settings
- Creator pricing Help Center: https://help.passionfroot.me/en/articles/11552638-pricing
- Official FAQ: https://help.passionfroot.me/en/articles/11552873-faqs

## Remaining limitation

The 2% versus 5% direct-deal fee cannot be reconciled from the currently published official pages. The profile intentionally remains in confirmation status. This resolves one new queue item with an evidence-backed profile update, not the full 199-item queue or the 34-profile matched-evidence cohort.

No Main merge, Production deployment, paid service, or paid upgrade was performed.