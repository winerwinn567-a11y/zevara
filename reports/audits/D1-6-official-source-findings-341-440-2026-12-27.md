# D1.6 official-source reconciliation — selected profiles in IDs 341–440

**Audit date:** 2026-12-27 local / 2026-12-26 UTC evidence date  
**Scope:** Six high-signal profiles (100 candidate signals represented) checked against current vendor-owned pricing pages.

| ID | Product | Current official facts reconciled | Source |
|---:|---|---|---|
| 341 | Softr | Free forever, 5 AI credits/month, 3 builders, 5 app users, 5K records, 500 workflow actions/month. Basic USD 25 monthly or USD 19/month annual equivalent; Pro USD 119/$99; Business USD 395/$329; Enterprise custom. AI credits 5/10/50/100 monthly by tier. Free trial at signup, no card; duration unspecified. | https://www.softr.io/pricing |
| 343 | Retool | Free USD 0, 5 users, 250 pooled AI credits/month, 5 GB stored data. Team USD 10/builder + USD 5/internal user/month annual; Business USD 50/builder + USD 15/internal user/month annual; 1K/3K monthly pooled AI credits. Enterprise custom, 10K credits. Removed unsupported claim of 500 workflow runs/month. | https://retool.com/pricing |
| 349 | Baserow | Free 3K rows, 2 GB storage, 2K credits/month; Premium USD 10/user/month annual or USD 12 monthly; Advanced USD 18 annual equivalent or USD 22 monthly (not USD 20); Enterprise custom. Advanced free-trial duration/card requirement unspecified. | https://baserow.io/pricing |
| 401 | TestRail | Essentials USD 22, Professional USD 38 in main table, Enterprise USD 78 per user/month annual; 30-day full-featured trial, no card. FAQ on same official page says Professional USD 39, so overall pricing status changed to `requires_confirmation` until vendor resolves the $38/$39 conflict. | https://www.testrail.com/pricing/ |
| 421 | Slite | Basic USD 10/member/month yearly; Pro USD 20/member/month yearly; Pro adds 50 Agent credits/seat/month pooled at workspace level. 14-day trial includes Basic/Pro features and 500 shared credits, no card. Extra credits USD 10 per 100, valid one year. | https://slite.com/pricing |
| 427 | Archbee | Starter USD 0, Growing starts USD 49/month, Scaling starts USD 199/month, Enterprise custom. 14-day free trial, no card; final pricing depends on seats, domains and add-ons. | https://www.archbee.com/pricing |

## Scope accounting

- Profiles updated: 6/100 in IDs 341–440.
- Candidate claim signals represented: 100.
- Review states remain `in_progress`; no independent reviewer was recorded.
- TestRail is explicitly held at `requires_confirmation` because its official page conflicts on the Professional price.
- The other 94 IDs in 341–440 and the remaining claims across the 500-ID source registry still require review.

## Validation

Automated validation passed on profile-data commit `c3fad454b28ee07d740438bdde5a3cfffe629390`:
- Catalog foundation tests: run `51999436394` passed.
- BENITEZH regression tests: run `51999436246` passed.
- Zevara source regression tests: run `51999436342` passed.

Test baseline updates reflect only +5 usage-limit records (Softr AI credits and Slite Agent credits) and the one TestRail profile held at `requires_confirmation`. No test assertions were removed or weakened. Vercel Preview remains READY on older commit `4fb570474c343893144a4290cd21a8f86490a9cd`; no Preview deployment was returned for `c3fad454...`. Production/Main unchanged.
