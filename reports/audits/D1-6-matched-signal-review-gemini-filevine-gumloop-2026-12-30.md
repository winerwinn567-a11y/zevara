# D1.6 — matched-signal independent context review and Gumloop pricing correction

Date: 2026-12-30
Scope: Google Gemini (ID 59), Filevine (ID 738), Gumloop (ID 390)
Sources: current full-catalog official-source audit and pricing evidence review queue generated 2026-12-29T20:29:44.505Z UTC; existing vendor-owned profile evidence.

## Review results

### Google Gemini — ID 59
- All 9 extracted signals are matched to the existing primary evidence record `gemini-price-2026`.
- Current official US subscriptions page in the full audit confirms Free $0/month, Google AI Plus $4.99/month, Google AI Pro $19.99/month, and Google AI Ultra $99.99/month (5x) and $199.99/month (20x).
- The same page confirms 15 GB, 400 GB, 5 TB, 20 TB and 30 TB storage tiers, and the product's US region context.
- Existing profile already distinguishes US USD values from prices/eligibility in other countries. No profile change required; no signal marked verified.

### Filevine — ID 738
- The only extracted signal is “free trial”, matched to `filevine-pricing-20261229-live-review`.
- Current official page states LOIS Explore has a free trial with no credit card; it explicitly does not provide access to Filevine Case Management.
- Existing profile correctly separates the custom-priced Filevine Core Platform from the LOIS Explore free/trial offering. No profile change required; no signal marked verified.

### Gumloop — ID 390
- The current official pricing page presents Enterprise Custom Pricing but does not publicly expose current self-serve Pro price, included credits or orchestration fee.
- Existing profile's top-level `billingUnit` still stated the historical Pro $37/month, 20,000 credits and 8% fee, even though its pricing notes correctly warned not to use those legacy terms as current.
- Corrected the profile in `reports/enrichment-batches/pricing-2026-12-official-source-068.json`:
  - Set top-level currency to null because no current numeric price is public.
  - Replaced the top-level billing-unit statement with the current public-page limitation.
  - Kept Pro price null and status `requires_confirmation`, and pointed its evidence references to the current pricing page and official plan-change record.
  - Retained the 2026-12-14 $37 capture as historical evidence only, with explicit supersession and a prohibition on current-price display.
- Enterprise remains custom pricing. Free-tier status is retained separately; no Pro price or fee is inferred.
- Profile remains `in_progress`; no `verified=true` flag or reviewer identity was added.

## Queue count interpretation
- 36 profiles have at least one signal and every signal has one or more matched evidence references.
- 35 of those profiles have queue action `independent_review_profile_evidence`.
- Gumloop (ID 390) is the 36th and is correctly routed to `resolve_conflicting_vendor_source_claims`; it is not included in the 35 ready-for-independent-review count.
- This reconciles the queue's 35-profile count without incorrectly treating Gumloop's legacy/current conflict as resolved.

## Validation boundary
- This is a source-context review and one data correction, not approval to publish.
- All three profiles remain `in_progress`; source signals remain unverified.
- The previous full-catalog queue must be regenerated after the Gumloop profile correction. A new exact-branch-head audit is triggered by the commit that adds this report.
