# D1.6 cohort 401–500 — source-discovery follow-up (2026-12-30)
**Parent:** `D1-6-cohort-401-500-independent-pricing-context-review-2026-12-30.md`  
**Queue baseline:** generated 2026-12-29 23:22:05 UTC.  
**Scope:** revisit 10 profiles classified `no_reachable_source` in that snapshot. Seven official pricing sources are now confirmed or already present in existing profile evidence; three still need discovery. This is a correction layer, not a full queue regeneration.

## Source discoveries / stale queue states

| ID | Vendor | Current official source | Current source facts | Disposition |
|---:|---|---|---|---|
| 407 | SonarQube | https://www.sonarsource.com/plans-and-pricing/ | Cloud Free supports private projects up to 50K LOC; Cloud Team starts $34/month up to 100K private LOC; 14-day trial/no card. Self-managed Server is a separate per-instance annual quote product. | Existing profile already has dated source evidence (2026-12-27) and correct Cloud/Server separation. Queue no-source state is stale; no duplicate profile created. |
| 416 | GitBook | https://www.gitbook.com/pricing | Free individual tier; Premium $125/site/month annual or $150 monthly; Ultimate $250/site/month annual or $300 monthly; additional users $12/user/month annual or $15 monthly; Enterprise custom. Premium/Ultimate have 14-day trial; card requirement not stated. | Existing profile in batch 074 already captures current structure and evidence checked 2026-12-27. Queue no-source state is stale; do not recapture. |
| 417 | ReadMe | https://readme.com/pricing | Starter $0/month; Pro $250/month billed annually; Enterprise custom. Ask AI is a separate $150/month add-on. Pro trial is 14 days with no card according to official documentation. | Existing profile in batch 074 already separates Ask AI from base Pro and captures trial. Queue no-source state is stale; no profile duplication. |
| 437 | Taskade | https://www.taskade.com/pricing and https://help.taskade.com/en/articles/8958646-is-taskade-free | Free: 2 members, 3 deployed apps and no recurring monthly AI credits (credits earned via actions). Starter $6/month annual equivalent (3 users, 10K credits/month); Pro $10 (10 users, 50K); Business $25 (unlimited users, 150K); Max $100 (unlimited users, 600K); Enterprise custom. Web monthly prices differ; Starter $12, Pro $20, Business $50, Max $200. | Existing profile in batch 078 already contains the annual price ladder and current AI credits. Keep annual and monthly options distinct; do not call Free a monthly credit allowance. Queue no-source state is stale. |
| 464 | dbt | https://www.getdbt.com/pricing | Developer Free: 1 seat, 3,000 successful models/month, 1 project. Starter $100/user/month: 5 seats, 15,000 successful models/month, 5,000 queried metrics/month. Enterprise custom. dbt State is $0.094 per daily active target table; dbt Wizard has $100 credit for a 30-day trial then model-token pay-as-you-go/BYOK. | Existing profile in batch 083 already has official pricing evidence checked 2026-12-27 and separates add-ons. Queue no-source state is stale. |
| 474 | Estuary | https://estuary.dev/pricing and https://docs.estuary.dev/getting-started/pricing/ | Developer Free: 10GB/month moved data and 2 connectors, no card. Cloud: $0.50/GB moved plus $100/month per first six connector instances and $50/month per additional instance, prorated hourly. Data counted on capture and delivery. Current pricing page says 30-day Cloud trial after exceeding Developer limits. | Existing profile in batch 085 was corrected in this follow-up: superseded old 2-day trial string with 30-day duration and attached a new 2026-12-30 official pricing evidence record. Profile remains `in_progress`. |
| 483 | Paperform | https://paperform.co/pricing/ | Free $0/month (30 submissions/month, unlimited users/forms, 3 signed docs/month, 5,000 automation credits, 100MB); Pro $49/month billed annually or $59 monthly; Business $124 annual effective or $149 monthly; Enterprise custom. 7-day Pro trial, no card. | Existing profile in batch 087 already contains the pricing and trial details checked 2026-12-27. Queue no-source state is stale; no duplicate profile created. |

## Still unresolved in this no-source cohort slice

- **428 Fern:** prior 26-Dec excerpt batch did not contain a confirmed pricing URL. Keep price unknown until an official current source is located.
- **436 MeisterTask:** no confirmed current official pricing page in the reviewed materials. Do not use third-party comparison pages as price authority.
- **497 Userflow:** no confirmed current official pricing page in the reviewed materials. Do not infer numeric price from third-party directories.

