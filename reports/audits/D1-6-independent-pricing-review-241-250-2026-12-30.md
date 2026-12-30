# D1.6 official pricing recheck — catalog IDs 241–250

Date: 2026-12-30  
Branch: `work/d1-6-missing-profiles-160-170-20261219`  
Scope: ten existing profiles checked against official vendor sources. This is not final independent reviewer sign-off.

## Existing record reconciliation and duplicate correction

- IDs 241–244 and 247 were already present in `D1-6-pricing-profiles-121-140.json`.
- ID 245 was already present in `pricing-2026-12-official-source-039.json`.
- IDs 246, 248 and 249 were already present in `pricing-2026-12-official-source-040.json`.
- ID 250 Teachable was already present in `D1-6-pricing-profiles-101-120.json`. A temporary duplicate draft in batch 040 was removed; the original record was refreshed in place. Batch 040 scope was corrected to point to the existing Teachable profile.
- ID 250 now appears exactly once in the checked profile manifests. No new profile record was created.
- All ten records remain `in_progress`; no claims promoted to `verified`.

## Current official-source findings

| ID | Vendor | Rechecked facts | Disposition |
|---:|---|---|---|
| 241 | Culture Amp | Engage and Perform, plus Develop and Effectiveness combinations; quote depends on employee count, product mix and service tier; all products billed annually. | Added current pricing and service-plan evidence; no numeric price inferred. |
| 242 | Leapsome | Agentic HRIS Foundation starts at EUR 3/employee/month and requires at least one talent module; Pro starts at EUR 5 (displayed reduced from EUR 10); modules EUR 3–7/employee/month. No setup fee; sandbox after consultation is not a self-serve trial. | Added current evidence; free-plan status left unknown because no permanent free plan is explicitly stated. |
| 243 | ChartHop | Custom proposal based on employee count and selected modules; Basic has a 14-day trial; other modules require a demo. | Added current pricing and trial evidence; trial scope restricted to Basic. |
| 244 | Docebo | Learning packages Elevate and Enterprise use MAU, YAU or RAU pricing. Roleplay is a separate add-on priced by annual simulation volume; Agents use a shared AI Credit Pool or per-seat allocation. Knowledge includes up to 50GB, with extra data scoped separately. | Added current pricing and AI-credit documentation. Removed stale Skills Intelligence package assumption from current notes; no universal trial or public numeric price inferred. |
| 245 | TalentLMS | Free forever: 5 active users and 10 active courses. Core up to 100 active users, Grow 500, Pro 1,000, Enterprise above 1,000. Prices are USD; no setup fees; annual billing saves 20%. Billing counts unique monthly logins. | Added current pricing and plan-limit evidence; preserved selector-specific entry prices ($119/$229/$449 monthly at the captured user bands). |
| 246 | Absorb LMS | Quote depends on learner count and features used. Intake ranges run from 1–50 through 25,000+ learners; these are quote-sizing inputs, not plan limits or prices. | Added current product and quote-form evidence; no numeric rate inferred. |
| 247 | LearnUpon | Employees from 100 users, Customer Education from 300, Associations from 150. All require a quote; plans include implementation consultant, Customer Success and 24/7/365 technical support. | Added current evidence; no public price or trial inferred. |
| 248 | 360Learning | Team is USD 8 per active user/month in US display, up to 100 users, no minimum, monthly and cancel-anytime. Each optional Team add-on is USD 2 per active user/month. Business/Enterprise are custom with registered-user/MAU models. 30-day trial; card requirement unstated. | Added current pricing and trial evidence; kept regional currency handling separate and added the add-on as a separate plan. |
| 249 | Canvas LMS | Current institutional tiers are Core, Plus and Next; all require personalized quotes. IgniteAI is included in each tier. | Added current evidence; no numeric price inferred. |
| 250 | Teachable | Starter USD 39/month or USD 29/month equivalent annually; Builder USD 89/month or USD 69 annually; Growth USD 189/month or USD 139 annually. Starter: 5 products and 7.5% platform transaction fee; Builder: 10 products and 0%; Growth: 50 products and 0%. 7-day trial and separate 30-day money-back guarantee; Custom quote. | Refreshed the original profile in `D1-6-pricing-profiles-101-120.json`; added monthly/annual price options, limits and overview. Removed temporary duplicate from batch 040. 0% platform fee applies when using Teachable Payments; standard processing fees still apply. |

## Official source URLs

- Culture Amp: https://www.cultureamp.com/platform/plans-and-pricing
- Culture Amp service plans: https://www.cultureamp.com/products-and-service-plans
- Leapsome: https://www.leapsome.com/pricing
- ChartHop pricing: https://www.charthop.com/pricing
- ChartHop Basic trial: https://www.charthop.com/start-free-trial
- Docebo: https://www.docebo.com/pricing/
- Docebo AI credit model: https://help.docebo.com/hc/en-us/articles/38949004726290-Transitioning-to-the-new-AI-credit-system
- TalentLMS pricing: https://www.talentlms.com/prices
- TalentLMS limits: https://help.talentlms.com/hc/en-us/articles/9652402239516-How-TalentLMS-subscription-plans-work
- Absorb LMS pricing: https://www.absorbai.com/get-pricing
- LearnUpon: https://www.learnupon.com/pricing/
- 360Learning: https://360learning.com/pricing/
- 360Learning Team Plan: https://website.360learning.com/solution/team-plan/
- Canvas: https://www.instructure.com/products/canvas-tiers
- Teachable: https://www.teachable.com/pricing

## Files changed

- `D1-6-pricing-profiles-121-140.json` — refreshed IDs 241–244 and 247.
- `pricing-2026-12-official-source-039.json` — refreshed ID 245.
- `pricing-2026-12-official-source-040.json` — refreshed IDs 246, 248, 249; removed temporary duplicate ID 250 and corrected scope.
- `D1-6-pricing-profiles-101-120.json` — refreshed original Teachable ID 250 in place.
- This audit report.

## QA and acceptance

Scoped structural validation found each ID 241–250 exactly once, with no broken evidence references and all review states still `in_progress`.

Exact-head CI at `e23b16281370b90a2cc5356891a9d14b82043b12`:
- Catalog foundation: 560/560 passed.
- BENITEZH push regression: 560/560 passed.
- BENITEZH PR regression: 560/560 passed.
- Zevara source PR regression: 623/623 passed.

No Vercel deployment was returned for this exact data-only commit; do not claim a fresh Preview for this head. The last known READY Preview belongs to an earlier branch commit. Live official-source audit, evidence queue rebuild and persistence steps remain skipped; the full-catalog queue snapshot is stale.

PR #208 remains Draft/open/unmerged. PR #209 remains a separate Draft. Main and Production were not changed. No profile is complete or verified from this batch alone.
