# D1.6 official-source pricing refresh — IDs 1061–1070 (2026-12-31)

**Scope:** Reconciled IDs 1061–1070 against the generated 1,250-profile audit and review queue before editing. All ten IDs already existed; no duplicate profile records were created.

## Prior completed refreshes — do not repeat

IDs 1061–1065 (GitKraken, Fork, Tower, Lunacy, Spline) already had official pricing refresh evidence dated 2026-12-31 in the existing `pricing-2026-12-official-source-1056-1065-001.json` manifest. Their records were inspected and left unchanged in this pass.

## New official-source refreshes

| ID | Product | Official source and finding | Data treatment |
|---:|---|---|---|
| 1066 | Rive | [Pricing](https://rive.app/pricing) and [official pricing documentation](https://rive.app/docs/account-admin/pricing). Free; Cadet $9/seat/month annual equivalent ($108/seat/year paid upfront; $17 monthly); Voyager $32 annual equivalent ($384/year; $49 monthly); Enterprise $120 annual equivalent ($1,440/year). Seat caps 3 and 25 for Cadet/Voyager. | Prices remain text-only because the source does not explicitly identify ISO currency. Distinguished monthly billing from annual upfront totals. Captured free CLI allowance and tier limits. No timed trial stated. |
| 1067 | LottieFiles | [Official pricing](https://lottiefiles.com/pricing): Individual promotional $9.99 vs $19.99 reference price per user/month billed annually; Team $24.99/user/month billed annually; Team+ and Enterprise custom. FAQ says free preview/testing/sharing/basic edits; MCP is free to try during beta. | Dollar amounts remain text-only because ISO currency is not explicitly identified. Added free access tier; MCP beta access is not classified as a general paid-plan trial. No timed subscription trial stated. |
| 1068 | Akaunting | [Official cloud plans](https://akaunting.com/plans): Standard $12 monthly / $8 annual equivalent; Premium $36/$24; Elite $84/$56; Ultimate $218/$145. Page confirms all prices USD and yearly billing saves four months. Product homepage identifies free open-source self-hosting. | Normalized USD. Added separate self-hosted free option and four hosted cloud tiers. Trial CTA exists on each Cloud plan, but duration/card terms are not stated. |
| 1069 | Invoice Ninja | [Official pricing](https://invoiceninja.com/pricing-plans/): Free (5 clients); Pro $14/month or $140/year; Enterprise from $18/month, scales by account-user count; Premium Business custom from $280/year. [Official facts page](https://invoiceninja.com/invoice-ninja-facts/) identifies list prices as USD. | Refreshed in existing `D1-6-pricing-profiles-101-120.json`. Normalized USD; added annual Pro option. 30-day money-back promise is explicitly not a free trial. |
| 1070 | Dolibarr | [Dolibarr project homepage](https://www.dolibarr.org/) identifies free open-source ERP/CRM. [DoliCloud pricing](https://www.dolicloud.com/en-pricing.php) is a separate hosted-service offer: Basic €14/user/month; Premium €30/month base + €15/user/month; both advertise 30 days or more free trial, no commitment. | Kept core software free and separated DoliCloud's third-party hosting/support charges. Normalized EUR where explicit. Trial belongs to DoliCloud hosting, not the Dolibarr software. |

## Existing manifest updates

- `reports/enrichment-batches/pricing-2026-12-official-source-1066-1075-001.json`: IDs 1066, 1067, 1068 and 1070 updated in place.
- `reports/enrichment-batches/D1-6-pricing-profiles-101-120.json`: ID 1069 updated in place.
- IDs 1061–1065 were verified as already refreshed 2026-12-31 and were not modified.
- Evidence references were added to plan entries and trial-status fields.
- No profile was promoted to verified. All five newly refreshed records remain `in_progress` pending independent claim-level review.

## QA cautions

- Rive and LottieFiles use dollar symbols without explicit ISO currency; numeric price and currency fields remain null.
- Akaunting USD is explicit in the official plan page.
- Invoice Ninja USD is explicitly confirmed by its official company facts page.
- DoliCloud is not Dolibarr software pricing. Keep hosted-service prices and trial separate from the free open-source product.
- Free access, timed trial, beta access, and money-back guarantees are not interchangeable.
- Exact-head catalog schema, regression and full source audit must pass before acceptance.


## Exact-head QA follow-up — 2026-12-31

- Initial catalog run against intermediate commit `aed4e3173af4b509d68be3c67fd3bd8bafc3e29d` stopped at duplicate catalog profile ID 1069. No record was deleted or overwritten to address that transient failure.
- Added a regression test requiring duplicate-profile errors to identify both source filenames, and improved the error text accordingly. The test failed before the code change and passed after it.
- On the later exact head `817a35abe042057b1d52ab14e10e01317286ac27`, Catalog foundation workflow run `52991171777` passed all catalog and engine tests, and BENITEZH regression run `52991171744` passed the full repository test suite. Zevara source regression run `52991171707` also passed.
- The current canonical Invoice Ninja profile (ID 1069) remains in `D1-6-pricing-profiles-101-120.json`; no duplicate profile was deleted. Current catalog build passed. Full-catalog source audit and queue refresh still need to run on a post-refresh trigger head.
- The previous Saleor (1071) trial-evidence validation warning was not reproduced on the passing exact head; its current manifest contains the trial-status evidence reference.