## Structured change and audit implications
- Only ID 474 Estuary was modified in this follow-up: `pricing-2026-12-official-source-085.json` now contains current 2026-12-30 pricing evidence and a 30-day Cloud trial duration. The profile remains `in_progress`.
- IDs 407, 416, 417, 437, 464 and 483 already had source evidence in their canonical profile batches. No new duplicate files or evidence IDs were created for them.
- The 2026-12-29 queue snapshot remains unchanged and will continue to show stale no-source statuses until the full-catalog audit/queue is regenerated from current profile batches.
- No claims were promoted to `verified`; no catalog/Main or Production changes were made.
- Next: retry source discovery for IDs 428, 436 and 497; then regenerate the full 1,250-profile audit/queue after the pending CI workflow is available. Keep PR #208 Draft until independent claim review and visual QA gates pass.


## Final source-discovery closure — IDs 428, 436 and 497 (2026-12-30)

The three remaining profiles from the original 10-item no-source slice now have official vendor pricing sources. The 2026-12-29 queue snapshot remains historical and has not yet been regenerated.

| ID | Vendor | Official source and current findings | Structured action |
|---:|---|---|---|
| 428 | Fern | https://site.buildwithfern.com/pricing — Free forever at $0/month: 10 team members, 1,000 pages, 250 AI credits/month and 2,000 page generations/month; one site; Enterprise custom. Fern is now part of the Postman Agent Stack. | Existing canonical profile in `pricing-2026-12-official-source-076.json` already contains this evidence checked 2026-12-27 and the same limits. No duplicate write. |
| 436 | MeisterTask | https://www.meistertask.com/pricing.md — Basic free; Pro reference pricing EUR 13.50/user/month annual or EUR 17.50 monthly; Business EUR 24 annual or EUR 31 monthly; Enterprise custom. EUR prices are reference rates for Germany, Austria and most of Europe; geo-based rates differ elsewhere. New accounts get a 14-day Business reverse trial, then revert to Basic/free. | Updated existing canonical profile in `pricing-2026-12-official-source-078.json`: replaced stale USD/global price assumptions with the EUR reference pricing and separate annual/monthly options; added 14-day trial evidence; clarified 20/75/350 AI credits per month. Profile remains `in_progress`. |
| 497 | Userflow | https://www.userflow.com/pricing — Essentials USD 300/month or USD 240/month billed annually; Studio USD 500/month or USD 400 annual equivalent; both include 1,000 MAUs and unlimited seats. Additional MAUs start at $40/month per 1,000 and drop to $10 at scale. Studio includes 500 Adoption Agent credits/month; 14-day trial without a card. | Existing canonical profile in `pricing-2026-12-official-source-090.json` already includes the 2026-12-30 current source and structured plan options. No duplicate write. |

### Closure status
- All 10 profiles previously marked `no_reachable_source` in the 2026-12-29 cohort 401–500 snapshot now have a current official pricing page or official pricing documentation identified.
- For IDs 407, 416, 417, 437, 464, 474 and 483, canonical profiles already had dated official evidence; the prior queue state was stale.
- IDs 428 and 497 also already had current canonical evidence; no duplicate profiles were created.
- ID 436 received a targeted structured profile correction for currency, billing cadence, trial and AI-credit basis.
- This closes source discovery only. It does not independently verify all candidate claims or resolve the remaining 9 reachable/no-signal cases and 71 candidate-signal profiles.
- No claim was promoted to `verified`; no catalog/Main or Production changes were made. Regenerate the full 1,250-profile audit/queue after CI becomes available.


## Full-catalog refresh trigger
The cohort follow-up changed canonical profile evidence (Estuary ID 474 and MeisterTask ID 436) and resolved the remaining source-discovery gaps. A full 1,250-profile official-source audit and pricing-review queue rebuild is required now; this commit message intentionally includes `source audit` so the existing no-cost GitHub Actions workflow runs its source-audit, queue-build and report-persistence steps. The audit results, not this note, determine the refreshed queue state.

Final audit-preflight correction: MeisterTask ID 436's new evidence source type is normalized to `official_pricing_page` so its `pricingPageUrl` and `checkedAt` match the evidence-audit contract. The full-catalog source audit is rerun from this latest profile state.

Schema validation correction: MeisterTask profile-level `billingInterval` now uses the allowed canonical value `monthly`; each plan retains its explicit annual and monthly price options. This preserves the mixed billing detail without introducing a non-schema enum.
