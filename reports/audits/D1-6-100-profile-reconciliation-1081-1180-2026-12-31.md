# D1.6 100-profile reconciliation — IDs 1081–1180 (2026-12-31)

## Structural result

**100/100 catalog IDs reconciled across 16 existing manifests. No missing profile IDs, no duplicate profile IDs, and no new profile records created.**

- Read the 100 catalog entries from `features/catalog.json` through the exact catalog range and matched each ID to the persisted pricing-evidence review queue.
- Cross-checked 16 existing profile manifests because seven IDs are stored outside the obvious ten-ID batch files.
- IDs initially absent from the ten contiguous batch manifests were located in their existing files:
  - 1082 Proton Pass — official-source manifest 004
  - 1104 Zulip and 1161 Pictory — official-source manifest 005
  - 1111 TidyCal — official-source manifest 008
  - 1129 Filestack and 1145 Typst — official-source manifest 007
  - 1130 Uploadcare — existing 101–120 profile manifest
- Every ID 1081–1180 appears exactly once across the reconciled manifests. All 100 have an evidence-queue item and at least one evidence entry.
- Review queue coverage: 100/100 profiles; 544 candidate signals across the range.
- All 100 profiles remain `in_progress`; no claim was promoted to verified.

## Freshness review

Before refresh, 19 profiles had a pricing checkedAt earlier than 2026-12-31:
- 14 had older evidence dated 2026-12-18 or 2026-12-29 and were rechecked against current official vendor pages/docs.
- Five were already rechecked on 2026-12-30 (Typst 1145, Visme 1155, InVideo 1160, Pictory 1161 and Activepieces 1178). These were intentionally left unchanged to avoid repeating work performed within the previous day.

## Profiles refreshed in place

| ID | Product | Change |
|---:|---|---|
| 1091 | Payload | Current Cloud URL redirects to login; pricing status changed from current to `requires_confirmation`. Self-hosted and enterprise distinctions retained; no historical rate presented as current. |
| 1092 | Prismic | Current Free/Starter/Small/Medium/Platinum/Enterprise tiers rechecked; dollar values remain text-only because ISO currency is not explicit. |
| 1093 | Buttondown | Confirmed first 100 subscribers free and current add-on pricing; base subscriber-count calculator remains variable. |
| 1094 | beehiiv | Replaced obsolete Launch/Scale/Max labels with current Free/Lite/Pro/Enterprise plans; Lite $49/month and Pro $95/month on annual billing, retained text-only because ISO currency is not explicit; confirmed no-card trial. |
| 1099 | Survicate | Reconciled Free plan (25 responses/month), Growth from $56/month annual, Pro from $349/month, Enterprise from $569/month, and separate 10-day no-card trial. |
| 1107 | Jitsi Meet | Reconfirmed self-hosted software is distinct from JaaS managed service; JaaS free endpoint allowance not merged into self-hosted pricing. |
| 1108 | BigBlueButton | Reconfirmed project page links commercial hosting separately; no official project-hosted numeric price published. |
| 1124 | Bynder | Reconfirmed sales-led custom pricing; no public numeric plan price. |
| 1132 | PDF24 Tools | Reconfirmed free online/offline tools; no official paid subscription identified. |
| 1169 | Apidog | Refreshed official pricing and subscription docs: Free up to 4 users; Basic $9, Professional $18, Enterprise $27 per user/month on annual billing; 14-day trial; card required for standard paid trials, not Enterprise Global Edition. |
| 1176 | MuleSoft | Reconfirmed Salesforce page's $2,000/month starting package and shared Mule Credits; not represented as a flat all-features price. |
| 1177 | Pipedream | Reconfirmed Free development tier, Startup $99/month annual or $150 monthly, Business custom, and included user/credit allowances. |
| 1179 | Prowork (formerly Parabola) | Updated identity to current Prowork brand with Parabola as former name; Basic free with 1 user/1,000 credits; paid self-serve and Business pricing remain unpublished/custom; no timed trial inferred. |
| 1180 | Bravo Studio | Reconfirmed explicit USD selector, Starter free, Solo $22/month and Bravo To Go $999 one-time; trial duration/card terms remain unknown. |

## Deliberately not repeated

- Typst 1145, Visme 1155, InVideo 1160, Pictory 1161 and Activepieces 1178 were already checked 2026-12-30 and were not rewritten.
- The seven cross-manifest IDs were located in their actual existing profile files; no replacement records were generated.

## Guardrails and next step

- Evidence IDs added to existing records; plan-level references linked where applicable.
- Currency normalization remains conservative; ambiguous dollar symbols remain unnormalized.
- Current pages with login gates, dynamic pricing or sales-led terms remain `requires_confirmation` or `not_public` as appropriate.
- No claim was marked verified; page capture is not independent claim verification.
- No Main merge, Production deployment, paid service, upgrade or new profile record.
- Run exact-head catalog/engine tests, full-catalog source audit and queue rebuild after these data changes; only accept the refresh if all tests pass and the audit artifacts persist to `d1-6-audit-reports`.


## Exact-head QA correction — 2026-12-31

- The first CI run found one evidence-contract error for Jitsi Meet (1107): the record had a current pricing status but its URL was the JaaS product page, not a Jitsi Meet pricing page. The page itself confirms JaaS is a separate managed service.
- Corrected Jitsi Meet to `pricing.status=not_public` and `pricingPageUrl=null`, preserving the free self-hosted software claim and the separately scoped JaaS evidence. No JaaS paid package was attributed to Jitsi Meet.
- This removes the false current-pricing-without-matching-pricing-evidence error. No product prices or other claims were changed.
- Correction commit: `2e3839a9b1b881e6ee7e7627bcc0762323fdbfce`. Exact-head tests must be rerun.
