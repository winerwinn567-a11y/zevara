# D1.6 official-source reconciliation — conflict queue batch (selected IDs 149, 142, 191, 203, 224, 226, 340, 383, 535, 540)

**Audit date:** 2026-12-27 local / 2026-12-26 UTC evidence date  
**Scope:** 10 high-signal records (132 candidate signals) in the `requires_confirmation` queue.

| ID | Product | Conflict/source resolution | Remaining status |
|---:|---|---|---|
| 149 | SE Ranking | Current Core USD display $129 monthly/$103.20 annual; Growth $279/$223.20; Enterprise custom. 14-day fully functional trial, no card; no permanent free plan. | `requires_confirmation`: dollar currency code/region not explicitly ISO-normalized; numeric fields remain null. |
| 142 | Dropbox Sign | Essentials USD 15 monthly/$10.05 annual equivalent; Standard USD 25/user monthly/$17.50 annual; Premium custom. 30-day trial; after trial a limited Free tier allows 3 requests/month. Annual discount 33%. | `requires_confirmation`: card requirement for trial not stated; post-trial Free vs permanent Free semantics retained. |
| 191 | ManageEngine ServiceDesk Plus | Cloud vs On-Premises separated. Cloud Standard free up to 5 technicians; paid Standard $1,545/year/10 techs, Professional $645/year/2 techs+250 assets, Enterprise $1,595/year/2 techs+250 assets. On-prem Standard $1,195/year/10 techs, Professional $495/year/2 techs+250 assets, Enterprise $1,195/year/2 techs+250 assets; on-prem starting rates $13/$27/$67 per technician/month. 30-day trial. | `requires_confirmation`: quote depends on deployment, technician and asset counts; no universal price. |
| 203 | SavvyCal | Basic $12/user/month or $120/year; Premium $20/user/month or $200/year. Free account can create links but cannot take bookings. No self-serve trial; 30-day money-back guarantee is a refund policy. | `requires_confirmation`: currency code not explicit in current docs, numeric currency fields remain null. |
| 224 | AWeber | Lite $12.49/month annual; Plus $19.99/month annual; Done For You $20/month annual plus promotional setup fee. 14-day trial. Public page no longer lists Free, while official docs still reference it. | `requires_confirmation`: Free plan set to unknown/hidden; trial card requirement unknown; Plus displayed $19.99 vs rounded $20 remains. |
| 226 | Moosend | 30-day no-card trial, 1,000 contacts and unlimited sends. Pro contact-count calculator with monthly, biannual (15% off) and annual (20% off); Moosend+ custom add-ons, Enterprise custom; prepaid email credits separate. | `requires_confirmation`: live calculator did not expose a stable numeric amount in page capture. |
| 340 | Draftbit | Free $0, one project, 20 agent runs/week, 5,000 starting credits. Standard $12/month annual or $15 monthly; Pro $24 annual or $30 monthly; editor seats $8/$16; 1,000 credits=$1 after go-live. | Current pricing evidence refreshed; regional currency code still treated as display-dollar context. |
| 383 | Speechmatics | Melia 1 $0.16/audio hour, Enhanced $0.50, Oak 1 Medical $0.20, Standard $0.45; $100 starting credits; pay-as-you-go, subscriptions and credit packs; TTS $0.011/1K characters, first 1M free. | `requires_confirmation`: exact real-time model/region rates and training-discount conditions still need normalization. |
| 535 | Pumble | Free unlimited users; Pro $2.49 annual/$2.99 monthly, Business $3.99/$4.99, Enterprise $6.99/$7.99, Productivity Suite $12.99/$15.99 per seat/month. Seat counting includes active/invited members. | `requires_confirmation`: dollar currency code/region not explicitly ISO-normalized. |
| 540 | Nusii | Current plan names Freelancer $29/month, Agency $49/month, Business $129/month; 14-day trial requires card; separate 60-day money-back guarantee. | `requires_confirmation`: currency code, regional applicability and annual prices not stated. |

## Scope accounting

- Profiles updated/held: 10/59 records in the conflict queue.
- Candidate claim signals represented: 132.
- AWeber's disputed Free plan is set to unknown and not presented as an available plan.
- Speechmatics rates were updated to current official model rates; unresolved model/region details remain held.
- No record was promoted to `verified`; independent reviewer count remains zero.

## Validation

Automated validation passed on profile-data commit `4b77652c648fa076e2f04006510e392495892624`:
- Catalog foundation: run `52001258141` passed.
- BENITEZH regression: run `52001258144` passed.
- Zevara source regression: run `52001258158` passed.

Dropbox Sign added two annual price options; no assertions were removed or weakened. Vercel Preview is READY on older commit `34f8ea6a6438f51314d27adcf0b7be0ece040739`; no Preview deployment was returned for `4b77652...`. Production/Main unchanged.
