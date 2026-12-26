# D1.6 official-source reconciliation — selected profiles in IDs 441–540

**Audit date:** 2026-12-27 local / 2026-12-26 UTC evidence date  
**Scope:** 10 high-signal profiles (155 candidate signals represented) checked against current vendor-owned pricing pages and official help centers.

| ID | Product | Current official facts reconciled | Source |
|---:|---|---|---|
| 442 | Harvest | Free USD 0: 1 seat/2 projects. Teams USD 9/seat/month annual or USD 11 monthly; Enterprise USD 14 annual or USD 17.50 monthly; Enterprise Plus custom. Teams/Enterprise support Flex (usage-based) or Unlimited (fixed usage fee); extra usage charges can depend on active projects, clients, tasks and invoices. 30-day trial, no card. | https://www.getharvest.com/pricing and https://support.getharvest.com/hc/en-us/articles/31447072608397-Information-about-pricing-plans |
| 447 | Timely | Starter USD 9 annual/$11 monthly, max 20 projects/5 users; Premium USD 16/$20, unlimited projects/50 users; Unlimited USD 22/$28, unlimited projects/users; Enterprise custom. 14-day trial on Unlimited, no card. | https://www.timely.com/pricing/ |
| 463 | Airbyte | Core free self-hosted. Managed Cloud Standard starts USD 20/month with 5 credits (~1 GB sync); Plus starts USD 189/month with selectable credits, SSO and 15-minute syncs; Pro/Enterprise Flex custom capacity-based. 14-day Cloud trial, 400 credits (~100 GB), no card. | https://airbyte.com/pricing |
| 477 | Dagster | Solo USD 10/month + USD 0.040/credit; Starter USD 100/month + USD 0.035/credit; serverless compute USD 0.010/minute (Hybrid no compute charge); Pro custom. 30-day trial; card requirement not stated. | https://dagster.io/pricing |
| 482 | Formstack | Forms USD 83/month annual or USD 99 monthly; Suite (Forms + Documents + Sign) USD 250 annual or USD 299 monthly; Salesforce and Enterprise custom. 14-day no-card trial applies to core Forms only. | https://formstack.com/pricing |
| 489 | Productboard Spark | Free 50 credits/month shared; Plus USD 25/maker monthly or USD 19 annual, 250 credits/maker; Business USD 75 monthly or USD 59 annual, 500 credits/maker (minimum 5 makers); Enterprise custom, 1,500 base + 800/maker. 14-day trial includes 500 credits/maker. | https://support.productboard.com/hc/en-us/articles/48438638045459-Spark-pricing-and-billing-FAQ |
| 519 | Power My Analytics | Added Free Sample Data plan (sample data only, 1 admin, 15 API/MCP req/min, 100 requests and 1,000 rows/cycle). Business USD 49.95/month or USD 499.50/year; Grow USD 99.95/$999.50; Pro USD 199.95/$1,999.50; Custom. Paid plans include 14-day no-card trial; annual prepay saves 16%. | https://www.powermyanalytics.com/pricing/ and https://knowledge.powermyanalytics.com/support/faq/billing-basics-and-best-practices/ |
| 531 | TeamGantt | Base starts USD 59/month (1 manager, 10 collaborators, 5 projects); Business USD 120/month (5 projects, unlimited managers/collaborators); Builder Edition USD 199/month (10 projects, construction-specific workflows). Annual billing saves nearly 20%; no minimum purchase. | https://www.teamgantt.com/pricing and https://teamgantt.helpscoutdocs.com/article/50-subscribe-plan-teamgantt |
| 533 | Paymo | Free one user, 2 projects, 1 client; Solo USD 9.90 monthly or USD 5.90 annual equivalent; Plus USD 15.90/$10.90; Pro USD 23.90/$16.90 per user/month. 15-day full-featured trial, no card. | https://www.paymoapp.com/pricing/ and https://help.paymoapp.com/en/articles/11340-howmuchdoespaymocost |
| 537 | Proposify | Build USD 49/user/month monthly or USD 39 annual; Grow USD 65/user/month annual; Scale USD 12,800/year platform fee includes 10 users, extra USD 780/user/year. Build has 14-day no-card trial; high-volume custom pricing available. | https://www.proposify.com/pricing |

## Scope accounting

- Profiles updated: 10/100 in IDs 441–540.
- Candidate claim signals represented: 155.
- Power My Analytics Free Sample Data plan added; Airbyte Standard and Plus starting prices added from current official page.
- Harvest Flex vs Unlimited usage billing is documented separately; no single fixed account price is inferred.
- All profiles remain `in_progress`; no independent reviewer was recorded.

## Validation

Automated validation passed on profile-data commit `36cbc4e0802cd0e7127d69a9ba317e89a1e4b479`:
- Catalog foundation tests: run `52000184524` passed.
- BENITEZH regression tests: run `52000184537` passed.
- Zevara source regression tests: run `52000184587` passed.

Test baselines were adjusted only for measured structural changes: +1 Power My Analytics Free plan, +6 price options, +4 free-plan usage limits, and two Airbyte cloud plans with newly published starting prices. No test assertions were removed or weakened. Vercel Preview remains READY on older commit `4fb570474c343893144a4290cd21a8f86490a9cd`; no Preview deployment was returned for `36cbc4e...`. Production/Main unchanged.
