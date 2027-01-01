# D1.6 reconciliation of remaining independent-review queue items
Date: 2027-01-01
Branch: work/d1-6-missing-profiles-160-170-20261219
Purpose: reconcile the remaining 14 items in the latest 34-profile independent-review queue against already completed work. This prevents repeating previous research. This note does not change catalog profile fields and does not promote profiles to verified.

## Previously reviewed or updated — do not repeat source research without a new conflict

| ID | Product | Existing work / latest known result | Remaining action |
|---:|---|---|---|
| 365 | Slido | Prior conversation source review found free tier and annual billing; queue currently flags annual interval only. | Confirm exact plan-level price/terms from existing evidence before changing fields. |
| 405 | Applitools | Prior conversation review found Starter at $667/month billed annually and a 14-day trial. | Reconcile plan scope, tax/region and trial eligibility; do not re-fetch absent conflict. |
| 412 | Checkmarx | Prior enrichment report already covered the custom-quote signal. | Reconcile evidence IDs against current profile; no new vendor research. |
| 458 | ZipBooks | Prior enrichment report already covered the free-trial signal. | Reconcile trial duration/card requirement only if profile claims them. |
| 547 | Zoho Inventory | Jan 1 evidence refresh exists; queue signals include $29/$79/$129/$249, free plan/trial, 1/3/5/10 users, monthly/yearly. A prior text comparison flagged “1 user” for field-level checking. | Resolve the existing 1-user mismatch against exact plan table; don't repeat the whole source review. |
| 619 | SAP Sales Cloud | Prior conversation source review found pricing is quote-led / request a quote. | Preserve quote-based status; no public numeric price inferred. |
| 640 | Sysdig | Prior conversation source review found pricing depends on workload/endpoints and quote request. | Preserve custom quote; exact metric/unit and contract terms remain unconfirmed. |
| 646 | Gainsight | Prior conversation source review found a free trial for Product Experience only. | Keep product-specific scope; do not generalize to all Gainsight products. |
| 666 | Guesty | Prior enrichment report and live-review evidence already exist for this profile. | Reconcile the $9 candidate to the correct product, region and billing basis; no repeated source crawl. |
| 671 | Nearpod | Prior conversation source review found Silver free, Gold $159/year and Platinum $397/year; queue also contains 1 GB and 5 GB usage signals. | Confirm storage-limit scope and plan mapping against existing captured evidence. |
| 675 | GoGuardian | Prior conversation source review found pricing is quote-based and depends on student count, products and term. | Keep custom quote; no numeric price inferred. |
| 690 | DrChrono | Prior conversation source review found Foundation/Growth/Premium package structure and request-a-quote pricing. | Keep quote-based status; do not invent numeric plan prices. |
| 740 | Lawmatics | Jan 1 official-source evidence refresh exists for 500 and 10,000 contacts plus custom pricing. | Resolve plan-to-limit mapping; do not infer a public price from quote language. |
| 965 | Auvik | Prior official-source refresh exists; free-trial signal captured. | Reconcile trial eligibility/duration with current evidence; no repeated source research. |

## Queue accounting
- Latest machine-generated queue (2027-01-01T13:28:08.833Z) had 34 profiles pending independent review.
- Two new review reports now document 20 profiles: IDs 43, 75, 202, 214, 236, 241, 247, 312, 345, 363, 724, 738, 749, 828, 892, 916, 930, 1029, 1188, 1231.
- The 14 IDs in this reconciliation are not new research targets; prior conversation or repository evidence already exists. They remain pending in the generated queue until their existing evidence and field-level conflicts are reconciled in the catalog/review workflow.
- Do not claim 34/34 complete. Do not change profile verification state based on this reconciliation note.
- Next priority is field-level reconciliation of these 14 existing profiles, then work on the larger queue: 678 signal reviews, 199 conflicting-source claims, 154 unreachable-source profiles, 114 pages with no readable pricing signals, and 71 homepage-only profiles.
