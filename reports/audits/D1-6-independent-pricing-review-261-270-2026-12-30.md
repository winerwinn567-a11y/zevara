# D1.6 official pricing recheck — catalog IDs 261–270

Date: 2026-12-30  
Branch: `work/d1-6-missing-profiles-160-170-20261219`  
Scope: ten existing profile records checked against official vendor pricing/product sources. This is not final independent reviewer sign-off.

## Existing record reconciliation

- IDs 261–265 already existed in `pricing-2026-12-official-source-043.json`.
- IDs 266–270 already existed in `pricing-2026-12-official-source-044.json`.
- IDs 261–270 each appeared exactly once in the checked profile manifests. No new profile records were created.

## Current official-source findings

| ID | Vendor | Rechecked facts | Disposition |
|---:|---|---|---|
| 261 | Wise Business | US account registration is free; USD 31 one-time fee unlocks account details for receiving in 22 currencies. No monthly fee. Transfers/conversion from 0.23%; USD wire receipt $6.11; GBP SWIFT £2.16; EUR SWIFT €2.39. First card free, additional team cards $5 each; ATM above $250/month costs $1.95 + 1.95%. | Added current pricing and card-fee evidence; kept US-specific terms separate from other markets. |
| 262 | Payoneer | Transaction/corridor-based fees. Local-currency receiving from Payoneer or local receiving accounts can be free; non-local receiving 1% (min $1); card receipts up to 3.99% + $0.49; US ACH receipts 1%; withdrawals vary. $29.95 annual fee only if receipts are below $6,000-equivalent in a rolling 12 months. | Added current official pricing evidence; retained requires_confirmation due regional/account-specific terms. |
| 263 | Mercury | Core banking $0/month; Plus $35 monthly or $29.90 annual equivalent; Pro $350 monthly or $299 annual equivalent. Books add-on $35/month (first month on Mercury); Payroll $100/month + $50 per paid person, subscription fee waived through Dec 31, 2026. Plus 30-day trial for eligible accounts, auto-converts unless cancelled. | Added current pricing and Help Center evidence; kept regional/account eligibility and fees under requires_confirmation. |
| 264 | Ironclad | Current pricing page allows selection of CLM, AI assistant and/or eSignature products and implementation partners; no public numeric price, Request Demo route. | Added current official pricing evidence; no price inferred. |
| 265 | Juro | Custom price based on contract volume and integration complexity, not seats; unlimited users, workflows and templates; deeper integrations may cost extra; quotes in USD/GBP/EUR. | Added current official pricing evidence; no numeric price inferred. |
| 266 | Contractbook | 14-day full-featured trial, no card, limited-customer offer; after trial account moves to limited Free plan. Essential 1 user/100 contracts/year/5 templates; Centralize 5/350/15; Accelerate 10/500/25. Five-user add-on €50/month (€600/year). Lower page shows $399/$599 with inconsistent plan labels while upper CTAs request quotes; currency not explicit. | Added current evidence and plan limits/add-on. Kept paid numeric fields null and requires_confirmation due contradictory display. |
| 267 | SpotDraft | Custom price based on contract volume and/or users; implementation, migration and training included; dedicated Customer Success and 24/7 support; demo/quote route. | Added current official pricing evidence; no numeric price inferred. |
| 268 | Agiloft | Official CLM pricing page remains quote-based. AWS Marketplace lists one reference configuration: $25,000 per 12-month contract for 20 Power User licenses and 1 Admin license; AWS infrastructure costs may apply. | Added current official page and rate-card evidence; included the marketplace reference configuration as a distinct plan, not a universal starting price. Agiloft Astra remains a separate product. |
| 269 | Icertis | Current contact page directs buyers to a Contract Value Specialist; no public numeric price or standard seat rate. Current platform highlights Vera Engage, Vera Operate and Vera Analyze. | Added current contact/pricing evidence; retained custom quote. |
| 270 | Clio | Current plans Starter, Core, Signature and Elite; starting at $49/user/month. Only Starter has a public starting price; higher tiers require quote/demo. 7-day free trial, no card; optional Clio Grow and Clio for Personal Injury add-ons. | Added current pricing/trial evidence; free-plan status left unknown because the page does not explicitly confirm a permanent free plan. |

## Official source URLs

- Wise Business: https://wise.com/us/pricing/business
- Wise card fees: https://wise.com/us/pricing/business/card-fees/
- Payoneer: https://www.payoneer.com/pricing/
- Mercury: https://mercury.com/pricing
- Mercury pricing help: https://support.mercury.com/hc/en-us/articles/28769703794580-Mercury-pricing-plans
- Ironclad: https://ironcladapp.com/pricing
- Juro: https://juro.com/pricing
- Contractbook: https://contractbook.com/pricing
- SpotDraft: https://www.spotdraft.com/pricing
- Agiloft: https://www.agiloft.com/pricing
- Agiloft AWS Marketplace rate card: https://aws.amazon.com/marketplace/pp/prodview-eastrkxdsxeqy
- Icertis: https://www.icertis.com/contact/
- Clio: https://www.clio.com/pricing/

## Files changed

- `pricing-2026-12-official-source-043.json` — IDs 261–265.
- `pricing-2026-12-official-source-044.json` — IDs 266–270.
- This audit report.

## Acceptance and remaining work

Scoped structural validation found all ten IDs exactly once, with no broken plan/free-plan/trial/limit evidence references or current pricing URL/date mismatches. All ten profiles remain `in_progress`; no claim was promoted to verified.

Next: exact-head CI for the data/report commits. Do not merge PR #208 or deploy Production based on this batch alone.
