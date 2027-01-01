# D1.6 progress reconciliation — 2027-01-01

Branch: work/d1-6-missing-profiles-160-170-20261219
PR: #208 (Open, Draft; not merged)
Production/Main: unchanged

## Verified execution evidence

- Latest branch commit: 25c941288de1bb771e92f1464fba8a438d0b2b0e.
- Catalog Foundation tests: PASS.
- BENITEZH regression tests: PASS.
- The full official-source capture run on the earlier exact-head trigger completed successfully for 1,250 profiles and persisted the refreshed pricing evidence review queue. This later commit did not rerun that crawl, to avoid repeating the same 1,250-page capture.
- Latest pricing-gap report generated in CI: 1,250 profiles covered; 0 not started; 1,055 in_progress_needs_independent_review; 194 requires_confirmation; 1 discontinued.
- Latest field completeness: pricing model 1,231/1,250; free-plan status 833/1,250; trial status 689/1,250; starting price 594/1,250; currency 652/1,250; billing interval 1,068/1,250; pricing page 1,195/1,250; checkedAt 1,249/1,250; plan rows 1,216/1,250; free-plan evidence 847/1,250; trial evidence 770/1,250; trial details 562/1,250; limits 311/1,250; regional pricing 7/1,250; official pricing evidence 1,176/1,250.

## Work recorded in this branch

- 20 conflict-review reports cover the full 199-item conflict bucket in the refreshed queue; several items were explicitly reconciled to earlier work rather than researched again. Reports document confirmed prices, corrected units/tiers, and unresolved items separately.
- Pricing-signal review reports cover 48 profile signal sets, using existing captured official-source context where available and current official pages where a fresh check was needed.
- 17 structured profile records were updated with Jan 1 official evidence and/or field-level pricing corrections:
  - email-marketing-001: IDs 1, 2, 3
  - email-marketing-002: ID 222
  - email-marketing-003: IDs 224, 226
  - crm-productivity-project-management-001: IDs 8, 9, 10, 11, 12
  - design-accounting-communication-commerce-001: IDs 14, 18
  - ai-analytics-hr-documents-support-001: IDs 21, 22, 23, 24
- Profiles remain in_progress unless the pricing claim set is fully current; items with incomplete plan matrices, identity changes, regional ambiguity, or unconfirmed prices remain requires_confirmation.
- All new evidence references resolve within their own profile. Current-price evidence URLs match the profile pricing page URL/date where status is current.

## Remaining work — D1.6 is NOT complete

- 1,055 profiles still require independent review.
- 194 profiles still require confirmation.
- The latest evidence review queue still contains a large candidate-signal workload (678 profile signal sets before this pass), 154 unreachable-source cases, 114 pages with no readable pricing signals, and 71 homepage-only pricing sources. Some of these overlap the conflict and signal reports above; do not count reports as catalog-state completion.
- The 34-profile independent-review queue has 20 profiles documented in two new review reports and 14 reconciled to existing work; the machine-generated queue is not automatically cleared by these markdown notes.
- No human reviewer identity was invented, no profile was promoted to verified, and no affiliate approval was inferred.
- Do not merge PR #208 or deploy to Production without explicit approval.
