# D1.6 official-source reconciliation — IDs 1061–1065 (2026-12-31)

**Scope:** Five existing catalog profiles refreshed in place in `pricing-2026-12-official-source-1056-1065-001.json`. No new catalog IDs or duplicate profile records created.

| ID | Product | Official source findings and disposition |
|---:|---|---|
| 1061 | GitKraken | [Official pricing](https://www.gitkraken.com/pricing?product=boards) lists Community (free), Pro (up to 2 seats), Advanced (up to 10), Business (up to 100) and Enterprise (20+ seats/custom). Captured page does not render stable numeric prices, so none are inferred. [Official trial docs](https://help.gitkraken.com/gk-dev/gk-dev-trials/) distinguish 14-day individual Pro from 30-day multi-user Business trials. Do not mix in the separately priced GitKraken Insights product. |
| 1062 | Fork | [Official buy page](https://www.fork.dev/buy) lists $59.99 one-time for personal/commercial use, one user and up to three machines. Dollar symbol is not ISO-qualified; amount stays text-only. [License terms](https://www.fork.dev/license) confirm free evaluation before purchase but no fixed duration. Evaluation is not a permanent free plan. |
| 1063 | Tower | [Official pricing](https://www.git-tower.com/pricing) lists Basic $69/user/year, Pro $129/user/year and Enterprise $149/user/year. Currency code is not explicit, so amounts stay text-only. Download starts a 30-day Pro trial with no card; afterward a permanent $0 read-only mode remains. Money-back guarantee is separate from trial. |
| 1064 | Lunacy | [Official pricing](https://icons8.com/lunacy-pricing) lists Free, Pro at $11.99/user/month billed yearly and Enterprise custom. Currency code is not explicit. [Official docs](https://lunacy.docs.icons8.com/about/) confirm the editor is free for personal and commercial use; subscriptions add graphics, cloud-document and team/privacy capabilities. Separate graphics bundle add-ons are not merged into the core plan. |
| 1065 | Spline | [Official pricing](https://spline.design/pricing) lists Free, Hobby $12/seat/month annually, Pro $25 and Max $60, plus Enterprise custom. Currency code is not explicit. Monthly credits: 2,000/3,000/10,000 per seat for Hobby/Pro/Max; MCP calls/day: 20/100/200/400 for Free/Hobby/Pro/Max. Additional credits and usage boundaries are recorded separately. No timed trial stated. |

## Data and QA safeguards

- Existing profile records 1061–1065 were updated in place. All five remain `in_progress`; no claim was promoted to verified.
- Price symbols without explicit ISO currency codes remain in descriptive text; numeric `price` and `currency` remain null.
- Trial vs free-plan distinctions were corrected: Fork's evaluation is not a permanent free plan; Tower's read-only tier is permanent after the Pro trial; Lunacy and Spline free plans are not treated as timed trials.
- GitKraken Insights was excluded from GitKraken DevEx core pricing to avoid mixing distinct product surfaces.
- New evidence IDs: `official-pricing-refresh-1061-2026-12-31` through `official-pricing-refresh-1065-2026-12-31`.
- Exact-head catalog schema/regression, BENITEZH regression and full-catalog audit/queue rebuild must pass before this batch is accepted. No Main merge or Production deployment.

## Next

Reconcile IDs 1066–1075 against all manifests and `features/catalog.json`. The 1066–1075 manifest already contains some records but omits IDs 1069 and 1071; locate their existing records before creating or updating anything.


## Schema QA correction — 2026-12-31

- First schema test found Fork (1062) had an empty `freePlanEvidenceRefs` array after correcting its status to no permanent free plan. The profile contract requires source evidence for both positive and negative free-plan states.
- Restored the official pricing evidence ID as evidence for the explicit no-free-plan determination. The profile still states `freePlan=no`; free evaluation is not misclassified as a free plan.
- Correction commit: `ef3420bedaaa5a4d8867056af2ac076409236bc9`. Exact-head schema and regression tests must pass before acceptance.


## Schema QA correction — 2026-12-31

- The first full catalog schema run identified empty `freeTrialEvidenceRefs` on Lunacy (1064) and Spline (1065). Both trial statuses remain `unknown`; no trial is inferred. Added each official pricing evidence ID to substantiate the unknown-status determination as required by the additive profile contract.
- Correction commit: `0d50969d0086e798e455ee3d576298d2ecee6c8d`. Exact-head schema and regression tests must pass.


## Duplicate-profile reconciliation — 2026-12-31

- Exact-head QA exposed duplicate catalog-profile IDs 1069 (Invoice Ninja) and 1071 (Saleor) in `pricing-2026-12-official-source-1066-1075-001.json`.
- Both IDs already have existing, separately enriched canonical records in `D1-6-pricing-profiles-101-120.json`. Those canonical records were retained; no second profile was created and no prior work was discarded.
- Removed only the two duplicate records from the 1066–1075 manifest. That manifest now holds eight unique profiles (1066–1068 and 1070, 1072–1075). The catalog remains 1,250 unique IDs.
- Correction commit: `2d66ee7738c14fcaa164007db221d5c5fb9b276c`. Exact-head schema/regression CI must pass.
