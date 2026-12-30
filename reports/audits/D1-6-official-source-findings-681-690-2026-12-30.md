# D1.6 official-source reconciliation — IDs 681–690 (2026-12-30)

**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** Ten existing institutional learning and healthcare software profiles. Current official pricing, terms and product pages rechecked; two existing batch files updated.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Duplicate and manifest reconciliation
- IDs 681–685 already existed in `pricing-2026-12-official-source-676-685-001.json`.
- IDs 686–690 already existed in `pricing-2026-12-official-source-686-695-001.json`.
- No new catalog records were created. Existing profiles were updated in place only.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Structured disposition |
|---:|---|---|---|
| 681 | ExamSoft | [Official demo route](https://credentialing.examsoft.com/request-a-demo/) invites institutions and credentialing bodies to request a customized demonstration; no public numeric rate or software trial is displayed. | Retain custom quote; demo is not a free trial. |
| 682 | Meazure Learning | [Official Terms](https://www.meazurelearning.com/terms-of-service) say the current fee schedule is available through the Testing Institution and may include premium services. [Official demo page](https://www.meazurelearning.com/contact-us/demo-request) offers a free demo, not a software trial. | Set quote-based status; do not treat the free demo as a free trial. |
| 683 | Coursera for Business | [Compare Plans](https://www.coursera.org/business/compare-plans/) currently advertises a 50% Team promotion at $199.50/user/year with a 14-day money-back guarantee. [Teams calculator](https://www.coursera.org/business/teams/) separately displays $399/year annual or $438.90/year quarterly per license. Enterprise is 500+ users and custom. Official pages conflict on the current Team amount; refund guarantee is not a trial. | Kept numeric price null and status requires_confirmation; recorded both displays instead of choosing one. |
| 684 | Udemy Business | [Official plans](https://business.udemy.com/plans/) shows Team $360/user/year billed annually for 2–50 people; Enterprise is contact sales. [Official Team FAQ](https://business.udemy.com/team/) says a 14-day free trial is available in many regions, not universally. Older $216 promotional amount is not shown on the current plans page. | Updated Team amount as text; trial is region-limited; currency remains unnormalized. |
| 685 | LinkedIn Learning | [Official Teams page](https://business.linkedin.com/learn/product/linkedin-learning-for-teams) shows USD $379.88/seat/year for teams with 20 or fewer licenses. [Official Help](https://www.linkedin.com/help/learning/answer/a768297) confirms a one-month trial and the same post-trial annual price. | Reconfirmed USD price and structured one-month trial; enterprise organization-wide terms remain sales-led. |
| 686 | Degreed | [Official pricing](https://degreed.com/experience/pricing/) says Degreed Intelligence is priced per person based on workforce size; Degreed Experiences is a separate per-person add-on. Combined products are quoted; no numeric rate. | Changed model description to per-seat/person with custom quote; kept amounts null. |
| 687 | Google Classroom | [Current official editions page](https://edu.google.com/workspace-for-education/products/classroom/editions/) says Education Fundamentals is free for qualifying institutions; Education Standard, Teaching and Learning, and Education Plus all show Contact for pricing. Older $3/$4/$5 amounts are no longer displayed on the current page. | Corrected paid editions to quote-only; retained Fundamentals free. Old numeric prices are not current claims. |
| 688 | athenahealth | [Official Cost & Value page](https://www.athenahealth.com/why-choose-us/cost-value) says pricing corresponds to the organization's collections, with minimal upfront costs and no long-term contracts; no numeric percentage is published. | Retain usage/collections-based custom pricing; percentage and rate remain null. |
| 689 | eClinicalWorks | [Official pricing](https://www.eclinicalworks.com/products-services/pricing/) shows EHR Only $499/month/provider, EHR with Practice Management $599/month/provider, and RCM as a Service at 2.9% of practice collections. No start-up costs; training/implementation and statement/transaction fees may apply. Dollar symbols have no explicit ISO code. | Added RCM as a separate usage-based service; kept dollar amounts in text until ISO currency is explicit. |
| 690 | DrChrono | [Official pricing](https://www.drchrono.com/pricing/) lists Foundation, Growth and Premium as Request a Quote. Public add-on/overage fees include $30/provider/month for extended lab integration, $0.05/text, $0.07/faxed page, $0.10/phone call and card processing 3.25% + $0.30. No trial duration is shown. | Retain quote-only base plans; refresh separate add-on and usage fees; trial remains unknown. |

## Batch disposition
- IDs 681–690: 10/10 existing records reconciled; no duplicate records created.
- Two existing JSON batch files updated in place with dated official evidence and corrections.
- All ten profiles remain `in_progress`; this is official-source context review, not independent verification.
- Full-catalog queue rebuild/persistence was not run in this pass. The 2026-12-29 queue snapshot may be stale; do not claim it is refreshed.
- No Main merge, Production deployment or public verified promotion.

## Next
Reconcile IDs 691–700 against the existing 686–695 and 696–705 batch manifests and prior reports before another source pass. Do not recreate IDs 691–695 already present in the 686–695 batch.
