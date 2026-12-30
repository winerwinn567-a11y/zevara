# D1.6 official-source reconciliation — IDs 941–950 (2026-12-30)

**Review date:** 2026-12-30  
**Scope:** Ten existing event, endpoint, network, identity and application-monitoring profiles. IDs 941–945 were found in the 936–945 manifest; IDs 946–950 were found in the 946–955 manifest. Existing profiles were updated in place.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Disposition |
|---:|---|---|---|
| 941 | PheedLoop | [Official pricing form](https://web.pheedloop.com/pricing/form) lists core platform from $950/year, modules from $1/attendee, onsite check-in/badge bundle from $600 (2 kiosks + printer), badges $1.50 and lanyards $1. Exact quote depends on modules, attendee count and event type. | Replaced prior unreadable canonical-page capture with current pricing form; amounts remain text-only. |
| 942 | ManageEngine Endpoint Central | [Official edition comparison](https://www.manageengine.com/products/desktop-central/edition-comparison-matrix.html) lists Free Edition up to 25 endpoints; Professional $795/year/50 endpoints, Enterprise $945, UEM $1,095, Security $1,695. 30-day trial, no card. | Refreshed free edition, four paid tiers and trial; dollar symbols not ISO-normalized. |
| 943 | ManageEngine OpManager | [Official small-business pricing](https://www.manageengine.com/network-monitoring/network-performance-monitoring-for-small-business.html) lists Free Edition 3 devices/2 users; annual Standard US$95/10 devices, Professional US$145/10, Enterprise US$4,595/250; perpetual US$245/10, US$345/10, US$11,545/250. 30-day trial. | Refreshed USD annual/perpetual tiers, free edition and trial. |
| 944 | Site24x7 | [Official pricing](https://www.site24x7.com/pricing.html) lists Free Forever up to 50 resources and a 30-day no-card trial. Examples: Web Uptime $9/month annual, Web Perf $36, Enterprise Plus Web $899; Infrastructure Lite $9, Professional $42, Enterprise from $625; MSP $54, MSP Enterprise $225. Numerous add-ons are separately metered. | Refreshed plan families, trial and add-on usage; currency remains text-only. |
| 945 | ManageEngine Log360 | [Official pricing](https://www.manageengine.com/log-management/manageengine-log360-pricing.html) publishes annual/perpetual tables by domain controllers, Windows file servers, log sources, cloud accounts and endpoints. Examples: 2 DC $945 annual/$2,866 perpetual; 2 file servers $495/$1,486; 10 log sources $795/$2,386; 1 cloud account $995/$2,986; 100 endpoints $245/$736. | Refreshed resource-based tables; no single starting price inferred. |
| 946 | ADManager Plus | [Official pricing](https://www.manageengine.com/products/ad-manager/pricing-details.html) lists Standard US$595/year (1 domain + 2 technicians) and Professional US$795/year (1 domain); Professional with 2 technicians US$1,795. Additional domain US$345 Standard/$595 Professional; GRC add-on US$495/year. Free Edition up to 100 domain objects; 30-day evaluation converts to Free. | Refreshed USD tiers, technician/domain meters, free edition and evaluation. |
| 947 | ADAudit Plus | [Official pricing](https://www.manageengine.com/products/active-directory-audit/pricing-details.html) lists Standard from US$595/year and Professional US$945/year for 2 domain controllers. Licensing is by domain controllers, tenants, servers and workstations, not users. Free Edition covers 25 workstations; add-ons are separately priced. | Added current Free Edition and refreshed server-based pricing/add-ons. |
| 948 | Password Manager Pro | [Official edition comparison](https://www.manageengine.com/products/passwordmanagerpro/compare-editions.html) lists annual Standard from US$595/2 admins, Premium US$1,395/5 admins, Enterprise US$3,995/10 admins; maintenance/support included. Perpetual licenses have separate one-time fees and AMS from year two. Fully functional 30-day trial. | Refreshed administrator-based USD pricing and trial. |
| 949 | PAM360 | [Official pricing](https://www.manageengine.com/privileged-access-management/pricing.html) lists cloud USD $200/month or $1,800/year for 10 users; 25 users $500/month/$4,500/year; 50 users $1,000/$9,000; 100 users $1,997/$17,970. On-prem subscription starts $7,995/year; perpetual starts $19,995 plus annual maintenance. 30-day trial. | Refreshed cloud and on-prem models; USD normalized only where the page explicitly states it. |
| 950 | Applications Manager | [Official pricing](https://www.manageengine.com/products/applications_manager/pricing.html) lists Professional US$395/year/10 monitors and Enterprise US$3,995/year/100 monitors; perpetual US$995 and US$9,995 respectively. Free Edition forever up to 5 apps/servers; 30-day trial. Add-ons and additional user packs are separate. | Refreshed monitor-based USD tiers, free edition, trial and add-ons. |

## Validation and safeguards

- IDs 941–945 were already present in `pricing-2026-12-official-source-936-945-001.json`; IDs 946–950 were already present in `pricing-2026-12-official-source-946-955-001.json`.
- All ten profiles were updated in place; no new catalog IDs or profile drafts were created.
- Official evidence and review dates refreshed to 2026-12-30. No profile was promoted to verified.
- Currency is normalized to USD only where official pages explicitly use US$ or state cloud prices are in USD. Other dollar-symbol values remain descriptive.
- PheedLoop remains `requires_confirmation` because exact quote depends on event configuration; Log360 remains resource-specific rather than a single flat price.
- Full schema validation and exact-head CI must pass before acceptance. Source capture alone is not independent verification.
- No Main merge or Production deployment was performed.

## Next

Reconcile IDs 951–960 against all existing manifests and `features/catalog.json` before source review. Do not repeat 941–950.
