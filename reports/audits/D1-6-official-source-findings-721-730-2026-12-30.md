# D1.6 official-source reconciliation — IDs 721–730 (2026-12-30)

**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** Ten existing construction and field-project software profiles. Current official pricing/product pages and help documentation rechecked; two existing batch files updated.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Duplicate and manifest reconciliation
- IDs 721–725 already existed in `pricing-2026-12-official-source-716-725-001.json`.
- IDs 726–730 already existed in `pricing-2026-12-official-source-726-735-001.json`.
- ID 721 already had current official evidence dated 2026-12-30; no duplicate evidence was added.
- No new catalog records were created. Existing profiles were updated in place only.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Structured disposition |
|---:|---|---|---|
| 721 | Simpro | [Official pricing](https://www.simprogroup.com/pricing) remains quote-based by office/field team size and add-ons; monthly or annual billing; initial setup fee varies by onboarding, training, migration and customization. No numeric price or trial duration. | Existing 30-Dec evidence retained; quote-only and setup fee remain explicit. |
| 722 | BuildOps | [Official pricing](https://buildops.com/pricing) customizes price by crew size, trades, field/office users, modules and integrations. Discovery, personalized demo and proposal; subcontractors do not require separate licenses. | Retain custom quote; no numeric amount inferred. |
| 723 | Zuper | [Official field-service page](https://www.zuper.co/field-service-management-software) says pricing varies by company size and selected tools/modules and directs prospects to a demo; no public price/trial. | Retain custom quote. |
| 724 | Procore | [Official pricing](https://www.procore.com/pricing) charges an upfront annual fee based on selected products and Annual Construction Volume (ACV). Unlimited users, data/storage and 24/7 support; Field Productivity is separately priced by FTE. | Retain annual custom quote; separate FTE-priced product exception. |
| 725 | Autodesk Forma | [Site Design](https://www.autodesk.com/products/forma-site-design/buy) is $85/month or $59/month annual-billed, but also $700/year or $2,100/3 years (annual displays do not match exactly); Flex $300/100 tokens. [Forma for Buildings](https://www.autodesk.com/products/forma-for-buildings/buy) is $125/month or $84 annual-billed, $1,000/year or $2,995/3 years. Site Design has a 30-day free trial; Buildings offers up to 30-day money-back guarantee, not trial. | Kept currency null and amounts in text; preserved annual-rate discrepancy and distinguished trial from refund guarantee. |
| 726 | Buildertrend | [Official pricing](https://buildertrend.com/pricing/) customizes by builder type, annual revenue and needs; full feature set, unlimited users/projects. [Official FAQ](https://buildertrend.com/frequently-asked-questions/) explicitly says no free trial, only personalized demos. | Set freeTrial to no; keep quote-only. |
| 727 | Contractor Foreman | [Official plans](https://contractorforeman.com/plans-monthly/) lists Basic annual-only $49/month equivalent ($588/year); Standard $139/month, Plus $199, Pro $279, Unlimited $399. Annual equivalents $49/$105/$166/$221/$332 per month; 30-day trial. Dollar symbol has no ISO code. | Reconfirmed plan tiers and trial; amounts remain text because currency is not explicit. |
| 728 | Fieldwire | [Official pricing](https://www.fieldwire.com/pricing/) shows Basic free (5 users, 3 projects, 100 sheets), Pro $39, Business $64 and Business Plus $89/user/month billed annually. Currency selector exists but selected currency is not captured. | Reconfirmed free tier and per-user pricing; currency remains null. |
| 729 | Bluebeam | [Official pricing](https://www.bluebeam.com/pricing/) confirms USD Basics $260, Core $330, Complete $440 and Max introductory $590 per user/year. [Official Max trial](https://www.bluebeam.com/try-max/) confirms 14-day trial, no card, for Max only. | Reconfirmed USD rates; structured Max-specific trial, not universal trial. |
| 730 | STACK | [Current official pricing](https://www.stackct.com/pricing/) displays Takeoff & Estimate from $299/user/month, Build & Operate $49/user/month and Full STACK $348/user/month. Takeoff & Estimate has a free version; Build & Operate has a two-week trial. Existing Help Center evidence describes annual per-user billing and a 30-day trial, conflicting with the current pricing page. | Retained requires_confirmation; no billing-period or trial duration normalized until vendor clarifies. |

## Batch disposition
- IDs 721–730: 10/10 existing records reconciled; no duplicate records created.
- ID 721 already had current evidence; IDs 722–730 received refreshed official evidence in the two existing JSON batch files.
- All ten profiles remain `in_progress`; this is official-source context review, not independent verification.
- Full-catalog queue rebuild/persistence was not run in this pass. The 2026-12-29 queue snapshot may be stale; do not claim it is refreshed.
- No Main merge, Production deployment or public verified promotion.

## Next
Reconcile IDs 731–740 against the existing 726–735 and 736–745 batch manifests and prior reports before another source pass. Do not recreate IDs 731–735 already present in the 726–735 batch.
