# D1.6 official-source reconciliation — IDs 691–700 (2026-12-30)

**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** Ten existing behavioral-health, practice-management and dental/medical software profiles. Current official vendor pricing, help, terms and product pages rechecked; two existing batch files updated.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Duplicate and manifest reconciliation
- IDs 691–695 already existed in `pricing-2026-12-official-source-686-695-001.json`.
- IDs 696–700 already existed in `pricing-2026-12-official-source-696-705-001.json`.
- No new catalog records were created. Existing profiles were updated in place only.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Structured disposition |
|---:|---|---|---|
| 691 | SimplePractice | [Official pricing](https://www.simplepractice.com/pricing/) confirms standard Starter $49, Essential $79 and Plus $99/month. Trial starts on Plus, lasts up to 30 days and requires no card; convert within first 7 days for 50% off three months. Plus additional clinicians start at $74/month; 6+ practitioners can request custom pricing. | Reconfirmed no-card 30-day trial and time-limited conversion promotion; standard rates kept distinct. |
| 692 | TherapyNotes | [Official pricing](https://www.therapynotes.com/pricing/) confirms Solo $69/month; Group $89/month for first clinician plus $60/additional clinician; Enterprise 20+ users uses same rates. All plans have a 30-day trial with no card, signup fee or long-term contract. | Reconfirmed rates, trial and clinician basis; add-ons remain separate. |
| 693 | Practice Better | [Official pricing](https://practicebetter.io/pricing) confirms USD: Sprout free; Starter $35 monthly/$25 annual; Professional $69/$59; Plus $99/$89; Team $155/$145 for two practitioners, then $50/additional practitioner. [Official trial page](https://practicebetter.io/free-trial) confirms 14-day paid-plan trials and 30-day Team trial. | Reconfirmed USD, free tier and separate trial lengths. |
| 694 | Tebra | [Official pricing](https://www.tebra.com/pricing/overview) publishes $49–$799/provider/month by solution, specialty, provider count and claim volume. Physician bundles $599/$799 standard or $349/$399 low-volume; Non-Physician $399/$449 or $199/$249; Therapist $225/$299. AI add-ons $99/$149/$99 per provider/month. | Updated plan/low-volume/AI add-on notes; kept currency null because only dollar symbol is shown. |
| 695 | AdvancedMD | [Official pricing](https://www.advancedmd.com/software-pricing/) lists Medical Specialties $429–$1,070/provider/month; Mental Health $130–$399; Physical Medicine $399; Addiction Medicine $399; MedSpa $278; RCM 4–8% of collections; Billing Services $229–$1,070. Encounter pricing $0.87–$1.74/claim or $1.08–$2.17/claim with EHR. Table shows MedSpa $278 while another FAQ answer says $279. | Reconfirmed full pricing range and surfaced MedSpa discrepancy; kept requires_confirmation. |
| 696 | ModMed | [Official solutions](https://www.modmed.com/solutions/) lists Fundamentals+, Premium+ and Enterprise with specialty-specific features and directs buyers to a representative; no numeric subscription price. ModMed Pay setup/terminal/processing fees are separate. | Retain custom quote. |
| 697 | Dentrix | [Official site](https://www.dentrix.com/) describes customizable packages and suites and directs buyers to Request Info/Explore Packages; no public numeric subscription rate. | Retain custom quote. |
| 698 | Open Dental | [Official fees](https://www.opendental.com/site/fees.html) explicitly labels USD: US $199/month/location for first 12 months then $149; Canada $164 then $137; other countries $89/month. Cloud hosting is separate ($250 Small/$520 Medium). [Official ordering page](https://www.opendental.com/site/order.html) offers a free trial version without a stated duration. | Reconfirmed USD and regional amounts; kept cloud hosting separate and trial duration unknown. |
| 699 | NexHealth | [Official practice pricing](https://www.nexhealth.com/pricing) offers custom plans for Scheduling, Forms, Communications, Payments, Verification and Insights; billing can be monthly or annual prepaid. Practice Synchronizer has no separate subscription. [Separate developer API pricing](https://synchronizer.nexhealth.com/pricing) is free sandbox then $0.10/API call and $0.05/webhook. | Kept practice platform quote-based; explicitly separated developer API metering from practice pricing. |
| 700 | Weave | [Official plans](https://www.getweave.com/plans/) confirms Base Plan from $199/month, Coordinate $149/month and Attract $149/month. Full platform has no free trial; new individual products may have separate trials. No long-term contract required; annual discounts may apply. | Reconfirmed base and bundle pricing; no full-platform trial. |

## Batch disposition
- IDs 691–700: 10/10 existing records reconciled; no duplicate records created.
- Two existing JSON batch files updated in place with dated official evidence and corrections.
- All ten profiles remain `in_progress`; this is official-source context review, not independent verification.
- Full-catalog queue rebuild/persistence was not run in this pass. The 2026-12-29 queue snapshot may be stale; do not claim it is refreshed.
- No Main merge, Production deployment or public verified promotion.

## Next
Reconcile IDs 701–710 against the existing 696–705 and 706–715 batch manifests and prior reports before any source pass. Do not recreate IDs 701–705 already present in the 696–705 batch.
