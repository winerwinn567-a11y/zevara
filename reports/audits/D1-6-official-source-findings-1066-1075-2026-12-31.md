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
