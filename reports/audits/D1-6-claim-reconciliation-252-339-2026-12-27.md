# D1.6 claim reconciliation — IDs 252, 257, 285, 294, 306, 309, 320, 325, 328, 330, 339

**Audit date:** 2026-12-27 local / 2026-12-26 UTC evidence date  
**Scope:** 10 high-signal profiles (118 candidate claim signals) checked against current official pricing pages.

| ID | Product | Current official facts reconciled | Disposition |
|---:|---|---|---|
| 252 | Kajabi | Basic USD 179/month or $143 annual equivalent ($1,716/year); Growth $249/$199 ($2,388/year); Pro $499/$399 ($4,788/year); 14-day trial and separate 30-day money-back guarantee. | Existing prices matched; annual options refreshed to current evidence date. |
| 257 | Dext | US Business $25.21/month equivalent ($302.50/year), 250 docs/month and 5 users; AI Assist $10.50/month promotion through Jan 31, 2027; Vault free to 100 MB then from $4/month; couple-of-weeks no-card trial, exact duration not stated. | Updated trial and add-on details. |
| 285 | Loomly | Starter $65 monthly/$49 annual equivalent ($588/year), 12 social accounts/3 users; Beyond $332/$249 annual equivalent ($2,988/year), 60 accounts/unlimited users; Enterprise custom for 61+. | Refreshed annual option dates; “Start for free” does not prove a perpetual free tier or trial duration. |
| 294 | Shippo | Starter free up to 30 labels/month; own carrier $0.05/label. Pro $17/month or $205/year, 1–10,000 labels/month and 5 logins; overage $0.08/label; Premier custom for 15+ logins. | Current profile and evidence already matched; no change required. |
| 306 | Netlify | Free 300 credits/month; Personal $9/month/1,000 credits; Pro $20/month/3,000 credits; add-on credit tiers $33/$63/$95/$126; Enterprise custom. | Current profile and evidence already matched; no change required. |
| 309 | CockroachDB | Current Continuum Basic free up to 50M RUs/10 GiB; Standard $0.18/vCPU-hour; Advanced $0.60/vCPU-hour; $400 trial credits for 30 days, no card. | Removed retired legacy $0.092 and $0.162 compute rates from current limit records. |
| 320 | New Relic | Free 100 GB ingest/month, one full platform user and 500 synthetic checks; Standard first full user $10, additional full users $99, Core users $49; Pro $349/user/month annual or $418.80 pay-as-you-go; ingest overage $0.40/$0.60 per GB. | Current profile and evidence already matched; no change required. |
| 325 | Replit | Core $20/month monthly or $18 annual equivalent; Pro $100 monthly or $90 annual equivalent; Enterprise custom. Starter subscription unavailable to new builders since Nov 2026. | Corrected billing interval and separated monthly list prices from annual equivalents. |
| 328 | Bolt.new | Free 1M tokens/month and 300K daily cap; Pro $25/month with 10M tokens; Teams $30/paid seat/month with 10M tokens/seat; Enterprise custom; paid tokens roll over up to two months. | Current profile and evidence already matched; no change required. |
| 330 | Appwrite | Free $0; Pro from $25/month with $10 compute credits; Enterprise custom. Database compute is serverless (no fixed fee) or dedicated from $10/database/month to $4,099; HA replica costs full tier price; PITR +20%. | Added current dedicated-compute tiers and separate database billing caveats. |
| 339 | Adalo | Free $0; Builder $65/month (quarterly $58.50, annual $52 equivalent); Business $200/month (quarterly $180, annual $160 equivalent). | Corrected Builder first-month promotion from $21 to current $30; recurring standard price remains $65. |

## Scope accounting

- Profiles checked: 10/100 in IDs 241–340.
- Candidate claim signals represented: 118.
- Seven profiles received corrections/refreshes; three already matched current official evidence.
- No profile was marked independently verified.

## Validation

Automated validation passed on data commit `b04ba012c87a47e0e99f92be40edb9092bc07d57`:
- Catalog foundation run `52002578311` passed.
- Zevara source regression run `52002578335` passed.
- BENITEZH regression run `52002578336` passed.

Replit added two monthly price options; no test assertions were removed or weakened. Vercel Preview remains READY on older commit `34f8ea6a6438f51314d27adcf0b7be0ece040739`; no Preview was returned for `b04ba012...`. Production/Main unchanged.
