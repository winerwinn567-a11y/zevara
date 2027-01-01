# D1.6 cohort 201–300 — profile evidence refresh and conflict handling
**Date:** 2026-12-30  
**Scope:** six existing profile-draft records updated with current official-source evidence; prior corrections were reconciled before writing.  
**Gate:** records remain `in_progress`; no reviewer identity added; no claims promoted to verified; no production catalog/Main deployment.

## Changes written to existing profile-draft batch files

| Catalog ID | Vendor | Existing draft file | What changed |
|---:|---|---|---|
| 201 | CloudTalk | `pricing-2026-12-official-source-032.json` | Added 2026-12-30 official pricing evidence. Confirmed 14-day full Expert trial, no card, €10 calling credit, 10 SMS, local number (up to 3), one included phone number, additional numbers from €6/month varying by country, bundles from €5/user/month, first 50 AI-agent minutes free, bundles from €99/month, and 11% US/Canada subscription surcharge. Corrected trial classification from limited to full_featured. EUR remains explicit; no USD/GBP/CAD/AUD conversion. |
| 212 | Demandbase | `pricing-2026-12-official-source-034.json` | Refreshed official source date. Kept numeric price null; pricing is custom and comprises platform fee plus flat per-user fee. Advertising and Data may be separately scoped. |
| 221 | MailerLite | `email-marketing-002.json` | Refreshed source evidence and corrected trial type to limited. Free remains separate from the 14-day trial; trial allows up to 250 subscribers and 2,500 emails and only selected Comfort/Power features. Comfort/Power names retained; no legacy tier names revived. |
| 227 | Twilio Segment | `pricing-2026-12-official-source-036.json` | Added current pricing page and official help article as separate evidence. Kept Free up to 1,000 visitors and Team from $120/month with 10,000 included. Marked pricing status `requires_confirmation` because the pricing page currently states $10 per 1,000 additional monthly visitors while the help article describes tiered $12/$11/$10 per 1,000 MTUs. Do not conflate visitors and MTUs. |
| 232 | Paylocity | `pricing-2026-12-official-source-037.json` | Refreshed official source date; kept price/currency/trial unknown because the page directs buyers to request a quote and publishes no numeric amount. |
| 293 | ShipStation | `pricing-2026-12-official-source-049.json` | Refreshed official US pricing evidence: at 50 shipments/month Starter $14.99 (3 users), Standard $29.99 (10 users), Premium $349.99 (15 users); 30-day trial, no card; annual billing advertises 20% savings. Country matrices must remain separate. |

## Reconciliation: Shippo (ID 294)
No additional write was made because the existing profile in `D1-6-pricing-profiles-101-120.json` already correctly resolves the apparent $17/$19 conflict:
- $19 monthly for the 31–200 label tier.
- $205 charged annually in advance (about $17.08/month effective).
- Starter free up to 30 labels/month; Pro 30-day trial.
The profile already contains both official sources and a dated 2026-12-26 evidence record; the 2026-12-30 source-discovery addendum documented the same resolution. Rewriting it would duplicate prior work.

## Verification boundaries
- These are existing evidence-backed draft artifacts, not a production catalog deployment.
- Evidence records are primary vendor sources, but the data remains pending independent claim-level review.
- No `verified=true` claim was added.
- Twilio overage pricing remains a live official-source conflict; retain `requires_confirmation`.
- No merge to Main and no Production deployment.
- Exact-head CI must be checked after the final commit; previous CI results do not automatically cover this update.
