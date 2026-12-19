# D1.6 missing profile source research — IDs 181–190 and 801

Checked: 2026-12-18 (CI evidence date normalization)
Working branch: work/d1-6-missing-profiles-160-170-20261219
Status: official-source facts captured in draft records; all profiles remain in_progress.

| ID | Product | Official pricing evidence captured | Remaining qualification |
|---:|---|---|---|
| 181 | NiCE CXone | Omnichannel USD 110/agent/month; Essential 135; Core 169; Complete 209; Ultimate 249/agent/month plus USD 0.25/session usage component. | Package composition and usage-based charges depend on configuration; no regional price inferred. |
| 182 | LiveAgent | Starter USD 15/agent/month annual or USD 19 monthly; Team USD 29 annual or USD 35 monthly; Business USD 49 annual or USD 59 monthly. 30-day trial, no card. | Enterprise is normalized as a flat organization fee: USD 3,199/month equivalent on annual billing (USD 38,388 billed annually) for 80 agents, or USD 3,999/month on monthly billing; additional agents are priced separately. |
| 183 | Front | Starter USD 25/seat/month, Professional 65, Enterprise 105; page labels pricing as annual billing. | Free-trial button present; duration and card requirement unknown. |
| 184 | Kustomer | Official pricing page states pricing is tailored and does not publish one-size-fits-all list pricing; request a tailored estimate. | Modelled as custom quote/not public; free plan and trial remain unknown. |
| 185 | tawk.to | Core platform free. Optional add-ons: AI Assist USD 29/month, Whitelabel 29, Voice from 29, Data Enrichment from 59. | Add-ons are per property; usage/credit terms differ. Core free status and paid add-ons are represented separately. |
| 186 | Zoho Desk | Free edition USD 0 for three users; Express USD 7/user/month annual or USD 9 monthly; Express capped at five users. | Other editions and localized regional prices require separate confirmation. |
| 187 | HubSpot Service Hub | Free up to two users; Starter USD 7/seat/month annual commitment or USD 20 monthly; Professional USD 90 annual commitment or USD 100 monthly; Enterprise USD 150/seat/month. | Confirm Enterprise billing cadence and eligibility/conditions for 14-day premium-edition trial. |
| 188 | Freshservice | Starter USD 19/agent/month annual; Growth 49; Pro 99. Official FAQ confirms unrestricted 14-day trial. | Card requirement and localized prices not confirmed. |
| 189 | Jira Service Management | Current Atlassian Service Collection page: Free for 3 agents; Standard USD 21.50/agent/month; Premium USD 55.28/agent/month; 14-day Standard/Premium trial, no payment information required. | Prices are for Service Collection bundle that includes Jira Service Management, not a standalone JSM SKU. Profile status remains requires_confirmation. |
| 190 | ServiceNow ITSM | Official page presents Foundation, Advanced and Prime packages with custom quote. | No fixed public list price captured. |
| 801 | Coupa | Official vendor homepage identified; no public pricing page/list price captured. | Keep price unknown/custom quote only after vendor confirmation; homepage alone is not proof of exact pricing. |

## Evidence cautions
- Numeric values are captured only where official vendor pages clearly exposed amount and unit.
- Unknown price, currency, billing, card requirement, trial duration, regional and usage values remain null/unknown.
- No regional price is inferred from US USD amounts.
- Source capture does not equal independent review or vendor verification.
- No profile is promoted out of in_progress by this research note.
- No Main or Production mutation is included.

## Next checks
1. Confirm missing Kustomer and Coupa commercial terms through current official vendor pages or direct vendor quote flows.
2. Recheck Front, HubSpot, Zoho and NiCE billing/seat and regional conditions.
3. Confirm whether Jira Service Collection price is suitable for comparison with standalone Jira Service Management.
4. Run the live official-source audit and build the per-tool evidence review queue when CI conditions/secrets permit.
