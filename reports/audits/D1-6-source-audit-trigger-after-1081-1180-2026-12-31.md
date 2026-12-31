# D1.6 full-catalog audit trigger — after 100-profile refresh (2026-12-31)

Re-run catalog/engine tests, the full 1,250-profile official-source reachability audit, the pricing-signal review-queue rebuild, and persistence of both generated JSON artifacts to the dedicated `d1-6-audit-reports` branch.

This trigger follows the in-place 1081–1180 reconciliation documented in `reports/audits/D1-6-100-profile-reconciliation-1081-1180-2026-12-31.md`. No profile IDs were added or duplicated. Fourteen older profiles were rechecked; five profiles already refreshed on 2026-12-30 were deliberately not repeated.

No claim is authorized to become verified automatically. Keep all profiles in progress pending independent claim-level review. Do not merge to Main or deploy Production.


## Re-trigger after Jitsi evidence-scope correction

The first exact-head catalog/regression run found one false current-pricing status on Jitsi Meet ID 1107 because the referenced URL was for the separate JaaS managed service. Jitsi Meet now correctly has `pricing.status=not_public` and `pricingPageUrl=null`; the free self-hosted software and separate JaaS evidence remain. Re-run all catalog/engine and regression tests, then rerun and persist the full 1,250-profile audit and queue on the latest exact branch head.


Latest exact-head source audit trigger: Jitsi pricing-scope correction is now reflected in the manifest; run the full source audit and queue build after the passing catalog tests.


## Workflow trigger phrase correction

The catalog workflow runs the live source audit only when the push commit message contains the exact phrase `source audit`. This commit deliberately includes that phrase so the full-catalog audit and review-queue persistence run against the corrected latest branch head.
