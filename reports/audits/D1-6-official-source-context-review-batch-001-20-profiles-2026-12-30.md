# D1.6 official-source context review — batch 001 (20 profiles)

Date: 2026-12-30
Branch: `work/d1-6-missing-profiles-160-170-20261219`
Scope: Recheck the first 20 entries in the existing `independent_review_profile_evidence` queue against their canonical vendor-owned pricing pages. This is a source-context review of already captured evidence, not a new profile-enrichment batch.

## Results

### Current official pages support the queued signal context

| Catalog ID | Product | Signal-level finding |
|---:|---|---|
| 43 | Airtable | Current page confirms Free at no cost, Team at $20/user/month annually, Business at $45/user/month annually, and Enterprise Scale custom pricing/contact sales. Existing evidence separately documents USD billing globally and the first-workspace-only 14-day Team trial. |
| 59 | Google Gemini | US subscriptions page confirms Free $0, Google AI Plus $4.99/month, Pro $19.99/month, Ultra 5x $99.99/month and Ultra 20x $199.99/month. Storage tiers shown are 15 GB, 400 GB, 5 TB, 20 TB and 30 TB. |
| 75 | Trello | Current page confirms Free at $0 for up to 10 collaborators/workspace. It also shows Standard $5/user/month annually ($6 monthly), Premium $10 annually ($12.50 monthly), and Enterprise $17.50/user/month annually. |
| 202 | Acuity Scheduling | Current USD page confirms Starter $16 annual/$20 monthly, Standard $27/$34, Premium $55/$69; all plans have a 7-day trial without a credit card. The queue extractor missed the $69 monthly Premium value, but the existing profile billing unit contains it. |
| 214 | Highspot | Current package page repeatedly routes pricing to Contact sales; no public numeric package price is shown. |
| 247 | LearnUpon | Current page confirms minimum package sizes: Employees from 100 users, Customer Education from 300 users, Associations from 150 users. |
| 345 | Budibase | Current page distinguishes self-managed Community at $0, self-managed Enterprise/Sovereign custom, Cloud 14-day full-access trial, Cloud Premium from $299/month, and Cloud Enterprise custom. Do not describe the Cloud trial as a recurring free Cloud plan. |
| 405 | Applitools | Current page confirms Starter at $667/month paid annually, unlimited users, and 100,000 component checkpoints or 1,000 page checkpoints. A free-trial CTA exists; the page does not state trial duration. |
| 412 | Checkmarx | Current Checkmarx One page explicitly states pricing is tailored to the customer's modules, deployment model and developer count; custom quote is supported. |
| 458 | ZipBooks | Current page confirms a free Starter plan and Start free trial links for Smarter and Sophisticated. Trial duration is not stated on the page. |
| 526 | Planview ProjectPlace | Current page confirms a fully functional 30-day free trial with no obligation or credit card required. |
| 619 | SAP Sales Cloud | Current official page offers Request a quote and Request a demo; no public numeric list price is exposed in the captured page. |
| 666 | Guesty | Current page confirms Guesty Lite at $9 per listing/month plus 1% per reservation and a 14-day trial. Pro pricing depends on listing count and monthly/annual billing; Enterprise is for 200+ listings. |
| 671 | Nearpod | Current page confirms Silver at $0, Gold at $159/year with 1 GB storage, Platinum at $397/year with 5 GB storage, and a Request a quote route for schools/districts. |

### Held for contextual clarification; do not promote

| Catalog ID | Product | Why held |
|---:|---|---|
| 363 | Prezi | Current pricing URL title advertises a 14-day free trial, but the readable page body exposes only language/footer content. Trial scope and current plan details cannot be independently reconciled from this page response alone. |
| 365 | Slido | Current pricing page says pricing requires JavaScript and directs users to contact support for a quote. The current page response does not expose annual plan details; retain the prior annual signal as unconfirmed pending a readable official source. |
| 547 | Zoho Inventory | The queue's US pricing URL redirects to the India pricing page. The visible page shows INR-denominated pricing (for example, ₹999/month billed annually), a free plan after the 14-day trial, and India-specific context. Do not treat these as US USD prices; US profile price claims require a canonical US source or remain held. |
| 646 | Gainsight | The visible Free Trial CTA appears within the Gainsight PX product section, not clearly the core Gainsight CS product. Keep product identity/scope separate; do not apply this trial to the core CS profile without evidence. |
| 640 | Sysdig | Queue item has no canonical candidate URL. No URL was guessed and no live page was selected. |
| 675 | GoGuardian | Queue item has no canonical candidate URL. No URL was guessed and no live page was selected. |

## Coverage and integrity

- 20 existing queue entries inspected; no new vendor research batch or duplicate capture was created.
- 14 profiles have current-page support for their queued signal context.
- 6 profiles remain held or partially supported for the reasons above.
- One additional extraction gap was found: Acuity's current $69 monthly Premium value is present on the official page and in the profile billing unit, but was absent from the queue's extracted price signals.
- No profile JSON was changed.
- No `reviewState` or `verified` field was changed; all claims remain unverified pending the formal independent-review gate.
- No new Firecrawl credits, paid services, upgrades, or purchases were used.

## Next actions

1. Review the remaining 15 fully matched queue profiles without repeating these 20 IDs.
2. Resolve the held product/region cases using already stored official evidence or a canonical official source; keep unsupported facts unknown.
3. After the pending pricing QA corrections, rerun the full-catalog audit and rebuild the review queue before selecting another batch.
4. Keep PR #208 Draft; no Main merge or Production deployment until the review queue, schema checks, regression CI and release QA are all clear.

## Official pages checked

- Airtable: https://airtable.com/pricing
- Google Gemini (US): https://gemini.google/us/subscriptions/?hl=en
- Trello: https://trello.com/pricing
- Acuity Scheduling: https://acuityscheduling.com/pricing
- Highspot: https://www.highspot.com/pricing/
- LearnUpon: https://www.learnupon.com/pricing/
- Budibase: https://budibase.com/pricing/
- Prezi: https://prezi.com/pricing/
- Slido: https://www.slido.com/pricing
- Applitools: https://applitools.com/platform-pricing/
- Checkmarx: https://checkmarx.com/pricing/
- ZipBooks: https://zipbooks.com/pricing/
- Planview ProjectPlace: https://www.planview.com/products-solutions/products/projectplace/projectplace-pricing/
- Zoho Inventory US route (redirects to India): https://www.zoho.com/us/inventory/pricing/
- SAP Sales Cloud: https://www.sap.com/products/crm/sales-cloud/pricing.html
- Gainsight: https://www.gainsight.com/pricing/
- Guesty: https://www.guesty.com/pricing/
- Nearpod: https://nearpod.com/pricing
