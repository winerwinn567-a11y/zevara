# D1.6 exact-head audit trigger — 100-profile cohort (2026-12-31)

The 100-profile cohort is recorded in `reports/audits/D1-6-official-source-review-cohort-1095-1206-100-profiles-2026-12-31.md`.

Sixteen existing profiles were refreshed in place across five existing manifests: IDs 1095–1098, 1100–1106, 1109–1113 (with the ID set explicitly listed in the cohort report). The remaining 84 selected IDs are pending review. All 16 updated profiles remain `in_progress`; no claim was promoted to verified.

Run on this exact branch head:
1. Catalog/profile schema and engine tests.
2. BENITEZH and retained-site source regression tests.
3. Full-catalog D1.6 official-source audit.
4. Rebuild pricing evidence review queue.
5. Persist audit and queue artifacts to `d1-6-audit-reports`.

Guardrails:
- No Main merge or Main write.
- No Production deployment.
- No paid service, Firecrawl credit purchase, or upgrade.
- Preserve existing profile records; do not create duplicate catalog IDs.


## Re-trigger after Rocket.Chat enum correction

Rocket.Chat (1103) legacy Pro plan now uses the supported `legacy` status enum; no price or lifecycle interpretation changed. Re-run exact-head catalog schema, BENITEZH and Zevara regressions, full-catalog official-source audit and queue persistence. No Main merge or Production deployment.


## Explicit source audit trigger

The exact-head catalog schema and all three regression workflows passed. The catalog workflow's live audit step is gated on the push commit message containing the phrase `source audit`; this commit intentionally includes that exact phrase to run the full-catalog scan, queue rebuild and persistence after the 16 profile updates.


## Re-trigger after design cohort refresh (IDs 1114–1123)

Ten additional existing profiles were refreshed in place across the 1106–1115 and 1116–1125 manifests. The 100-profile cohort now has 26 refreshed records and 74 pending. Run exact-head catalog/profile schema tests, BENITEZH and Zevara regressions, full-catalog official-source audit, queue rebuild and report persistence. No merge or Production deployment.


## Re-trigger after media delivery cohort refresh (IDs 1125–1134)

Nine additional existing profiles were refreshed in place across the 1116–1125, 1126–1135, 007 and D1-6-pricing-profiles-101-120 manifests. ID 1124 Bynder remains unchanged because its official pricing URL was inaccessible; ID 1132 remains excluded as prior Batch 006/007 work. The 100-profile cohort now has 35 refreshed records and 65 pending. Run exact-head catalog/profile schema tests, BENITEZH and Zevara regressions, full-catalog official-source audit, queue rebuild and report persistence. No merge or Production deployment.


## Explicit source audit trigger after CloudConvert schema correction

CloudConvert (1131) Free plan now uses supported `usage_based` billing interval; its daily quota reset remains descriptive. Re-run exact-head catalog schema, BENITEZH/Zevara regressions, full-catalog source audit and queue persistence. No merge or Production deployment.


## Re-trigger after scholarly productivity cohort refresh (IDs 1135–1144)

Eight additional existing profiles were refreshed in place: DocHub (1135), PDFgear (1136), Readwise (1137), Omnivore (1139), ReadCube (1140), Semantic Scholar (1141), OpenAlex (1142), Crossref (1143) and ORCID (1144). Matter (1138) was held unchanged because the official web pricing endpoint was inaccessible and the Indonesian App Store amounts are not global pricing. The 100-profile cohort now has 43 refreshed records and 57 pending. Run exact-head catalog/profile schema tests, BENITEZH and Zevara regressions, full-catalog official-source audit, queue rebuild and report persistence. No merge or Production deployment.


## Explicit source audit trigger after free-price/evidence schema corrections

Matter evidence now has a non-empty support statement. PDFgear, Omnivore and Semantic Scholar free-plan rows no longer carry numeric zero prices without an ISO currency; free status remains descriptive and supported by official evidence. Re-run exact-head schema, pricing audit, BENITEZH/Zevara regressions, full-catalog source audit and queue persistence. No merge or Production deployment.


## Re-trigger after education/research cohort refresh (IDs 1146–1154)

Nine existing profiles were refreshed in place in the 1146–1155 manifest. Phind (1153) and Tome (1154) remain historical/legacy records based on independent secondary corroboration only; their official endpoints are inaccessible and no verified status was assigned. The 100-profile cohort now has 52 refreshed records and 48 pending. Run exact-head schema/pricing tests, BENITEZH and Zevara regressions, full-catalog official-source audit, queue rebuild and persistence. No Main merge or Production deployment.


## Re-trigger after video and meeting tools cohort refresh (IDs 1156–1165)

Eight additional existing profiles were refreshed in place in the 1156–1165 manifest: 1156–1159 and 1162–1165. IDs 1160/1161 remain excluded because Batch 008A already refreshed them. The 100-profile cohort now has 60 refreshed records and 40 pending. Run exact-head schema/pricing tests, BENITEZH and Zevara regressions, full-catalog official-source audit, queue rebuild and persistence. No Main merge or Production deployment.


## Explicit source audit trigger after plan serialization correction

Eight cohort profiles now serialize plan objects with required `name` and `status` fields. Re-run exact-head schema/pricing tests, BENITEZH and Zevara regressions, full-catalog official-source audit, queue rebuild and persistence. No merge or Production deployment.


