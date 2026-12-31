# D1.6 exact-head source audit trigger — 2026-12-31

This report-only marker intentionally triggers the existing catalog foundation workflow's full-catalog official-source audit and pricing evidence review-queue rebuild after the 1051–1060 refresh and its QA corrections.

Latest data corrections before this trigger:
- SiYuan, Joplin, Standard Notes, Morgen, Routine, TickTick, Warp, Zed and Lapce were refreshed in place.
- Height (1057) was not modified because it was already marked discontinued.
- All plan price options now have field-level evidence references; trial status fields are source-backed.
- Lapce (1060) is marked `not_public` and its repository URL is not misrepresented as a pricing page.
- All reviewed claims remain `in_progress`; no verified promotion or Main/Production write.

Run the normal full-catalog audit and queue build on this exact branch head. Persist generated audit and queue artifacts only to `d1-6-audit-reports` as configured by the workflow. This marker does not authorize merging or Production deployment.


## Re-trigger after schema correction

The previous validation exposed a required structured trialDetails object for no-trial and unknown-trial states. That contract is now satisfied for the five affected profiles. Re-run catalog schema/regression tests and the full D1.6 official-source audit on this latest exact head.


## Re-trigger after 1061–1065 official-source refresh — 2026-12-31

Five existing profiles (GitKraken 1061, Fork 1062, Tower 1063, Lunacy 1064, Spline 1065) were refreshed in place in the existing 1056–1065 manifest. New official evidence IDs end in `1061..1065-2026-12-31`. No new profile IDs were created; all remain `in_progress`. Run exact-head catalog schema tests, BENITEZH regression, full-catalog official-source audit, review-queue rebuild and persist generated audit artifacts to `d1-6-audit-reports` only. This trigger does not authorize merge or Production deployment.


## Re-trigger after Fork schema correction

Fork (1062) remains `freePlan=no`, with the official source evidence ID attached to the negative determination because the profile schema requires an evidence reference for every free-plan status. Re-run exact-head catalog schema tests, BENITEZH regression, full-catalog official-source audit and pricing review-queue persistence. No merge or Production deployment.


## Re-trigger after unknown-trial evidence schema correction

Lunacy (1064) and Spline (1065) remain `freeTrial=unknown`; their official pricing evidence IDs now back those unknown determinations. Re-run exact-head catalog tests, BENITEZH regression, full-catalog official-source audit and review queue persistence. No merge or Production deployment.


## Re-trigger after duplicate-profile reconciliation

The 1066–1075 manifest contained duplicate records for IDs 1069 (Invoice Ninja) and 1071 (Saleor), which already have canonical records in `D1-6-pricing-profiles-101-120.json`. The duplicate copies have been removed from the 1066–1075 manifest; the canonical records are retained. Re-run exact-head schema, BENITEZH regression, full-catalog source audit and pricing review-queue rebuild. No merge or Production deployment.


## Re-trigger after trial-status evidence and DoliCloud source-type corrections

Latest validator run identified: (1) Invoice Ninja 1069 in its canonical `D1-6-pricing-profiles-101-120.json` record and Rive 1066/LottieFiles 1067 in the 1066–1075 manifest had empty `freeTrialEvidenceRefs` arrays despite explicit no-trial determinations; added the matching official source evidence IDs. (2) Dolibarr 1070 used unsupported sourceType `third_party_hosted_offer` for DoliCloud's own hosted-pricing page; normalized the enum to `official_pricing_page` while retaining notes that DoliCloud is a separate hosted service and not a Dolibarr software licence. Re-run exact-head schema, evidence audit, BENITEZH and Zevara regressions, full source audit and queue persistence. No merge or Production deployment.


## Re-trigger after Saleor no-trial evidence correction

Saleor (1071) already has `freeTrial=no`; its canonical record now has the existing official pricing evidence ID in `freeTrialEvidenceRefs` (schema requires source backing for negative trial determinations). Re-run exact-head schema, evidence audit, BENITEZH/Zevara regressions, full-catalog official-source scan and pricing review queue. Do not duplicate the Saleor profile; it remains canonical in `D1-6-pricing-profiles-101-120.json`. No merge or Production deployment.


## Re-trigger after 1081–1090 refresh — 2026-12-31

Run the full-catalog official-source audit and rebuild the per-tool pricing evidence review queue on the latest exact branch head after refreshing the following existing records in place: 1081 Dashlane, 1082 Proton Pass, 1083 Lacework/FortiCNAPP, 1084 Heap, 1085 Maze, 1086 Contentsquare, 1087 Meltano, 1088 Temporal, 1089 NocoBase and 1090 Directus.

- Report: `reports/audits/D1-6-official-source-findings-1081-1090-2026-12-31.md`.
- No new profile records were created. 1082 remains in its older batch file; it was not duplicated into the 1076–1085 file.
- Directus (1090) is deliberately `requires_confirmation` due conflicting official Team price displays.
- All refreshed profiles remain `in_progress`; no automatic verification or merge/deployment is authorized.


## Final exact-head re-trigger after 1081–1090 and schema QA — 2026-12-31

Run the full-catalog official-source audit and rebuild/persist the pricing evidence review queue on the latest branch head. The latest data refreshes are documented in `reports/audits/D1-6-official-source-findings-1051-1060-2026-12-31.md` and `reports/audits/D1-6-official-source-findings-1081-1090-2026-12-31.md`. The second batch updates 1081–1090 in place across the existing manifests; no duplicate records were created. Schema correction aligns trial detail types with the profile contract. Keep every profile `in_progress`, do not promote claims to verified, and do not merge/deploy to Production.


## QA re-trigger after Jitsi source-boundary correction — 2026-12-31

The evidence audit found one pre-existing current-pricing mismatch at catalog ID 1107 (Jitsi Meet): the only pricing URL was for the separate managed JaaS service, not self-hosted Jitsi Meet. The self-hosted profile is now `not_public`, with no pricingPageUrl and no numeric starting price; its free/open-source software evidence remains separate. Re-run schema, profile-pricing and profile-evidence audits, then regenerate the full-catalog source audit and review queue on this exact branch head.


## Exact-head source audit execution request — 2026-12-31

Run `audit-official-source-pages.js`, rebuild `d1-6-pricing-evidence-review-queue.json`, and persist both outputs to `d1-6-audit-reports` for the latest exact branch head. Catalog tests, BENITEZH regression, and Zevara source regression passed on the immediately preceding head; this commit intentionally requests the source audit steps after the Jitsi evidence-boundary correction.
