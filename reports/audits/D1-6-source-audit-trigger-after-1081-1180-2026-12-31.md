# D1.6 full-catalog audit trigger — after 100-profile refresh (2026-12-31)

Re-run catalog/engine tests, the full 1,250-profile official-source reachability audit, the pricing-signal review-queue rebuild, and persistence of both generated JSON artifacts to the dedicated `d1-6-audit-reports` branch.

This trigger follows the in-place 1081–1180 reconciliation documented in `reports/audits/D1-6-100-profile-reconciliation-1081-1180-2026-12-31.md`. No profile IDs were added or duplicated. Fourteen older profiles were rechecked; five profiles already refreshed on 2026-12-30 were deliberately not repeated.

No claim is authorized to become verified automatically. Keep all profiles in progress pending independent claim-level review. Do not merge to Main or deploy Production.


## Re-trigger after Jitsi evidence-scope correction

The first exact-head catalog/regression run found one false current-pricing status on Jitsi Meet ID 1107 because the referenced URL was for the separate JaaS managed service. Jitsi Meet now correctly has `pricing.status=not_public` and `pricingPageUrl=null`; the free self-hosted software and separate JaaS evidence remain. Re-run all catalog/engine and regression tests, then rerun and persist the full 1,250-profile audit and queue on the latest exact branch head.


Latest exact-head source audit trigger: Jitsi pricing-scope correction is now reflected in the manifest; run the full source audit and queue build after the passing catalog tests.


## Workflow trigger phrase correction

The catalog workflow runs the live source audit only when the push commit message contains the exact phrase `source audit`. This commit deliberately includes that phrase so the full-catalog audit and review-queue persistence run against the corrected latest branch head.


## Latest exact-head source audit trigger after cohort closure

The 100-profile cohort 1095–1206 now has 100/100 current pricing checkedAt dates. Ten remaining profiles were refreshed in place and the Rows discontinued plan status was corrected to the allowed `legacy` status. Re-run catalog schema and regression tests, full 1,250-profile official-source audit, pricing evidence queue rebuild and persistence. Do not merge or deploy Production.


## Latest full source audit trigger after 100/100 cohort closure

Bynder (1124) has now been checked against the current official pricing page and correctly remains not_public/custom quote. The 100-profile cohort is reconciled 100/100, and the duplicate recovery manifest for 1104/1111/1129/1130 was removed; original records are intact. Exact-head schema and regression tests passed after duplicate removal. Run the full 1,250-profile source audit, rebuild the pricing evidence review queue and persist both JSON artifacts to `d1-6-audit-reports` on this latest head.
