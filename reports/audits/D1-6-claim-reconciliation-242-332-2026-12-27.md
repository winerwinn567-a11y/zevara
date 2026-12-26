# D1.6 claim reconciliation — IDs 242, 266, 295, 296, 300, 308, 316, 321, 326, 332

**Audit date:** 2026-12-27 local / 2026-12-26 UTC evidence date  
**Scope:** 10 profiles (75 candidate claim signals) checked against current official pricing pages. Existing structured fields matched current evidence; only Contractbook's evidence timestamps were refreshed.

| ID | Product | Current official facts matched to profile | Disposition |
|---:|---|---|---|
| 242 | Leapsome | Agentic HRIS Foundation starts €3/employee/month and requires a talent module; Pro starts €5/employee/month; talent modules €3–€7/employee/month. Sandbox trial by consultation only. | Current regional EUR pricing and no-automatic-trial caveat matched. |
| 266 | Contractbook | Essential converts to limited Free after 14-day no-card trial; Centralize $399/month billed annually (5 users, 350 signed contracts/year); Accelerate $599/month (10 users, 500 contracts/year); Custom quote. | Current official evidence matched; price-option dates refreshed. Currency selector context retained. |
| 295 | Easyship | Free 50 shipments/month/1 member; Plus $29/month/500 shipments/3 members; Premier $69/2,500/5; Scale $99/5,000/8; 14-day paid trial; annual saves 20%. | Current profile matched; regional/courier fees remain separate. |
| 296 | AfterShip | Tracking Essentials volume-based: 100 shipments $11 monthly/$9 annual; 300 $23/$19; 500 $35/$29; 1,000 $59/$49; 2,000 $109/$89; Tracking Premium from $70 at 500 shipments; Enterprise above 5K custom. | Current profile matched; Returns and Shipping products remain separate. |
| 300 | DigitalOcean | App Platform static sites free; Basic Droplet from $4/month; Managed Databases $15; Spaces $5; Volumes $10; Kubernetes $12; Droplets billed per second with 60-second minimum and monthly cap. | Current multi-product price model matched; configuration/egress/backup charges separate. |
| 308 | PlanetScale | Postgres Single Node from $5/month; High Availability $15; Metal $50; Vitess $39; Enterprise custom; resource-based pricing varies by cluster topology/storage/egress. | Current profile matched; no free tier asserted without source confirmation. |
| 316 | Typesense Cloud | One-time Free allowance: first 720 cluster hours and 10 GB bandwidth for account lifetime; cluster compute from $0.03/hour; bandwidth approx. $0.09–$0.12/GB; backups/extra disk separate. | Current profile matched; free allowance correctly treated as one-time, not recurring. |
| 321 | Dynatrace | Foundation & Discovery $7/host/month equivalent ($0.01/host-hour); Infrastructure Monitoring $29/host/month equivalent ($0.04/host-hour); Full-Stack $58 per 8 GiB host/month equivalent; log ingest $0.20/GiB. Annual platform commitment applies. | Current profile matched; host-hour and platform commitment distinctions retained. |
| 326 | CodeSandbox | Build free (400 VM credits/month, 10 concurrent VMs); Scale from $170/workspace/month (160 VM hours, 250 concurrent VMs); Enterprise custom; VM credits $0.01486 each, rounded by minute. | Current profile matched; pricing-page and SDK credit distinctions retained. |
| 332 | Hasura | Cloud Free: 3 projects, 3M API requests/month, 100 MB passthrough; Professional $1.50/active project-hour for generic Postgres or $3 for advanced connectors plus $0.13/GB passthrough; Enterprise annual usage commitment/custom. | Current profile matched; active-hour and passthrough meters retained. |

## Scope accounting

- Profiles checked: 10/100 in IDs 241–340.
- Candidate claim signals represented: 75.
- Current official evidence was already dated 2026-12-26 for nine profiles; Contractbook price-option timestamps were aligned to the same evidence date.
- No unsupported price was inferred and no profile was marked independently verified.

## Validation

Automated validation passed on profile-data commit `e95eb4c6e131057ae30b79bf13956bd092071654`:
- BENITEZH push regression run `52003001485` passed.
- Catalog foundation run `52003001516` passed.
- BENITEZH PR regression run `52003008803` passed.
- Zevara PR source regression run `52003008801` passed.

This commit contains an evidence-timestamp-only refresh. No plan prices, limits or test baselines changed. Production/Main unchanged.
