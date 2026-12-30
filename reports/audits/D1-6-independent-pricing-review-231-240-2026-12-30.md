# D1.6 official pricing recheck — catalog IDs 231–240

Date: 2026-12-30  
Branch: `work/d1-6-missing-profiles-160-170-20261219`  
Scope: ten existing profile records, using official vendor pricing/product pages only. This is not final independent reviewer sign-off.

## Existing record reconciliation

- IDs 231–235 were already present in `pricing-2026-12-official-source-037.json`.
- IDs 236–240 were already present in `D1-6-pricing-profiles-121-140.json`.
- `pricing-2026-12-official-source-038.json` has an empty records array; it is not a second copy of IDs 236–240. Do not treat it as an additional batch.
- ID 232 Paylocity already had same-day official evidence (2026-12-30), reused without adding another evidence row.
- No new profile records were created; all ten remain `in_progress`.

## Current official-source findings

| ID | Vendor | Rechecked facts | Disposition |
|---:|---|---|---|
| 231 | ADP | Workforce Now Select, Plus and Premium remain current. Select includes payroll/core HR; Plus adds benefits and HR workflows; Premium adds integrated time tracking/attendance. All packages require Get Pricing; no public numeric price. | Added 2026-12-30 official evidence to the existing profile; kept quote-only and separate from RUN Powered by ADP. |
| 232 | Paylocity | HR, Finance and IT modules can be selected individually or combined; official page directs buyers to request pricing/demo; no public numeric rate or standard per-seat price. | Same-day 2026-12-30 evidence reused; no duplicate evidence row. |
| 233 | UKG | UKG Ready Start (under 200 employees), Core, Plus (Core + 3 selected capabilities) and Advanced (Core + 6) remain current. All require a personalized quote. | Added current evidence and expanded plan descriptions for Bryte AI, ACA manager, leave, expense tracking, and selectable capabilities. No numeric rate inferred. |
| 234 | Dayforce | Modular people platform; payroll is sold by module and can be licensed as an enterprise license or by user; pricing/licensing requires contacting Dayforce. | Added current official evidence; preserved distinct enterprise-license and per-user billing units; no numeric price. |
| 235 | Personio | Core, Core Pro and Core Enterprise. Price depends on active employee count and selected Apps; quote after demo. Annual subscription has a 12-month minimum; one-time setup fee depends on company size. | Added current evidence; no numeric price or trial terms inferred. |
| 236 | Lever | Core Platform includes ATS+CRM, reporting/analytics, AI screening, unlimited AI interview transcripts/summaries and fraud-prevention signals. Candidate Insights and AI Screening by VONQ are add-ons. All require custom quote. | Added current evidence and explicit quote-only add-on records; no numeric rates inferred. |
| 237 | Workable | For 1–20 employees, combined Recruiting + HR: Standard $299/month ($3,588/year), Premier $599/month ($7,188/year), Enterprise $719/month ($8,628/year). Standard add-ons Texting+ $89/month, Video interviews+ $109/month and Assessments+ $59/month; Premier/Enterprise include them. Each ATS plan includes 3,000 AI credits. 15-day trial, no card; Workable Agent excluded. | Added current pricing and trial evidence; updated trialDetails and retained the 1–20 employee scope. |
| 238 | Ashby | Foundations $400/month for up to 100 employees; 10% annual commitment discount. Plus for 101–1,000 employees is quote-based; Enterprise for 1,000+ is quote-based; Analytics for existing ATS is usage-based. | Added current evidence; kept $400 scoped only to Foundations/up to 100 employees. |
| 239 | 15Five | Engage $4/user/month, Perform $11/user/month, Total Platform $16/user/month, all billed annually. Add-ons: Content $49/manager/month annual, Coaching $399/credit, Kona Notetaker $2/employee/month annual, Kona Coach $19/manager/month annual, Compensation Base $9/user/month annual, Compensation+ $11/user/month annual. | Added current evidence and expanded the existing add-on ladder; kept units and annual commitments distinct. |
| 240 | Lattice | Foundations $13/seat/month; Performance $10, Goals & OKRs $8, Engagement $4; Compensation +$6 and Grow +$4 per seat/month. All contracts billed annually in USD; minimum annual agreement $4,000. Enterprise custom. | Added current evidence; retained mixed modular per-seat model and annual minimum. |

## Official source URLs

- ADP Workforce Now: https://www.adp.com/what-we-offer/products/adp-workforce-now/compare-options
- Paylocity: https://www.paylocity.com/pricing/
- UKG Ready: https://www.ukg.com/products/ukg-ready/plans
- Dayforce Payroll: https://www.dayforce.com/how-we-help/dayforce/payroll-solutions
- Personio: https://www.personio.com/pricing/
- Lever: https://www.lever.co/pricing
- Workable: https://www.workable.com/pricing
- Ashby: https://www.ashbyhq.com/pricing
- 15Five: https://www.15five.com/pricing
- Lattice: https://lattice.com/pricing

## Files changed

- `pricing-2026-12-official-source-037.json` — IDs 231, 233, 234, 235 refreshed; ID 232 same-day evidence reused.
- `D1-6-pricing-profiles-121-140.json` — IDs 236–240 refreshed; Lever add-ons, Workable trial, and 15Five add-ons clarified.
- `pricing-2026-12-official-source-038.json` remains empty; the profile records for 236–240 remain in the existing profiles 121–140 file.
- This audit report.

## Acceptance and remaining work

This batch is an official-source refresh, not independent reviewer sign-off or hands-on product testing. All ten profiles remain `in_progress`; reviewer fields remain unset; no claim was promoted to verified. Quote-only pricing, employee/seat selectors, billing cadence, setup fees and trial scope remain explicit.

Next: validate changed records and exact-head CI, then reconcile the next non-overlapping cohort. Do not merge PR #208 or deploy Production based on this batch alone.
