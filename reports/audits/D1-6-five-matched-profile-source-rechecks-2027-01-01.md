# D1.6 — current official-source recheck for matched cohort IDs 43, 214, 247, 312, 345

Date: 2027-01-01
PR: #208
Scope: five existing profiles from the 34-profile matched-evidence cohort. Existing captures and profile manifests were checked first; live official pages were then checked for current terms.

## Findings and structured evidence updates

| ID | Vendor | Current official evidence | Profile action |
|---:|---|---|---|
| 43 | Airtable | Free remains $0; Team $20/billable collaborator/month annually ($24 monthly); Business $45 annually ($54 monthly); Enterprise Scale custom. First workspace receives a 14-day Team trial; later free workspaces under the same account do not. Billing is workspace/collaborator-permission based. | Added two dated primary evidence records (pricing + trial/help-center) and refreshed `checkedAt`. Existing prices, plan structure and status retained. |
| 214 | Highspot | Current tiers remain Good (Equip and engage), Better (Train and practice), Best (Coach and reinforce). All route to Contact Sales; no public numeric price or billing cadence. | Added dated primary evidence and refreshed `checkedAt`. Existing custom-quote classification retained. |
| 247 | LearnUpon | Employees starts from 100 users; Customer Education from 300; Associations from 150. All require demo/quote; no public numeric price or explicit trial terms. Included implementation consultant, customer success and 24/7/365 support. | Added dated primary evidence and refreshed `checkedAt`. Existing thresholds and quote-led classification retained. |
| 312 | Qdrant | Free Tier remains free forever (0.5 vCPU, 1 GB RAM, 4 GB disk); Standard is usage-based; Premium requires minimum spend. | Added dated primary evidence and refreshed `checkedAt`. No numeric Standard price inferred. |
| 345 | Budibase | Self-managed Community remains free/open-source; Cloud has a 14-day full-access trial; Cloud Premium from $299/month (2 creators, 20 end users, 250K monthly actions, 50K AI credits); Enterprise and Dedicated custom. | Added dated primary evidence and refreshed `checkedAt`. Existing mixed model and plan separation retained. |

## Files updated

- `reports/enrichment-batches/database-web-payments-ai-support-vpn-email-001.json` — ID 43.
- `reports/enrichment-batches/D1-6-pricing-profiles-121-140.json` — IDs 214 and 247.
- `reports/enrichment-batches/pricing-2026-12-official-source-053.json` — ID 312.
- `reports/enrichment-batches/pricing-2026-12-official-source-060.json` — ID 345.

Only dated official-source evidence and `checkedAt` were refreshed. No `reviewState` was advanced, no reviewer identity was added, and no claim was marked verified. This is five source rechecks, not five independently approved profiles.

## Official URLs

- Airtable pricing: https://airtable.com/pricing
- Airtable plan overview and trial: https://support.airtable.com/articles/2277136852
- Highspot by Seismic pricing: https://www.highspot.com/pricing/
- LearnUpon pricing: https://www.learnupon.com/pricing/
- Qdrant Cloud pricing: https://qdrant.tech/pricing/
- Budibase pricing: https://budibase.com/pricing/

## Safeguards

- Existing 34-profile Firecrawl capture was reused; this pass used public official web pages only and did not call paid services.
- No values were inferred from third-party marketplace prices.
- Existing profile statuses remain `in_progress`; the 34-profile matched cohort still requires claim-by-claim independent approval.
- No Main merge or Production deployment.