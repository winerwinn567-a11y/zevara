# D1.6 independent pricing-context review — cohort 201–300
**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** 100 catalog profiles, 388 extracted candidate signals, queue reconciliation, and current official-page cross-checks for 15 selected vendors.  
**Gate:** no profile JSON changed; no claim promoted to verified.

## Cohort inventory
- 100/100 catalog IDs have mapped profile records.
- 388 candidate signals: 122 price, 32 free-trial, 112 billing-interval, 9 free-plan, 65 usage-limit, 48 custom-quote.
- Queue states: 50 `candidate_signals_needs_review`; 21 `requires_confirmation`; 13 `no_reachable_source`; 11 `pricing_page_reachable_no_signals`; 2 `homepage_only_needs_pricing_source`; 3 `profile_evidence_matched_pending_independent_review`.
- IDs 237 (Workable), 238 (Ashby), and 239 (15Five) already have earlier dated evidence refreshes in PR history; they were not re-scraped or counted among the new checks below.
- Queue data is an internal worklist, not publishable pricing data. Official-domain reachability or extraction does not verify a claim.

## Current official-source cross-checks

| ID | Vendor | Current official-page findings | Disposition |
|---:|---|---|---|
| 201 | CloudTalk | [Pricing](https://www.cloudtalk.io/pricing/): EUR per user/month: Starter €25 annual / €34 monthly; Essential €29/€39; Expert €49/€69. Starter/Essential minimum 1 license; Expert minimum 3. Calling, numbers, bundles and AI agents are separate; 14-day Expert trial; first 50 AI Receptionist minutes free. | Queue said no reachable source, but an official pricing page is now discoverable. Separate license, calling, add-ons and AI usage; retain EUR and avoid USD conversion. |
| 202 | Acuity Scheduling | [Pricing](https://www.acuityscheduling.com/pricing): USD, taxes excluded. Starter $20 monthly or $16/month annual effective; Standard $34/$27; Premium $69/$55. 7-day trial, no card. | Keep both billing modes, annual effective price, trial condition and calendar limits. |
| 203 | SavvyCal | [Plans](https://docs.savvycal.com/plans-and-pricing): Free setup, but free links cannot accept bookings. Basic $12/user/month or $120/year ($10 effective monthly); Premium $20/month or $200/year ($16.67 effective). No self-serve trial; 30-day money-back guarantee. | Candidate free-trial signal is a false positive. Free setup is not free booking; money-back guarantee is not a trial. |
| 204 | Cal.com | [Pricing](https://cal.com/pricing): Individual free forever (1 user); Teams $12/user/month and Organizations $28/user/month on yearly view; paid tiers advertise 14-day trial; Enterprise custom. | Preserve yearly billing, distinguish Individual free from paid team tiers, exclude unrelated sample/demo numbers. |
| 213 | Chili Piper | [Pricing](https://www.chilipiper.com/pricing): Growth $1,250/month ($15,000/year), 15 seats included, $45/extra seat/month, 45,000 AI credits/year. Scale $42,000/year with 30 seats. ChiliCal standalone $12/user/month, 200-seat minimum. | Extracted “$15” is truncated “$15K/year”, not a $15 plan. Preserve annual commitment, included seats, extra-seat price and credits. |
| 224 | AWeber | [Pricing](https://www.aweber.com/pricing.htm): 14-day trial. Separate Done For You service shown at $20/month billed annually plus a setup fee discounted from $599 to $79. | Do not treat $79 setup fee or Done For You service as core subscription pricing. Preserve promotional and annual-billing context. |
| 225 | GetResponse | [Pricing](https://www.getresponse.com/pricing): Starter $19/month or $15.58/month billed annually; Marketer $59/month or $48.38 annual effective. Starter includes unlimited monthly sends and one custom automation workflow. | Candidate prices align; preserve annual effective price and distinguish email-send allowance from workflow allowance. Trial conditions not established by this capture. |
| 226 | Moosend | [Pricing](https://moosend.com/pricing/): pricing depends on contact count; Pro trial 30 days. Separate prepaid email-credit blocks: 350k/$350, 500k/$500, 750k/$750, 1m/$1,000. | $350+ values are prepaid credit purchases, not monthly subscription tiers. Keep subscription/contact pricing, trial and credits separate. |
| 279 | Sprout Social | [Pricing](https://sproutsocial.com/pricing/): Standard $199, Professional $299, Advanced $399 per seat/month; annual billing; 30-day trial, no card; Enterprise custom. | Per-seat annual-commitment effective monthly rates, not flat account prices. Retain trial and Standard’s five-profile allowance. |
| 285 | Loomly | [Pricing](https://www.loomly.com/pricing): Starter $65 monthly or $49/month billed yearly ($588/year), 12 social accounts/3 users. Beyond $332 monthly or $249 annual effective ($2,988/year); Enterprise custom. | Keep monthly and annual totals distinct, plus social-account/user caps. “Start for free” does not prove trial duration/card policy. |
| 294 | Shippo | [Pricing](https://goshippo.com/pricing) and [official plan FAQ](https://support.goshippo.com/hc/en-us/articles/360003855652-Shippo-Subscription-Plan-Overview): Starter free up to 30 labels/month; Pro 30-day trial. FAQ lists $19/month for 31–200 labels or $205/year; higher tiers vary by label volume and login users. | Queue’s $17/month conflicts with the official support article’s $19/month tier. Hold pending reconciliation; $205 is annual prepaid total, not monthly. |
| 295 | Easyship | [US-origin plans](https://www.easyship.com/plans?country=United+States): Free $0 forever up to 50 shipments/month; Plus $29/month billed monthly up to 500 shipments. | Preserve US origin scope and shipment quotas; do not generalize regional prices. Enterprise/demo messaging is not proof of a Free/Plus trial. |
| 296 | AfterShip | [Pricing](https://www.aftership.com/pricing): product- and volume-specific. Tracking at 1,000 shipments/month: Essentials $59 monthly or $49/month annual effective; Premium $118 monthly or $99/month annual effective. Returns and Shipping have different price tables. | Queue’s $49/$99 are annual effective prices at 1,000 Tracking shipments, not universal monthly starting prices. Separate product and selected volume. |
| 298 | Yotpo | [Reviews & UGC pricing](https://www.yotpo.com/pricing/reviews/): Starter $89/month and Pro $169/month, each up to 500 orders/month; Premium custom quote. | Product-specific to Reviews & UGC, not the whole Yotpo suite. Preserve order-volume cap. |
| 300 | DigitalOcean | [Harness Runtime pricing](https://www.digitalocean.com/pricing/harness-runtime): $0.044/vCPU-hour, $0.0095/GB-hour, $0.05/GiB-month storage; XSmall full-allocation sandbox $0.0535/hour. [Droplet calculator](https://www.digitalocean.com/pricing/calculator) says per-second billing from 2026-01-01, minimum 60 seconds or $0.01. | $0.0535/hour is one Harness Runtime configuration, not a general subscription starting price. Separate compute, memory, storage, AI calls and Droplet billing. |

## High-risk extraction patterns
1. **Truncated numeric strings:** Chili Piper “$15” is $15K/year.
2. **Non-subscription charges:** AWeber $79 is a discounted setup fee; Moosend $350+ are prepaid credits.
3. **Free setup vs usable free product:** SavvyCal account/link setup is free, but booking requires a paid seat.
4. **Per-seat vs flat price:** CloudTalk, SavvyCal, Chili Piper and Sprout Social require per-user/seat basis and sometimes minimum seats.
5. **Annual effective monthly vs monthly billing:** Acuity, SavvyCal, GetResponse, Loomly, Shippo and AfterShip expose different billing views/totals.
6. **Product/volume/region dimensions:** AfterShip meters Tracking/Returns/Shipping separately; Yotpo is product-specific and order-volume based; Easyship result is US-origin scoped; DigitalOcean is usage-metered.
7. **False-positive usage signals:** Testimonials, case-study ROI and demo content can produce numbers that are not plan limits or prices.

## Remaining work
- These 15 source checks are contextual cross-checks, not 388 claim-level independent verifications.
- 50 profiles still have candidate signals; 21 require confirmation; 13 have no reachable source in this snapshot; 11 have reachable pages with no extracted signals; 2 need pricing-source discovery; 3 matched-evidence profiles remain pending independent review.
- Reconcile CloudTalk’s newly found pricing page and Shippo’s $17/$19 discrepancy. Inspect no-signal pages (Demandbase, MailerLite, Twilio Segment, ShipStation) for rendered terms or confirm no public prices.
- Continue non-overlapping review after checking prior `profileBatch` and evidence references. Keep uncertain values unknown or `requires_confirmation`; no claim is verified by reachability or extraction alone.
- No catalog profile JSON changed; no claims were promoted to verified by this report.


## Follow-up reconciliation against existing profile records — 2026-12-30
This correction prevents duplicate work and supersedes the report's “remaining work” note where it named CloudTalk and Shippo as unresolved:

- **CloudTalk (ID 201) was already updated in the existing profile batch** `reports/enrichment-batches/pricing-2026-12-official-source-032.json`. The record includes a fresh 2026-12-30 official pricing evidence entry and separates EUR per-seat Starter/Essential/Expert monthly vs annual billing, minimum licenses, calling/number add-ons, AI products, and the 14-day Expert trial. It remains `in_progress`; this is not independent claim verification. Do not re-scrape or re-enter it.
- **Shippo (ID 294) was already reconciled in** `reports/enrichment-batches/D1-6-pricing-profiles-101-120.json`. The profile separates the USD 19 month-to-month 31–200 label tier from the USD 205 annual total (about USD 17.08/month equivalent), and records higher monthly label-volume tiers, Starter free allowance, user limits and overage. Its evidence record is dated 2026-12-26 and the profile remains `in_progress`. The apparent $17/$19 conflict is already explained by billing cadence; do not rework it as an unresolved price discrepancy.
- The full-catalog queue snapshot cited above was generated 2026-12-29 and predates later profile updates; it is a stale triage snapshot for these fields. The source-audit workflow must regenerate it before any next-batch selection. No new profile JSON change was made in this follow-up.


## Full-catalog refresh trigger
The profile reconciliation above is complete. This documentation commit uses the catalog workflow's required `source audit` trigger phrase so the full 1,250-profile live source audit and review queue can be regenerated against the latest branch state. This refresh is required before selecting any further profile batch because the previously inspected report-branch queue predates these profile changes.


## Post-correction audit trigger
Catalog foundation and BENITEZH regression tests passed on the corrected branch head. This source-audit marker requests a fresh full-catalog audit and queue rebuild after the CloudTalk/Shippo reconciliation and schema corrections. Previous queue snapshots predate these changes and must not be used for new batch selection.
