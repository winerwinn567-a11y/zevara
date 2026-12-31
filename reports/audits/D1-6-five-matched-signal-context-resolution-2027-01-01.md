# D1.6 — live source-context resolution for five matched-signal flags

Date: 2027-01-01
PR: #208
Scope: recheck five manual-context flags from the existing 34-profile matched-evidence cohort. This is a narrow follow-up; no prior captures were repeated.

## Findings and disposition

| Catalog ID | Product | Current official-source finding | Data action |
|---:|---|---|---|
| 75 | Trello | Official pricing page lists Free at USD 0 (up to 10 collaborators/workspace), Standard at USD 5/user/month billed annually (USD 6 monthly), Premium at USD 10/user/month billed annually (USD 12.50 monthly), and Enterprise at USD 17.50/user/month billed annually. Official Premium trial page explicitly states 14 days and no credit card required. | Added a dated primary evidence record and structured 14-day trial details. Existing paid plan prices were not changed. |
| 202 | Acuity Scheduling | Current official pricing page states a 7-day free trial for any plan, no credit card needed, and explicitly says no free plan. Prices are USD: Starter $16/month annual-billing equivalent or $20 billed monthly; Standard $27 or $34; Premium $55 or $69. Taxes excluded. | Source flag resolved. The existing 2026-12-30 independent-review report already recorded a 2026-12-26 official pricing check and said the existing profile aligns; that prior profile evidence was reused. No additional JSON update was necessary in this pass. |
| 363 | Prezi | Official pricing page continues to advertise a 14-day trial. Search captures currently show inconsistent paid-price displays ($7/$19/$29 monthly equivalents on one capture and $9/$24/$37 on another). | Added a dated trial-only evidence record. Kept the 14-day trial; did not refresh plan prices or infer card requirements. |
| 547 | Zoho Inventory | Official US pricing page shows Free at USD 0 with 50 orders/month, 1 user and 1 location; paid plans at USD 29/79/129/249 per organization/month billed annually. Official FAQ confirms a 14-day free trial of paid-plan features. | Corrected the structured freeTrial value from unknown to yes and added dated US official evidence. Kept region-specific US allowances and pricing; card requirement remains unknown. |
| 740 | Lawmatics | Official pricing page states tailor-made/custom quotes, no public numeric base subscription price; Essential has 500 contacts, Premium/Enterprise 10,000; Essential/Premium use demo CTA, Enterprise and add-ons include Contact Sales; additional contacts and add-ons are separate. | Added a dated primary evidence record. Existing custom-quote classification retained; no price or trial/free status inferred. |

## Data changes

Four existing JSON records were updated with additional official-source evidence only:
- ID 75 Trello — reports/enrichment-batches/trello-pricing-001.json
- ID 363 Prezi — reports/enrichment-batches/pricing-2026-12-official-source-063.json
- ID 547 Zoho Inventory — reports/enrichment-batches/pricing-2026-12-official-source-099.json
- ID 740 Lawmatics — reports/enrichment-batches/pricing-2026-12-official-source-736-745-001.json

No reviewState was advanced, no reviewer identity was added, and no profile or claim was marked verified. ID 202 was already covered by the 2026-12-26 source refresh and 2026-12-30 independent-review report; this pass only reconfirmed the official page.

## Source references

- Trello pricing: https://trello.com/en/pricing?tab=marketing
- Trello Premium trial: https://trello.com/en-US/free-trial
- Acuity pricing: https://www.acuityscheduling.com/pricing (prior source excerpt: reports/enrichment-batches/D1-6-source-excerpts-194-203-2026-12-26.md; prior review: reports/audits/D1-6-independent-pricing-review-201-210-2026-12-30.md)
- Prezi pricing: https://prezi.com/pricing/
- Zoho Inventory US pricing: https://www.zoho.com/us/inventory/pricing/
- Lawmatics pricing: https://www.lawmatics.com/pricing

## Safeguards

- This resolves five context flags only; it is not independent review of all 2,052 matched signals or all 706 profiles with candidate signals.
- The 34-page cohort capture was reused; no Firecrawl re-scrape or paid service was used.
- Conflicting Prezi price displays are explicitly held.
- Regional Zoho differences are not merged into one universal plan.
- PR #208 remains Draft/unmerged. No Main or Production change.

## QA follow-up

- Regression run `53019998187` on the intermediate data head failed because the new Trello trial evidence did not also link the existing Free-plan source to `pricing.freePlanEvidenceRefs`; the audit emitted one additional `free-plan-evidence-missing` warning for ID 75.
- Corrected the field-level link in `trello-pricing-001.json` at commit `f37d17dc5b1df06c128c47bbd3adb451deb6484e`. No price, plan or review status was changed by this fix.
- Catalog foundation run `53019998190` was cancelled by workflow concurrency. A new source-audit trigger was committed at `42fba96234f7bf9848cf408b7cef95ae7b4cb70c`; exact-head Actions runs were not yet visible at the latest check.
- Vercel Preview for the current branch head is unavailable because the Vercel status check returns the Free build-rate-limit upgrade URL. No exact-head Preview exists in the deployment list. Do not report Preview READY for this head.
