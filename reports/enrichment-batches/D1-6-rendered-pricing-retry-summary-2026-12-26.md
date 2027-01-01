# D1.6 rendered pricing retry — batch 141–640 (2026-12-26)

## Retrieval
- 49/49 pages from the `inspect_pricing_page_for_rendered_or_unparsed_terms` queue were retried with a 5-second JavaScript render wait.
- 49/49 scrape operations completed; 0 failed.
- Five detailed excerpt reports: `D1-6-rendered-pricing-retry-001` through `-005`.
- Retry job: `job_2881e3ab4c47bc263244b81f`.
- These are source captures; successful retrieval does not by itself verify a profile claim.

## Profile updates from rendered pages
Additional source evidence was attached to 18 profiles: IDs 187, 221, 227, 256, 293, 305, 327, 337, 375, 445, 481, 496, 564, 589, 599, 607, 616 and 627.

### Structured fields changed
- **ID 187 HubSpot Service Hub:** Free plan evidence; Free plan limit up to 2 users. Customer Agent 14-day access is explicitly conditional on purchase of a paid Service seat, not a general Service Hub trial.
- **ID 256 Expensify:** Free Submit and 30-day trial evidence added; card requirement changed to unknown because the page does not establish no-card access for the paid-plan trial.
- **ID 327 StackBlitz:** corrected Pro Annual and Teams Annual billing intervals to annually; preserved monthly-equivalent prices and documented up to 10 editors on Teams.
- **ID 496 Chameleon:** Growth plan price updated from $1,250 to $1,750/month billed annually; added 10,000 AI-credit trial limit. Startup $279/month for 2,000 MTUs and Pro $750/month remain.
- **ID 589 AIOSEO:** Plus $99.50/year, Pro $199.50/year and Elite $299.50/year added as promotional 50%-off prices; regular prices noted. Added website limits 3/10/100 and AI credits 25K/50K/200K.
- **ID 599 Affinity:** confirmed Free plan is available to all Canva account holders, including Canva Free; Canva AI tools require paid Canva.
- **ID 607 Apptivo:** trial duration set to 14 days; card requirement unknown.
- **ID 616 Bitrix24:** Free plan unlimited-users limit added.
- **ID 627 Bitdefender Business:** selected business-product free-trial path recorded; duration/card requirement unknown; MSP usage-based pricing kept separate from standard business subscriptions.

### Evidence/notes strengthened without unsafe price changes
- **ID 221 MailerLite:** 14-day premium-feature trial, no card; annual price equivalents recorded in notes pending subscriber-tier mapping.
- **ID 227 Twilio:** current platform pricing page captured; Segment-specific scope remains to be mapped.
- **ID 293 ShipStation:** 30-day no-card trial and shipment-volume price ladders captured; existing plan mapping retained pending review.
- **ID 305 Heroku:** official Dyno price points and separate add-on pricing reconfirmed; evidence linked to existing plans.
- **ID 337 Bubble:** Free/paid workload-unit and AI-credit limits reconfirmed; evidence linked to existing plans/limits.
- **ID 375 Hugging Face:** Pro/Team/Enterprise and storage/transfer prices reconfirmed; evidence linked to existing plans/limits.
- **ID 445 Time Doctor:** 14-day no-card trial, $12 annual / $14 monthly pricing, data-retention add-on and 15-user minimum reconfirmed.
- **ID 481 Redpanda:** 14-day no-card trial and usage-based pricing reconfirmed.
- **ID 564 Finale Inventory:** Essentials $499/month, Growth $799/month, Enterprise custom; upper-tier limits reconfirmed.

## Test baseline
After these supported additions:
- planCount: 4,095
- availablePlans: 3,043
- availablePlansWithoutPrice: 976
- limitRecords: 1,342

The pricing-audit test expectations were updated to match the intentional, evidence-backed changes. On head `b4d1878e4960fa2bc1efa0b1975eb2728959a3f1`, test ×2, regression-tests ×2 and catalog-tests passed.

## Guardrails
- No profile was marked Verified; independent review is still required.
- Currency/region remains unknown when the source does not explicitly establish it.
- Promotional prices are labeled as promotions; renewal and eligibility terms remain to be checked.
- Product-segment differences (HubSpot Customer Agent, Atera MSP, Sage UK, Twilio platform vs Segment, Bitdefender MSP) are not merged into unrelated profile fields.
- PR #208 remains Draft; Main and Production untouched.
