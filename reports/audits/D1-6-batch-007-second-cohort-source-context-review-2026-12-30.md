# D1.6 Batch 007 — second cohort source-context review

Date: 2026-12-30
Firecrawl job: `job_cc22083f42174d9be6cafcd4`

This report records additional detail from existing Batch 007 captures. No URLs were recaptured. It is source-context triage, not independent final claim verification. No profile JSON changed and no claim was promoted to `verified=true`.

## Exact pricing and plan evidence

| ID | Product | Captured official-page terms | Caveats / disposition |
|---:|---|---|---|
| 19 | Shopify | Basic $39/month monthly or $29/month billed yearly; Grow $105/month monthly or $89/month billed yearly; Advanced $399/month monthly or $359/month billed yearly; Plus from $2,300/month. Page also shows 3 days free then $1/month for 3 months. | Promotion is separate from recurring plan price. POS Pro $89/month/location and card-processing rates are additional/transaction terms, not base subscription. |
| 27 | PandaDoc | Free $0 for up to 5 docs/month; Starter $35/seat/month monthly or $19/seat/month billed annually; Business $65/seat/month monthly or $49/seat/month billed annually; Enterprise quoted. 14-day trial. | Usage-credit and document overage terms are separate. Trial is stated to be free; exact eligibility may depend on plan/account. |
| 31 | Loom | Starter $0; Business $18/user/month; Business + AI $24/user/month; Enterprise contact sales. Business + AI has 14-day free trial; Enterprise trial by sales. | Page says annual billing saves 17%, but exact $18/$24 cadence must be retained as displayed with plan billing context. Atlassian.com billing differs from Loom.com. |
| 48 | Crisp | Free $0; Mini $45/month/workspace; Essentials $95/month/workspace; Plus $295/month/workspace; Enterprise custom. Any plan can be tried free for 14 days. | Included AI credits: $5, $25, $75 respectively; additional agent for Plus $10/month. Distinguish workspace pricing from per-agent add-ons. |
| 57 | n8n | Starter $20/month billed annually; Pro $50/month billed annually; Enterprise $800/month billed annually / contact sales. | Pricing is based on workflow executions and tiers; capture's FAQ includes trial but exact duration should be separately confirmed before encoding. |
| 245 | TalentLMS | Captured paid tiers include $119/month, $229/month and $449/month, with yearly totals $1,428/$2,748/$5,388. Free plan is offered; no credit card required to start. | The scrape layout interleaves monthly and yearly amounts; preserve the visible totals and recheck exact plan names / annual vs monthly selector before profile edits. |
| 336 | WeWeb | Free $0/month; Pro $20/month billed annually; higher plan shown at $50/developer (billing context needs full-plan reconciliation); Agency from $79/developer/month; custom enterprise pricing. | Free hosting has 1,000 sessions/month and AI token limits; paid cloud hosting is billed per app. Do not merge app hosting and editor plan fees. |
| 379 | fal.ai | GPU compute rates are hourly and model inference is output-unit priced (examples include per-second video rates). | Not a fixed SaaS seat subscription. Store model/resource-specific usage prices only, with units and model identity. |
| 393 | GitHub | Free $0; Team $4/user/month; Enterprise $21/user/month. Enterprise includes 30-day free trial. Separate GitHub Copilot, Actions, Codespaces and metered product rates appear on the same page. | Distinguish core GitHub plan from add-ons and usage-based services. |
| 520 | Supermetrics | Pricing shows USD $59/month monthly or $44/month yearly for one package; higher tier $222/month monthly or $177/month yearly. Page offers 14-day free trial, no card. | Page has connector/destination-specific add-ons; package identity and destination scope need review before profile edit. |
| 562 | inFlow Inventory | Lite $99/month; Core $299/month; Pro $499/month; Max $699/month (USD, billed annually). Separate higher-volume plans shown at $169/$399/$629/$859 per month billed annually. Extra team members are separately priced. | Multiple product/scale tables on the page; reconcile which tier group maps to catalog product and included user count before encoding. Currency variants also shown for CAD/GBP/EUR/AUD. |
| 835 | Emburse Professional | 14-day free trial; no credit card needed. | Pricing not public in captured text; do not invent a numeric base price. |
| 852 | TriNet | PEPM (per employee per month) flat administrative fee, but quote depends on company size, industry and risk. | Example $150 PEPM is illustrative only, not a published list price. Benefits costs are separate. |
| 880 | Okendo | Custom pricing. | No public numeric price captured. |
| 929 | RingCentral candidate page | Core $20/user/month annually or $30 monthly; Advanced $25 annually or $35 monthly; Ultra $35 annually or $45 monthly. | **Product identity mismatch:** candidate catalog label was RingCentral Events, but captured URL is RingCentral Business Phone pricing. Do not use these figures for Events; locate the actual Events pricing page. |
| 959 | SysAid | Free Trial $0 for 30 days; paid pricing includes $89/technician/month billed annually and $189/technician/month billed annually; custom packages start at 20 agents. | The page contains several product/service blocks. Confirm exact tier name and plan context before mapping prices to the catalog profile. |
| 961 | PagerDuty | PD Reliability Platform tiers Starter $2,800/year, Essential $12,000/year, Plus $48,000/year, Ultimate custom. Separate incident-management Professional $21/user/month (annual equivalent; $25 monthly list shown). | Product family has multiple separate offerings. Do not conflate platform fees with per-user incident-management plans. |
| 1169 | Apidog | Free plan; 14-day free trial; Basic $9/user/month billed annually. Other paid plan prices are rendered only after selecting a plan in the source capture. | Do not infer hidden prices from partial symbols. |
| 1184 | TeleportHQ | 7-day free trial; page states free for 7 days per project then Pro or a slot at $19.99/month or $179.99/year. Extra editor $9.99/month. | Distinguish project trial and subscription slot from editor add-on. |
| 1240 | Storyblocks | Essentials $252/year or $42/month monthly; Unlimited All Access $360/year or $65/month monthly; Small Business $480/year. No free trial. | The page also offers free account access to watermarked/basic features; not a full paid plan. |

## Non-price / identity / extraction holds

- Proofpoint (ID 631): official page is product/solution overview and training information; no public numeric subscription price in capture. Keep quote-only / not publicly listed, not a guessed price.
- Airbase (ID 808): candidate URL returned Paylocity-branded content. This is a product/domain mismatch; reject as Airbase pricing evidence and find Airbase's canonical page.
- Okendo (ID 880): custom pricing only.
- DeepL Write (ID 581): candidate support URL returned HTTP 404; no pricing conclusion.
- Krea (ID 355), Webflow (ID 44), Better Stack (ID 323), Apidog (ID 1169), and Survicate (ID 1099) require additional page-level review due rendering, mixed product blocks or missing usable extracted price fields. Do not infer missing figures.

## Integrity

- These 20 IDs were all within the already completed Batch 007 capture job; no additional capture credits were used for this review.
- The report does not claim these are newly researched catalog IDs; it is a review of existing captures.
- No profile JSON changed; no claim was promoted to verified.
- Product mismatches and ambiguous multi-product pricing are explicitly held.
- D1.6 remains incomplete. Reconcile with the live review queue before choosing any new non-overlapping capture batch.
