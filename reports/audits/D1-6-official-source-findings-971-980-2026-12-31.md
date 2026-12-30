# D1.6 official-source reconciliation — IDs 971–980 (2026-12-31)

**Review date:** 2026-12-31  
**Scope:** Ten existing academic research and systematic-review products. IDs 971–975 were found in `pricing-2026-12-official-source-966-975-001.json`; IDs 976–980 were found in `pricing-2026-12-official-source-976-985-001.json`. All ten records were updated in place.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Disposition |
|---:|---|---|---|
| 971 | Connected Papers | [Official pricing](https://www.connectedpapers.com/pricing) explicitly labels USD. Free includes 5 graphs/month; Academic USD $6/month billed $72/year; Business USD $20/month billed $240/year. Group tiers: Academic USD $6/seat/month and Business USD $20/seat/month, billed annually; Academic Library custom quote. | Rechecked current USD prices, free usage cap, annual billing and group tiers. |
| 972 | ResearchRabbit | [Official pricing](https://www.researchrabbit.ai/pricing) lists Free Forever with unlimited searches/collections and up to 50 seed articles; ResearchRabbit+ is USD $10/month on annual billing or USD $12.50/month monthly for US/UK/Canada default pricing. Some countries receive parity discounts; Institution is quote-based. | Normalized USD and separate annual/monthly options based on official FAQ/page. |
| 973 | Paperpile | [Official pricing](https://help.paperpile.com/pricing/) lists Regular at $8.30/month and Expert at $11.50/month, both billed annually; discounted annual equivalents are $4.15 and $5.75/month. Enterprise/Institutions custom; academic discount 50%, group discount up to 20%; 30-day free trial. | Refreshed billing and trial. Dollar symbols remain text-only because ISO currency is not explicit. |
| 974 | Zotero | [Official storage pricing](https://www.zotero.org/storage) explicitly labels USD: 300 MB free, 2 GB $20/year, 6 GB $60/year, unlimited $120/year. Group library storage draws from the group owner's quota at no additional fee. | Reconfirmed exact USD storage tiers; do not conflate free Zotero software with paid cloud storage. |
| 975 | Mendeley | [Official Elsevier product page](https://www.elsevier.com/products/mendeley) describes Mendeley Reference Manager as free to use. The current official page does not publish storage quota, paid Mendeley plan prices or trial duration. | Corrected a product conflation: previous LeapSpace $26/month / $320 per 12 months figures are not attributed to Mendeley Reference Manager. Removed those price tiers and retained only the official free-product claim. Storage quota remains unknown rather than inferred from third-party pages. |
| 976 | ReadCube | [Official pricing](https://about.readcube.com/pricing/) lists Essentials $10/month or $95/user/year; Plus $20/user/month or $185/user/year; Team $30/user/month or $295/user/year. Team trial is 30 days with no credit card; academic discounts 40%; Enterprise custom. | Refreshed plan prices and scoped 30-day no-card trial to Team. Dollar symbols remain text-only; ISO currency not stated. |
| 977 | Covidence | [Official pricing](https://www.covidence.org/pricing/) explicitly labels USD: Single USD $339/year for one review and unlimited collaborators; Package USD $907/year for up to three reviews and unlimited collaborators. Both valid 12 months. Institutions custom; trial available with 500 records. | Reconfirmed USD and review-count billing basis; trial duration remains unspecified. |
| 978 | Rayyan | [Official pricing](https://www.rayyan.ai/pricing) lists Free Forever (3 active reviews, 2 free reviewers, 1 sample, 1 GB library); Essential $8.33/month billed quarterly; Advanced $13.33/month billed quarterly; Business/Academic $41.67/license/month billed annually starting at 5 licenses; Enterprise custom. | Updated billing intervals and institutional minimum. Dollar symbols remain text-only because ISO currency is not stated; no trial inferred from Free plan. |
| 979 | DistillerSR | [Official academic pricing](https://www.distillersr.com/pricing/student-pricing) lists Student $19.95/month (three subscriptions for price of one), Faculty $94/month billed annually, Research Project $194/month billed annually for 1 faculty + 4 students. Departmental (20–45 projects) and Institutional (80–150 projects) require sales/quote. | Refreshed current academic pricing and project/user limits. Dollar symbols remain text-only; no free plan or trial inferred. |
| 980 | ASReview | [Official ASReview site](https://asreview.nl/) describes an open-source AI-aided systematic review project coordinated at Utrecht University; ASReview LAB can be installed and run locally. No vendor subscription price is published. | Kept free/open-source software classification; separate user-managed hosting/compute from vendor pricing. |

## Validation and safeguards

- All ten catalog IDs were already present exactly once in the two existing manifests; the full 944–1043 integrity audit found 100/100 IDs exactly once, zero duplicate catalog IDs, zero duplicate evidence IDs, and zero dangling plan-to-evidence references before this refresh.
- Existing records were updated in place; no new catalog IDs or duplicate profile drafts were created.
- New primary-source evidence IDs `official-pricing-refresh-{971..980}-2026-12-31` were added and linked to existing plan records. Profile review states remain `in_progress`.
- Mendeley correction is material: the old LeapSpace pricing capture was not a valid price record for Mendeley Reference Manager. Current official Elsevier information only supports that Mendeley Reference Manager is free; storage quota and paid Mendeley pricing remain unknown.
- Numeric prices were normalized to USD only where official sources explicitly label USD (Connected Papers, ResearchRabbit default US/UK/Canada, Zotero, Covidence). All other dollar-symbol prices remain text-only.
- Source review is not independent final verification. Full schema validation and exact-head CI are still required. No Main merge or Production deployment was performed.

## Next

Reconcile IDs 981–990 against all existing manifests and `features/catalog.json` before source review. Do not repeat 971–980.
