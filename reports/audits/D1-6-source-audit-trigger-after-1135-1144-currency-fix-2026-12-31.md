# D1.6 exact-head source audit trigger — 2026-12-31

Run catalog and engine tests, BENITEZH/Zevara regressions, full 1,250-profile live official-source audit, review-queue rebuild and persistence after the 1135–1144 cohort refresh and schema correction.

The previous exact-head run found three free-plan records with numeric zero and no ISO currency (PDFgear 1136, Omnivore 1139, Semantic Scholar 1141). Their free-plan rows now retain text evidence with `price=null`; no paid prices or currencies were invented. Catalog schema/engine tests and BENITEZH regression both pass on the immediately preceding data head.

Cohort report: `reports/audits/D1-6-official-source-review-cohort-1095-1206-100-profiles-2026-12-31.md` (43/100 completed, 57 pending). All claims remain `in_progress`; no verified promotions. Persist generated reports to `d1-6-audit-reports`. Do not merge PR #208 or deploy to Production.
