# D1.6 official-source reconciliation — IDs 671–680 (2026-12-30)

**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** Ten existing K-12 education and classroom software profiles. Current official vendor pricing/product pages and help documentation rechecked; two existing batch files updated.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Duplicate and manifest reconciliation
- IDs 671–675 already existed in `pricing-2026-12-official-source-666-675-001.json`.
- IDs 676–680 already existed in `pricing-2026-12-official-source-676-685-001.json`.
- No new catalog records were created. Existing profiles were updated in place only.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Structured disposition |
|---:|---|---|---|
| 671 | Nearpod | [Official pricing](https://nearpod.com/pricing) confirms Silver free (300 MB, 40 joins/lesson), Gold (1 GB, 75 joins), Platinum (5 GB, 90 joins) and School/District custom quote (unlimited storage, 250 joins). [Official FAQ](https://nearpod.com/frequently-asked-questions) gives the current annual paid prices: Gold $159/year, Platinum $397/year. FAQ storage for Silver differs from pricing page; retain 300 MB from the current pricing page and flag the discrepancy. | Reconfirmed annual rates and limits; did not overwrite the more current pricing-page storage figure with conflicting FAQ value. |
| 672 | Kahoot! | [Official plans](https://kahoot.com/schools/plans/) explicitly selects US Dollars. Kahoot Go is free; Bronze $3/month equivalent billed annually ($36/year) or $9 monthly; Silver $9/$15; Gold $12/$25; Kahoot! One $19/$35. Current New Year promotion advertises 20% savings through January 8, 2027. | Reconfirmed USD and current offer; kept promo separate from ordinary plan terms and did not infer a timed trial. |
| 673 | Wayground | [Official educator pricing](https://wayground.com/super-pricing) shows Starter/Basic free and Individual/Super at $18/month billed annually ($216/year) with a 7-day trial; educator price is region-dependent and has no explicit ISO code. [Official Business help](https://forbusiness-help.wayground.com/support/solutions/articles/158000411055-participant-limits-in-wayground-for-business-plans) lists USD Business Essential $125/month monthly or $75/month annual ($900/year, up to 3 seats), Business Pro $125/month annual ($1,500/year, minimum 5 seats), and a 14-day Business trial. | Kept educator and Business products separate; preserved null currency for regional educator price and USD only for Business. |
| 674 | Edpuzzle | [Official pricing](https://edpuzzle.com/pricing) confirms Basic free (20 interactive activities, 10 supported assignments), Pro Teacher $13.75/month billed annually (120 supported assignments), optional Pro Teacher Plus $19.25/month annual (up to 250), and Pro School custom quote. Dollar symbol has no explicit ISO code; no timed trial shown. | Reconfirmed plan limits and kept numeric prices null because currency code is not explicit. |
| 675 | GoGuardian | [Official pricing](https://www.goguardian.com/pricing) remains custom quote based on enrollment, product mix, contract length and professional services; volume discounts and multi-year terms may apply. | Retain custom quote; no public price or trial inferred. |
| 676 | Clever | [Official pricing](https://www.clever.com/pricing) scopes school pricing to US and Canada. Secure Access/basic rostering is free; Premium Support starts at $4,000/year, Live Training from $500/session and Technical Consulting $1,200/engagement. Dollar symbols are shown without explicit ISO code. | Reconfirmed free core and paid services; amounts remain text until currency is explicit. |
| 677 | PowerSchool | [Official SIS product page](https://www.powerschool.com/solutions/student-information-system/) is a district sales/contact route; no public numeric SIS rate card is visible in accessible official content. | Classify as sales-led custom quote; no amount or trial inferred. |
| 678 | Infinite Campus | [Official site](https://www.infinitecampus.com/) describes District SIS/Statewide SIS and provides Request a Demo/Contact Us paths; no public numeric subscription price is displayed. | Classify as sales-led custom quote; no amount or trial inferred. |
| 679 | Teachmint | [Official Connected Classroom pricing](https://cart.teachmint.com/pages/connected-classroom-plans-pricing) continues to show a Free Plan effective April 1, 2025 and Enterprise Contact Sales. Free features include classroom/teacher apps, admin login, interactive whiteboard, simulations, announcements, EduAI, cloud storage and live class (subject to fair-use limits; live class up to 100 students). | Reconfirmed India-specific free tier and Enterprise quote; no numeric price or trial inferred. |
| 680 | Gradescope | [Official pricing](https://www.gradescope.com/pricing) offers a full-feature Institutional Trial for one academic term; afterward Basic remains free. Institutional pricing is through a contact form; no public numeric price or fixed day-count/card requirement. | Preserved one-term trial as term-based (not converted to days); Basic remains free after trial. |

## Batch disposition
- IDs 671–680: 10/10 existing records reconciled; no duplicate records created.
- Two existing JSON batch files updated in place with dated official evidence and corrections.
- All ten profiles remain `in_progress`; this is official-source context review, not independent verification.
- Full-catalog queue rebuild/persistence was not run in this pass. The 2026-12-29 queue snapshot may be stale; do not claim it is refreshed.
- No Main merge, Production deployment or public verified promotion.

## Next
Reconcile IDs 681–690 against the existing 676–685 and 686–695 batch manifests and prior reports before any source work. Do not recreate IDs 681–685 already present in the 676–685 batch.
