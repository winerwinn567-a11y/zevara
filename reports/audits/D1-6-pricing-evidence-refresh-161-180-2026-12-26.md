# D1.6 pricing evidence refresh — profiles 161–180

Date: 2026-12-26  
Scope: catalog IDs 161–180. This is an official-source refresh and structural integrity check, not independent review or approval.

## Work completed

- Rechecked official pricing pages and updated source evidence for all 20 catalog IDs in this cohort.
- Added current official-source evidence for Penpot (161), ProtoPie (162), Axure RP (163), Balsamiq (164), Zeplin (165), Descript (166), Riverside (167), StreamYard (168), Vimeo (169), Wistia (170), Synthesia (171), HeyGen (172), ElevenLabs (173), Murf Studio (174), Krisp Meeting AI (175), Otter (176), Fireflies.ai (177), Fathom (178), Genesys Cloud CX (179), and Five9 (180).
- Corrected HeyGen's structured USD price fields: Free $0, Creator $29/month (annual equivalent $24), Pro $49/month, Business $149/month plus $20 per additional seat/month; Enterprise custom.
- Corrected Krisp Meeting AI from an apparent permanent free tier to no ongoing free plan plus a 7-day no-card trial; Core $8/user/month annual equivalent or $16 monthly, Advanced $15 annual equivalent or $30 monthly, Enterprise custom. The vendor page displays '$' but does not explicitly identify the ISO currency code; top-level currency remains unconfirmed.
- Corrected Fathom Enterprise to $35/user/month, annual-only, based on the current official pricing page.
- Changed Otter's trial status to unknown because its current pricing page does not establish a separate time-limited trial.
- Riverside remains requires_confirmation: its official article says there is no permanent Free tier and lists Pro/Grow/Webinar pricing, while the official /pricing/switch page still renders a different Free/Standard/Pro/Live plan lineup. The profile does not assert either lineup as definitive.
- Kept product families separate where the vendor offers distinct products: ElevenLabs Creative vs Agents/API; Murf Studio vs Dub/API; Wistia Platform vs Webinars; Vimeo individual 2026 plans vs legacy business tiers; Five9 named/concurrent/pay-per-use license options.

## Cohort status

| Catalog IDs | Pricing status | Notes |
|---|---|---|
| 161–166 | current | Current official pricing source captured; all remain in_progress pending independent review. |
| 167 | requires_confirmation | Conflicting official Riverside plan variants. |
| 168–170 | current | Current official pricing evidence captured; all remain in_progress. |
| 171 | requires_confirmation | Synthesia pricing and usage-credit entitlements require reconciliation. |
| 172 | current | HeyGen structured prices refreshed; annual pricing is represented as an equivalent, not a monthly charge. |
| 173–174 | requires_confirmation | Product-specific credit and usage details still need conflict/independent review. |
| 175 | current | Krisp free-trial vs permanent-free distinction corrected; currency code remains unconfirmed. |
| 176–180 | requires_confirmation | Current sources captured, but trial, currency, plan mapping, seat/licensing or commercial terms still need independent review. |

All 20 profiles remain reviewState=in_progress. No profile was marked verified or independently reviewed.

## Integrity checks

- 20 target catalog IDs are represented in the reviewed cohort.
- Across the 12 touched JSON batch files, 24 profile records were parsed (some files contain additional profiles outside the target cohort).
- 0 broken plan/trial evidence references were found in those 24 parsed records.
- 0 missing pricingPageUrl values were found in those 24 parsed records.
- All newly added 2026-12-26 evidence records were corrected to include the required sourceType/evidenceLevel fields after CI identified omissions.
- CI previously passed on commit e106cd068d66bf1538ee0473ba4915b5cd081038. Subsequent profile changes caused a new run to fail on evidence-schema fields and pricing-count expectations; those findings were corrected in later commits. The latest commit's workflow status must be rechecked before treating this cohort as CI-passed.
- Vercel Preview for the preceding profile batch was successful; current head preview status is pending at report creation time.
- PR #208 remains Draft and targets a work branch rather than Main. No merge or Production promotion was performed.

## Remaining blockers

1. Complete independent review for all 20 profiles.
2. Resolve Riverside's conflicting official plan variants.
3. Reconcile Synthesia's pricing-page credits with its official help-center entitlements.
4. Independently validate ElevenLabs, Murf, Otter, Fireflies, Fathom, Genesys and Five9 plan-level details, currency/region, and seat/usage terms.
5. Re-run schema, pricing and evidence regression tests on the latest PR head; only mark current when they pass.
