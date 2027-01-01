# D1.6 official-source reconciliation — IDs 731–740 (2026-12-30)

**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** Ten existing construction, property-management and legal software profiles. Current official pricing/product pages rechecked; two existing batch files updated.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Duplicate and manifest reconciliation
- IDs 731–735 already existed in `pricing-2026-12-official-source-726-735-001.json`.
- IDs 736–740 already existed in `pricing-2026-12-official-source-736-745-001.json`.
- IDs 731 and 734 already had current official evidence dated 2026-12-30; no duplicate evidence was added for them.
- No new catalog records were created. Existing profiles were updated in place only.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Structured disposition |
|---:|---|---|---|
| 731 | Raken | [Official pricing request](https://www.rakenapp.com/request-pricing) keeps Performance personalized and says no per-sheet/user/photo counting; unlimited projects/reports, free collaborators, support and onboarding. Existing official Help confirms a free trial but no duration. | Current 30-Dec evidence retained; no duration inferred. |
| 732 | Follow Up Boss | [Official pricing](https://www.followupboss.com/pricing) lists Grow $69/user/month monthly or $58 annual-billed; Pro $499/month for 10 users or $416 annual; Platform $1,000/month for 30 users or $833 annual. Additional-user rates and calling add-on are separate. All plans advertise free trial/no contracts; duration not stated. | Reconfirmed current monthly/annual pricing and trial existence; no duration or ISO currency inferred. |
| 733 | Real Geeks | [Official pricing](https://www.realgeeks.com/real-geeks-pricing) shows Platform $399/month plus $500 one-time setup (2 users); Social Lead $299/package/month; Search and Seller $599/package/month; Geek AI Text $49/month (included with lead packages); IDX $10/board/month. Additional users are tiered; content build/homepage design are separate one-time services. | Reconfirmed all base/add-on amounts and separated $1,000 homepage design from $500 platform setup. |
| 734 | Rent Manager | [Official pricing](https://www.rentmanager.com/pricing/) lists Basic, Plus and Premium feature tiers; Basic supports up to 100 units. No public numeric subscription price; quote required. | Existing 30-Dec evidence retained; custom quote. |
| 735 | DoorLoop | [Official pricing](https://www.doorloop.com/pricing) shows DoorLoop One $199/month for up to 79 units, billed annually; monthly is 20% higher. The same page shows $1.90/unit/month but its 10-unit example remains $199, so the per-unit figure conflicts. Connect AI starts $100/month; Multiply $200/month/invite-only. No-card try/upgrade route, no fixed duration. | Set requires_confirmation; preserve portfolio price and unit-price conflict, no trial duration inferred. |
| 736 | Propertyware | [Official pricing](https://www.propertyware.com/pricing/) confirms Basic $1/unit/month ($250 minimum), Plus $1.50 ($350 minimum), Premium $2 ($450 minimum); implementation fee is 2x monthly subscription; Enterprise/API adds $1/unit/month; 50-unit increments and transaction fees apply. | Reconfirmed per-unit rates and minimum/implementation fees; currency remains null. |
| 737 | TenantCloud | [Official pricing](https://www.tenantcloud.com/pricing) confirms Free $0, Essentials from $12.42/month, Pro from $16.58/month and Business from $100/month/custom. Business has a 14-day trial; taxes may apply. | Reconfirmed free tier and paid starting rates; Business trial structured. |
| 738 | Filevine | [Official pricing](https://www.filevine.com/pricing/) says core packages are custom. LOIS Explore is a free tier/trial for legal AI research/drafting with no card, but does not include Filevine Case Management. Paid LOIS products are sales-scoped. | Kept core custom quote and separated LOIS Explore free tier/trial from the core platform. |
| 739 | Smokeball | [Official pricing](https://www.smokeball.com/pricing) lists Bill, Boost, Grow and Prosper+; all require a personalized quote by firm size/user count, contract term and add-ons. No numeric prices or trial terms. | Retain custom quote; no price or trial inferred. |
| 740 | Lawmatics | [Official pricing](https://www.lawmatics.com/pricing) keeps Essential, Premium and Enterprise custom; Essential/Premium minimum 3 users, Enterprise 5; contacts 500 vs 10,000. AI add-ons can be outcome- or user-priced; Time & Billing separate. | Retain custom quote and minimum user/contact limits. |

## Batch disposition
- IDs 731–740: 10/10 existing records reconciled; no duplicate records created.
- IDs 731 and 734 already had current evidence; IDs 732, 733 and 735–740 received refreshed official evidence in the two existing JSON batch files.
- All ten profiles remain `in_progress`; this is official-source context review, not independent verification.
- Full-catalog queue rebuild/persistence was not run in this pass. The 2026-12-29 queue snapshot may be stale; do not claim it is refreshed.
- No Main merge, Production deployment or public verified promotion.

## Next
Reconcile IDs 741–750 against the existing 736–745 and 746–755 batch manifests and prior reports before another source pass. Do not recreate IDs 741–745 already present in the 736–745 batch.
