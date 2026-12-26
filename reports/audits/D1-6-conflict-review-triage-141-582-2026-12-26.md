# D1.6 conflict review triage — 59 profiles (2026-12-26)

## Scope and method
- Reviewed all six existing conflict-source review groups covering 59 profile IDs within the 141–640 cohort.
- Compared candidate signal context with the captured official-source excerpts already committed in the branch.
- This is a triage/reconciliation note, not independent reviewer approval. No profile pricing, plan, trial, limit, evidence or review-state fields were changed by this note.
- No profile is promoted to Verified. Main and Production remain untouched.

## Confirmed review coverage
| Group | IDs listed | Profiles |
|---|---|---:|
| 1 | 141, 142, 143, 146, 147, 148, 149, 151, 155, 156 | 10 |
| 2 | 171, 172, 173, 174, 176, 177, 178, 179, 180, 189 | 10 |
| 3 | 191, 193, 194, 195, 196, 197, 198, 203, 207, 209 | 10 |
| 4 | 210, 218, 219, 222, 224, 226, 228, 248, 253, 262 | 10 |
| 5 | 263, 276, 284, 287, 290, 291, 292, 298, 340, 342 | 10 |
| 6 | 358, 383, 424, 431, 433, 535, 540, 575, 582 | 9 |
| **Total** | | **59** |

## High-priority claim-separation findings
1. **ID 141 — Lemon Squeezy:** The pricing capture combines payment processing (5% + $0.50 per transaction), email-marketing subscriber allowances (free up to 500 subscribers), and a comparison widget showing $0–$399/month. It also includes a separate $200–$5,000/month tax-filing comparison. These are different products/cost bases. Do not structure the comparison-widget or tax-filing figures as Lemon Squeezy subscription tiers.
2. **ID 173 — ElevenLabs:** The official pricing capture combines ElevenCreative, ElevenAgents and ElevenAPI navigation/product families. Credit allowances and prices differ by product family. Do not merge Creative credit limits, Agents seat limits or API rates into one plan ladder. Introductory first-month promotion must remain separate from the recurring price.
3. **ID 174 — Murf AI:** The source distinguishes Studio, Creator and Business, and also has a separate Dub product/credit model. Annual-billed monthly equivalents and annual totals are both present. Keep product families and billing bases separate; a free product/credit allowance is not automatically a time-limited free trial.
4. **ID 191 — ManageEngine ServiceDesk Plus:** The source mixes cloud and on-premises editions, technician and IT-asset quantities, monthly and annual periods, and optional annual maintenance. Standard free-edition eligibility (up to five technicians) must not be conflated with paid on-premises license/AMS amounts or cloud prices.
5. **ID 194 — Microsoft Teams:** The newly captured trial page is a trial entitlement source, not a subscription pricing page. The trial limits (up to 300 users and 10 GB cloud storage per user) belong to the trial; keep trial duration, eligibility and payment-card requirement distinct.
6. **ID 228 — RudderStack:** Growth event-volume tiers and the 30-day Growth trial have separate limits. Trial cap (25M cumulative events) must not be substituted for monthly plan allowances.
7. **ID 287 — Ecwid:** The captured pricing page renders several currencies together in a compressed text stream (USD, MXN, GBP, AUD, INR and EUR). The extracted numeric tokens are not safely attributable to one currency without a region-specific capture. Preserve unknown currency/amount where the locale is not explicit; do not infer a USD price from the mixed string.
8. **ID 358 — Udio:** The captured source is a Help Center article with illustrative upgrade/downgrade arithmetic and references a 7-day trial. Example amounts ($10/$30) are not sufficient evidence of the current public pricing ladder. Reconcile against the live official pricing page before setting current starting price or plan rows.

## Source sufficiency blockers
- The group files show no source content returned for IDs 171 Synthesia, 210 Clari, 218 Iterable, 219 Customer.io and 263 Mercury.
- ID 172 HeyGen has only an app homepage capture (401 characters), not a pricing source.
- ID 284 Sendible has two captured URLs with zero extracted characters.
- These are retrieval/coverage blockers, not evidence that pricing is unavailable or custom quote. Keep values unknown until vendor-owned pricing or documentation is captured.
- ID 586 Outranking remains the separately recorded official-host timeout (522); third-party lookalikes remain excluded.

## Other caution flags from the reviewed groups
- ID 143 signNow: the page capture shows a free 7-day trial CTA and a price token, but plan cadence and complete tier mapping need the full pricing table context.
- ID 149 SE Ranking: annual discount, monthly equivalents and trial terms are visible together; separate displayed promotional amount from standard renewal amount.
- ID 222 Campaign Monitor: contact-volume bands, monthly/annual toggles and Enterprise custom pricing coexist; the raw scrape contains malformed numeric fragments, so only clearly paired table values should be structured.
- ID 224 AWeber: the capture contains a time-limited promotional offer ($79 launch offer vs $599 token); do not treat the promotion as standard recurring price without plan and renewal context.
- ID 276 Wiz: the official page supports custom quote, not a numeric public starting price.
- ID 292 Adobe Commerce: the official pricing page routes to customized pricing; keep numeric price unknown/custom quote rather than reusing a different Adobe Commerce/Magento page's values.
- ID 575 Rytr: existing identity/domain mismatch remains a blocker; retain requires_confirmation and do not reuse historical AI-writing prices for a potentially unrelated current product.

## Required next actions
1. Fix retrieval gaps for IDs 171, 172, 210, 218, 219, 263 and 284 using vendor-owned pricing/help sources; do not classify them as no-public-price solely because capture failed.
2. Re-capture locale-specific pricing for ID 287 and the full plan table for ID 222.
3. Reconcile plan-family and billing-basis distinctions for IDs 141, 173, 174, 191 and 358 before updating structured plan rows.
4. Add claim-level evidence references for every changed field and keep all 59 profiles in_progress until independent review.
5. Continue the remaining 2,910 candidate-signal review across the full 500-profile cohort; this triage covers the 59 conflict subset only.

## Validation boundary
- This report records a review of existing evidence artifacts; it does not claim all 500 profiles have been reconciled.
- No schema or runtime code changed, so no new CI result is claimed.
- PR #208 remains Draft and unmerged; its base is a D1.6 work branch, not Main.
