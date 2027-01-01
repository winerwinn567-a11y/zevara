# D1.6 claim reconciliation — IDs 341, 343, 347, 349, 401, 415, 421, 427, 429, 430

**Audit date:** 2026-12-27 local / 2026-12-26 UTC evidence date  
**Scope:** 10 profiles (157 candidate claim signals) checked against current official pricing pages.

| ID | Product | Current official facts checked | Disposition |
|---:|---|---|---|
| 341 | Softr | Free; Basic $25/month or $19 annual equivalent; Pro $119/$99; Business $395/$329; AI credits and collaborator limits retained. | Current monthly/annual evidence dates refreshed. |
| 343 | Retool | Free; Team $10/builder/month plus $5/internal user; Business $50/builder plus $15/internal user; Enterprise custom; end-user vs builder seats remain distinct. | Current profile matched. |
| 347 | Windmill | Open-source/self-hosted Free; Cloud Free/Team/Enterprise with resource-based usage, SSO and workspace controls; custom/enterprise support. | Current profile matched; self-hosted and Cloud scopes kept separate. |
| 349 | Baserow | Free; Premium $10/month annual equivalent or $12 monthly; Advanced $18 annual equivalent or $22 monthly; Enterprise custom; row/storage/AI credits retained. | Corrected plan billingInterval to annual for monthly-equivalent prices; monthly options retained separately. |
| 401 | TestRail | Essentials $22/user/month annual, Professional $38/user/month annual, Enterprise $78/user/month annual; pricing varies by seat band. | `requires_confirmation` retained because FAQ and price table differ on Professional $38 vs $39. |
| 415 | Buildkite | Free up to 5 users/10 concurrent jobs/2K vCPU minutes/250K test executions; Pro $30/active user/month; Enterprise custom; hosted agents metered separately. | Structured 30-day Pro trial, no card required; Free after trial unless upgraded. |
| 421 | Slite | Basic $10/member/month and Pro $20/member/month are annual-billing equivalents; 14-day no-card trial; Pro 50 AI credits/seat/month and 500 trial credits. | Corrected billingInterval to annual; retained monthly-equivalent pricing. |
| 427 | Archbee | Starter Free; Growing $49/month; Scaling $199/month; Enterprise custom; 14-day no-card trial; seat, domain and add-on costs are separate. | Current profile matched. |
| 429 | Redocly | Pro $249/month and Scale $729/month billed annually; extra projects $390/year; Enterprise custom; 30-day no-card Pro trial. | Current annual price and trial evidence dates refreshed. |
| 430 | Stoplight | Existing profile retains Starter/Team/Enterprise distinctions and quote/seat limits; current pricing URL could not be opened during this check. | Held; no new public price claim added. |

## Scope accounting

- Profiles checked: 10/100 in IDs 341–440.
- Candidate claim signals represented: 157.
- Five records were refreshed/corrected (Softr, Baserow, Buildkite, Slite, Redocly); four matched current official pages; Stoplight was held because the pricing URL was inaccessible.
- TestRail's Professional $38/$39 conflict remains unresolved; no value was promoted.

## Validation

Automated validation passed on profile-data commit `be27bad821fb84f2ffa36350136e21210c83caf3`:
- Catalog foundation run `52003454380` passed.
- BENITEZH push regression run `52003454268` passed.
- Zevara PR source regression run `52003458886` passed.
- BENITEZH PR regression run `52003458975` passed.

No test assertions were removed or weakened. Vercel Preview remains READY on older commit `34f8ea6a6438f51314d27adcf0b7be0ece040739`; no Preview was returned for `be27bad...`. Production/Main unchanged.
