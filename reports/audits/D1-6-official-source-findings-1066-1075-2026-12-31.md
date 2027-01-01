# D1.6 official-source reconciliation — IDs 1066–1075 (2026-12-31)

**Scope:** Reconciled the existing ten-ID manifest against `features/catalog.json`. Eight existing records were retained; two missing profile records were added in place. No records were duplicated.

| ID | Product | Disposition |
|---:|---|---|
| 1066 | Rive | Existing profile retained; prior official pricing capture dated 2026-12-18. Needs refresh/independent review. |
| 1067 | LottieFiles | Existing profile retained; prior official pricing capture dated 2026-12-18. Needs refresh/independent review. |
| 1068 | Akaunting | Existing profile retained; prior official pricing capture dated 2026-12-18. Needs refresh/independent review. |
| 1069 | Invoice Ninja | **New missing record added.** Official hosted pricing confirms Free (5 clients, unlimited invoices), Pro displayed $14/month or $140/year, Enterprise from $18/month with published seat bands; annual billing gives two months free. Self-hosted source-available edition includes Pro/Enterprise features; white-label add-on displayed $40/year. Dollar symbols not ISO-qualified, so numeric price/currency remain null. |
| 1070 | Dolibarr | Existing profile retained; prior official pricing capture dated 2026-12-18. Third-party DoliCloud charges remain distinguished from free GPL software. |
| 1071 | Saleor | **New missing record added.** Official pricing lists forever-free development sandboxes, Select displayed $1,599/month or $15,990 annually, Volume $3,999/month or $39,990 annually, and Enterprise custom. Open-source core and managed Cloud are distinguished. Dollar symbols not ISO-qualified, so numeric price/currency remain null. |
| 1072 | Medusa | Existing profile retained; prior official pricing capture dated 2026-12-18. Needs refresh/independent review. |
| 1073 | Vendure | Existing profile retained; prior official pricing capture dated 2026-12-18. Needs refresh/independent review. |
| 1074 | Documenso | Existing profile retained; prior official pricing capture dated 2026-12-18. Needs refresh/independent review. |
| 1075 | DocuSeal | Existing profile retained; prior official pricing capture dated 2026-12-18. Needs refresh/independent review. |

## Sources for new records

- Invoice Ninja hosted pricing: https://invoiceninja.com/apps/web/
- Invoice Ninja 2026 pricing announcement: https://invoiceninja.com/pricing-update-january-1-2026/
- Invoice Ninja source repository (hosted vs self-hosted and white-label): https://github.com/invoiceninja/invoiceninja
- Saleor pricing: https://saleor.io/pricing
- Saleor open-source product and licensing: https://saleor.io/open-source
- Saleor Cloud plans and usage details: https://docs.saleor.io/cloud/plans-and-usage

## QA and safeguards

- Manifest updated: `reports/enrichment-batches/pricing-2026-12-official-source-1066-1075-001.json`.
- IDs 1069 and 1071 now have complete profile objects, plan-level evidence references, structured trial-status objects and review state `in_progress`.
- ID 1061–1065 were already present in the adjacent 1056–1065 manifest and checked 2026-12-31; they were not duplicated or re-reviewed.
- No prices were normalized to USD without explicit ISO currency evidence.
- No profile was promoted to verified. Full-catalog audit and CI must be rerun on the new exact head; no Main merge or Production deployment.


## Duplicate-prevention reconciliation correction — 2026-12-31

The initial working pass temporarily staged IDs 1069 and 1071 in the 1066–1075 batch before a full cross-manifest check. The repository-wide check found both canonical profiles already existed in `reports/enrichment-batches/D1-6-pricing-profiles-101-120.json`. They were therefore removed from the 1066–1075 manifest; no duplicate profile records remain.

- **1069 Invoice Ninja:** canonical profile already present in D1-6-pricing-profiles-101-120 and refreshed by a parallel existing source pass on 2026-12-31 (USD confirmation, annual/monthly options, free plan and refund-vs-trial distinction). We did not overwrite that canonical profile.
- **1071 Saleor:** canonical profile already present in D1-6-pricing-profiles-101-120; refreshed in place on 2026-12-31 with current official Saleor pricing and open-source product evidence. Free development sandbox is distinguished from a timed trial. Price amounts remain text-only and currency null because the captured official pricing page uses dollar symbols without explicit ISO currency.
- The 1066–1075 manifest now contains only IDs 1066, 1067, 1068, 1070, 1072, 1073, 1074 and 1075. Existing canonical IDs 1069 and 1071 remain in the 101–120 manifest only.

This correction supersedes the earlier wording in this report that called 1069/1071 new profile additions. The exact-head schema, catalog audit, queue rebuild and CI must be rerun after the canonical Saleor refresh. No claim is promoted to verified.


## Schema-validation correction — 2026-12-31

- Exact-head Catalog schema validation found that the Saleor profile's explicit no-timed-trial state had an empty `freeTrialEvidenceRefs` array. The profile contract requires at least one evidence reference even when the correct value is `no`.
- Added the official pricing-page evidence ID to `freeTrialEvidenceRefs`; the status remains `free` sandbox / `no` timed trial. No trial claim was added.
- This was the only reported schema failure in the BENITEZH run (559/560 passed); rerun exact-head catalog, BENITEZH and Zevara regression tests after this correction.