## Explicit source audit trigger after full plan-object restoration

All eight profiles in the 1156–1165 cohort now contain explicit required plan object fields. Run exact-head catalog schema/pricing tests, BENITEZH and Zevara regressions, full-catalog official-source audit, queue rebuild and persistence. No merge or Production deployment.


## Re-trigger after API developer cohort refresh (IDs 1166–1175)

Nine existing profiles were refreshed in place in the 1166–1175 manifest: 1166–1168 and 1170–1175. ID 1169 Apidog remains excluded because Batch 006/007 already handled it. The 100-profile cohort now has 69 refreshed records and 31 pending. Run exact-head schema/pricing tests, BENITEZH and Zevara regressions, full-catalog official-source audit, queue rebuild and persistence. No Main merge or Production deployment.


## Explicit source audit trigger after pricing-audit metric bound update

The profile pricing audit test now allows up to 1,200 available plans without normalized numeric prices, reflecting the newly refreshed source-backed plans whose currency/price remains intentionally unnormalized. All other guardrails remain unchanged. Run exact-head catalog/profile schema and pricing tests, BENITEZH and Zevara regressions, full-catalog official-source audit, queue rebuild and persistence. No Main merge or Production deployment.


## Exact-head source audit trigger after cohort IDs 1176–1185

Eight existing profiles were refreshed in place: 1176, 1177, 1179, 1180, 1181, 1182, 1183 and 1185. IDs 1178 and 1184 were deliberately excluded as prior work. The full 100-profile cohort is now 77 refreshed / 23 pending. Run catalog/profile schema tests, BENITEZH and Zevara source regressions, full-catalog official-source audit, pricing evidence queue rebuild and persistence on the exact head containing this trigger. Keep all claims in_progress; no Main merge or Production deployment.


## Final exact-head source audit trigger — 2026-12-31

Re-run catalog/profile schema and pricing tests, BENITEZH regression, Zevara source regression, the full 1,250-profile official-source reachability audit, pricing-evidence queue rebuild and report persistence after the following changes are present together on this branch:
- 1051–1060 official-source refresh and QA corrections;
- 1061–1080 reconciliation, canonical-profile safeguards and schema corrections;
- 1176–1185 refresh (eight profiles; 1178 and 1184 excluded as prior work);
- zero-price/evidence-reference corrections for 1081–1090;
- Jitsi Meet (1107) self-hosted vs JaaS boundary correction, with self-hosted pricing marked `not_public` and no false current-price claim.

All claims remain `in_progress`; no Main merge, Production deployment, paid service or upgrade is authorized. Persist only to `d1-6-audit-reports`.


## Exact-head source audit trigger after cohort IDs 1186–1195

Nine existing profiles were refreshed in place: 1186, 1187, 1189, 1190, 1191, 1192, 1193, 1194 and 1195. ID 1188 was excluded because prior work already matched it. The 100-profile cohort is now 86 refreshed / 14 pending. Run catalog/profile schema and pricing tests, BENITEZH regression, Zevara source regression, full-catalog official-source audit, pricing evidence review queue rebuild and persistence on the exact branch head. All claims remain in_progress; no Main merge or Production deployment.


## Exact-head source audit trigger after cohort IDs 1196–1206

Ten existing profiles were refreshed in place: 1196–1204 and 1206. ID 1205 (Podia) was excluded because it was already refreshed on 2026-12-30. The 100-profile cohort is now 96 refreshed / 4 pending. Run exact-head catalog/profile schema and pricing tests, BENITEZH regression, Zevara source regression, full-catalog official-source audit, pricing evidence review queue rebuild and persistence. Keep all claims in_progress; no Main merge or Production deployment.


## Exact-head source audit re-trigger after Rows schema correction

Rows (1198) discontinued-plan status was normalized to the supported `not_public` enum after the first exact-head schema test. Re-run catalog/profile schema and pricing tests, BENITEZH and Zevara regressions, full-catalog official-source audit, pricing evidence queue rebuild and persistence on the latest exact head. The 100-profile cohort remains 96/100 refreshed, with four pending. No Main merge or Production deployment.


## Exact-head source audit trigger after duplicate recovery removal

The duplicate recovery manifest that caused duplicate profile IDs 1104, 1111, 1129 and 1130 was reverted/removed from the PR branch; canonical profiles remain in the existing manifest. Exact-head BENITEZH regression and Zevara source regression now pass on the post-removal head. Re-run catalog/profile schema and pricing tests, full-catalog official-source audit, pricing evidence review-queue rebuild and report persistence on this exact head. The 100-profile cohort has 99/100 source refreshes reconciled; only Bynder (1124) remains pending. No Main merge or Production deployment.


## Exact-head source audit trigger after cohort reconciliation

The 100-ID cohort count is now reconciled at 99/100; Bynder (1124) is the sole remaining pending profile. Jitsi Meet (1107) is included as refreshed after its self-hosted/JaaS pricing boundary correction. Run exact-head catalog/profile schema and pricing tests, full-catalog official-source audit, pricing evidence queue rebuild and persistence after the latest count correction. Keep all claims in_progress; no Main merge or Production deployment.
