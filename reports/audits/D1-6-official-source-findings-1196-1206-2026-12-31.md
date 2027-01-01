# D1.6 official-source pricing refresh — IDs 1196–1206 (2026-12-31)

**Scope:** Ten existing profiles were refreshed in place: IDs 1196–1204 and 1206. ID 1205 (Podia) was excluded because its official pricing capture was already refreshed on 2026-12-30. No new profile records were created.

| ID | Product | Current official-source finding | Structured treatment |
|---:|---|---|---|
| 1196 | Airtable Interfaces | [Airtable pricing](https://airtable.com/pricing): Free, Team displayed $20/editor/month annual or $24 monthly, Business $45 annual or $54 monthly, Enterprise Scale custom. [Official support](https://support.airtable.com/articles/2277136852-airtable-plans-overview) explains billable interface/editor permissions and the first-workspace 14-day Team trial. | Interfaces is a feature within Airtable, not a separate SKU. Free plan plus initial 14-day Team trial recorded. Dollar symbols remain text-only because ISO currency is not explicitly identified in the captured source. |
| 1197 | SeaTable | [Official pricing](https://seatable.com/prices/): Free Cloud up to 25 users; Plus €7/user/month annual or €9 monthly; Enterprise €14 annual or €18 monthly; Dedicated Cloud custom with 100-user minimum. | EUR normalized because the pricing page explicitly displays euros. Cloud and on-premises/Server products are not merged. |
| 1198 | Rows | [Official announcement](https://rows.com/blog/post/rows-is-joining-superhuman) confirms acquisition by Superhuman and product wind-down on 2026-05-31. | Marked discontinued/not publicly priced; historical plans not treated as available. |
| 1199 | Airtable Cobuilder | [Official Cobuilder FAQ](https://community.airtable.com/announcements-6/followup-cobuilder-faq-1557) says Free/trial users had limited runs and Team unlocked full Cobuilder access. Current [Airtable AI support](https://support.airtable.com/articles/3378106230) says building apps/agents with Omni is free and does not consume AI credits. | No standalone Cobuilder fee. Marked requires_confirmation because the current Omni naming/entitlement mapping is not explicitly tied to the older Cobuilder FAQ; no old Cobuilder limits are presented as current Omni terms. |
| 1200 | Kintone | [Official US pricing](https://www.kintone.com/en-us/pricing/): displayed $24/user/month, minimum five users ($120/month minimum); 30-day full-featured trial. | No permanent free plan; 30-day trial. Dollar amount remains text-only because ISO currency is not explicit. |
| 1201 | Nintex | [Official Automation CE page](https://www.nintex.com/platforms/cloud-automation/): starts at US$15,000/year, with Essentials, Pro and Expert packages. [Official trial page](https://www.nintex.com/trial/) offers a new 30-day Workflow and Apps trial, plus separate Process Manager/eSign trials. | USD normalized because vendor explicitly labels the amount USD. No permanent free plan; 30-day trial recorded. |
| 1202 | Process Street | [Official pricing](https://www.process.st/pricing/): Startup, Pro and Enterprise are contact-sales quotes; Pro starts with a 14-day free trial, no credit card required. [Official billing help](https://www.process.st/help/docs/cost/) confirms custom quotes. | Numeric price remains null; all tiers custom quote. Trial is 14 days/no card. |
| 1203 | SweetProcess | [Official pricing](https://www.sweetprocess.com/sweetprocess-pricing/) offers a 14-day no-card trial. [Official billing guide](https://www.sweetprocess.com/kb/8LBTequD/article/Zps1bcRLV/how-sweetprocess-billing-works-users-pricing-and-billing-cycles/) confirms $495/year up to five users; $99/month or $990/year up to ten users; additional user rates apply. | Dollar amounts remain text-only because ISO currency is not explicit. Seat thresholds and add-on user charges retained. |
| 1204 | Trainual | [Official pricing](https://trainual.com/pricing): Training, Operations and Performance each start at displayed $5/user/month billed annually, with a $3,000 minimum annual commitment and $1,000 one-time implementation fee. Official FAQ says there is no free trial; demo is available. | No free plan or trial. Dollar amounts remain text-only; implementation fee separated from recurring subscription. |
| 1205 | Podia | Previously refreshed on 2026-12-30. | Excluded to avoid duplicate review. |
| 1206 | Mighty (formerly Mighty Networks) | [Current pricing](https://www.onmighty.com/pricing): Starter $79/month, Momentum $209/month, Path to Pro $419/month (all billed annually), Mighty Pro custom. Revenue-share rates and monthly Mighty Credits vary by plan. [Official docs](https://docs.onmighty.com/for-hosts/meet-mighty/whats-included-in-the-mighty-networks-path-to-pro-plan) confirm a 14-day Starter trial. | Updated brand to Mighty with Mighty Networks as former name. Dollar amounts remain text-only because ISO currency is not explicit; 14-day trial recorded separately from permanent free plans. |

## Manifest updates and safeguards

- Updated in place: `pricing-2026-12-official-source-1196-1205-001.json` and `pricing-2026-12-official-source-1206-1215-001.json`.
- Refreshed IDs: 1196–1204 and 1206 (10 profiles).
- ID 1205 excluded because it was already refreshed on 2026-12-30.
- Added dated official-source evidence and linked plan, free-plan, trial and trial-details fields.
- Currency normalization limited to explicit USD/EUR evidence. Dollar-only prices remain text-only.
- Rows is discontinued; Airtable Cobuilder remains requires_confirmation because current Omni naming/entitlements do not map cleanly to the older Cobuilder FAQ.
- All ten profiles remain `in_progress`; no claim promoted to verified and no reviewer identity invented.
- No Main merge, Production deployment, paid service or upgrade.

## QA

Exact-head profile schema, pricing/evidence audits, BENITEZH and Zevara regression tests, full-catalog source audit and queue persistence are required. The source audit must run after this batch and persist only to `d1-6-audit-reports`.


## Schema QA correction — 2026-12-31

- Exact-head profile schema validation found one unsupported plan lifecycle value for Rows (1198): `not_available` is not in the allowed plan-status enum.
- Changed the discontinued historical-plan row to the supported `not_public` status. The profile-level pricing status remains `not_public`; Rows remains discontinued and no historical price is presented as current.
- Correction commit: `f09977840a868c74cf5673cd6d740401aad4b8d3`. Exact-head schema and pricing audit must pass after this correction.
