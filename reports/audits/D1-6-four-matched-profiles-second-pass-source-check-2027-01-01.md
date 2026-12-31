# D1.6 matched-evidence second-pass source check — four profiles

Date: 2027-01-01
PR: #208 — `work/d1-6-missing-profiles-160-170-20261219`
Scope: current official-source recheck for IDs 412, 458, 526 and 666. Gumloop (390) was excluded because its profile correction and source reconciliation are already recorded in `D1-6-matched-signal-review-gemini-filevine-gumloop-2026-12-30.md`. This report is source-context triage, not independent human approval.

## Findings

| ID | Product | Current official-source finding | Safe disposition |
|---:|---|---|---|
| 412 | Checkmarx | Current Checkmarx One pricing page presents Essentials, Professional and Enterprise as custom-quote packages, with credit-based calculators/rate-card usage for selected capabilities. It explicitly says Checkmarx One has no self-serve free trial; personalized demo is offered. Separate products/offers must not be conflated: Developer Assist has a separate one-month free access offer and a $25/month/user purchase price; Fusion SAST has separate limited free-scan terms. | Keep Checkmarx One quote-led and no self-serve trial. Do not attach Developer Assist or Fusion SAST price/trial terms to Checkmarx One. Credits are usage estimates, not a public subscription list price. |
| 458 | ZipBooks | Official pricing page shows Starter Free, Smarter 15, Sophisticated 35, and Accountant with no numeric price in the captured page. Currency code and billing interval for 15/35 are not explicitly visible in the current capture. Official help center says Starter is free forever and activating starred advanced features starts a 30-day trial, no contract/card; cancelling returns the account to Starter. | Keep Starter free. Hold currency and billing cadence for 15/35 until explicit first-party evidence. Trial is 30 days for advanced features triggered in-product; do not infer card requirement beyond the help page's explicit no-card statement. |
| 526 | Planview ProjectPlace | Current official pricing page describes one fully functional product plan but directs users to Contact us for pricing. It offers a fully functional 30-day trial with no obligation and no credit card required. | Keep numeric price unknown/custom quote. Record 30-day trial and no-card condition; do not copy third-party marketplace contract prices. |
| 666 | Guesty | Current official pricing and package pages state Guesty Lite is for 1–3 listings. Pricing distinguishes an annual LiteOptimizer offer from standard subscription pricing: from $9/listing/month plus 1% per reservation when PriceOptimizer is included; annual without PriceOptimizer from $27/listing/month; monthly from $29/listing/month. Lite has a 14-day free trial with no credit card. Pro is for 4–199 listings and quote-led; Enterprise starts at 200 listings and is customized. | Keep $9 offer separate from standard annual/monthly pricing and the 1% reservation component. Preserve per-listing unit and 1–3 listing eligibility. Do not generalize Lite trial to Pro/Enterprise. |

## Official sources checked

- Checkmarx One pricing and package FAQ: https://checkmarx.com/pricing/
- Separate Developer Assist offer: https://info.checkmarx.com/free-trial
- Separate Fusion SAST trial terms: https://try.checkmarx.com/
- ZipBooks pricing: https://zipbooks.com/pricing/?locale=en
- ZipBooks Starter/trial help: https://help.zipbooks.com/en/articles/3069039-did-my-free-plan-expire
- Planview ProjectPlace pricing: https://www.planview.com/products-solutions/products/projectplace/projectplace-pricing/
- Planview ProjectPlace trial page: https://www.planview.com/products-solutions/products/projectplace/enterprise-trial/
- Guesty pricing: https://www.guesty.com/pricing/
- Guesty Lite package and pricing details: https://www.guesty.com/packages/guesty-lite/
- Guesty Lite fee/billing help: https://help-lite.guesty.com/hc/en-gb/articles/26163270264605-How-are-Guesty-Lite-fees-calculated

## Guardrails

- No profile JSON changed because exact batch-to-profile file mapping was not proven in this pass.
- No claim was promoted to verified; no reviewer identity was added.
- Gumloop ID 390 was deliberately excluded as already corrected in the prior matched-signal report.
- This report does not close the full matched-evidence review bucket or the wider 1,250-profile D1.6 task.
- No Main merge, Production deployment, paid service or paid upgrade.
