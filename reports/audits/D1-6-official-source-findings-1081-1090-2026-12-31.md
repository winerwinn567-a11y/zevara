# D1.6 official-source pricing refresh — IDs 1081–1090 (2026-12-31)

**Scope:** Ten existing catalog products. All ten records already existed; records are preserved in their existing manifest files. No new catalog IDs or profile JSON records were created.

## Reconciliation before edits

- 1081 Dashlane, 1083 Lacework, 1084 Heap and 1085 Maze were in `pricing-2026-12-official-source-1076-1085-001.json`.
- 1082 Proton Pass was in the older `pricing-2026-12-official-source-004.json`; it was not recreated in the 1076–1085 manifest.
- 1086–1090 were in `pricing-2026-12-official-source-1086-1095-001.json`.
- The full catalog queue independently confirmed all ten catalog IDs and their existing profile-batch locations.

## Official-source findings

| ID | Product | Official-source result | Structured handling |
|---:|---|---|---|
| 1081 | Dashlane | [Official pricing](https://www.dashlane.com/pricing) and [official plan-change FAQ](https://support.dashlane.com/hc/en-us/articles/37023818065938-FAQ-about-professional-plan-changes): Dashlane Business was renamed Omnix Password Management; Password Management is $8/user/month billed annually and includes a 14-day trial; Credential Protection is $4/user/month billed annually; Omnix Enterprise custom. | Replaced stale custom-only plan claims; preserved legacy Starter/Team/Standard as legacy, not currently sold. Currency left unnormalized because source is region-localized. |
| 1082 | Proton Pass | [Official business pricing](https://proton.me/business/pass/pricing): Pass Basic free for 1–30 users; Pass Essentials $1.99/user/month (3–30 users); Professional $4.99/user/month (minimum 3); Workspace Standard $12.99/user/month; Enterprise custom. Paid tiers show 14-day trials. | Corrected the older profile's individual-vs-business plan mismatch; USD recorded from official localized source. Trial separated from 30-day money-back guarantee. |
| 1083 | Lacework | [Fortinet FortiCNAPP](https://www.fortinet.com/products/forticnapp) and [AWS Marketplace listing](https://aws.amazon.com/marketplace/pp/prodview-35pip7pt7ilbi): current product identity is FortiCNAPP (formerly Lacework); 12-month starter packs display $26,250 for Standard (500 vCPUs), Professional (334 vCPUs), and Enterprise (250 vCPUs). | Updated product identity without changing catalog ID/name. Dollar currency left unnormalized. Contract-based vCPU pricing and infrastructure costs kept explicit. |
| 1084 | Heap | [Official pricing](https://www.heap.io/pricing): Free up to 10,000 monthly sessions; Growth requires an estimate; Pro and Premier use custom session pricing. | Kept free tier; no public numeric paid price or timed trial inferred. |
| 1085 | Maze | [Official pricing](https://maze.co/pricing/) and [official trial help](https://help.maze.co/articles/3100125103-maze-free-trials): Free tier is one study/month and five seats; Enterprise custom. New accounts get 30-day premium trial without card, ending after 30 days or on attempting a fourth study. Official FAQ states USD. | Added 30-day trial details and USD; separated permanent Free tier from trial and custom Enterprise pricing. |
| 1086 | Contentsquare | [Official pricing](https://contentsquare.com/pricing/) and [official plan FAQ](https://support.contentsquare.com/hc/en-us/articles/37271803160849-Contentsquare-Free-and-Growth-plans): Free up to 200,000 monthly sessions; Growth variable by session allowance, displayed from $39/month; annual payment can receive 20% discount. Europe (including UK) is billed in EUR; outside Europe in USD. Pro/Enterprise custom. | Kept price text-only and currency null due regional currency differences and dynamic usage-based quote. 30-day money-back is not a free trial. |
| 1087 | Meltano | [Official pricing](https://meltano.com/pricing): Try Meltano gives 100 compute hours over 30 days with no card; Starter GBP 12,000/year (200 hours/month, GBP 2/hour overage); Growth GBP 30,000/year (2,000 hours/month, GBP 1.75/hour overage beyond 20% buffer); Enterprise custom. | Separated open-source/self-managed software from paid managed Cloud. GBP normalized only where explicitly stated; trial is not a permanent free Cloud tier. |
| 1088 | Temporal | [Official pricing](https://temporal.io/pricing) and [official credit announcement](https://temporal.io/blog/temporal-cloud-monthly-usage-credit): $150 credits for first 90 days plus $5 monthly usage credit; pay-as-you-go from $50 per million actions, volume discounts to $25; storage separately metered; Business support greater of $500/month or 10% usage; Enterprise custom. | Classified usage-based. Credits are not a permanent free tier; dollar values remain text-only because ISO currency is not explicit. |
| 1089 | NocoBase | [Official NocoBase 3 pricing](https://www.nocobase.com/pricing): Community free for production with no user/app limits; Professional displayed $8,000 one-time perpetual license with one year upgrades/support; Enterprise custom one-time perpetual. | Corrected free production status and one-time commercial license structure. Dollar currency left unnormalized. |
| 1090 | Directus | [Official pricing](https://directus.com/pricing), [licensing docs](https://directus.com/docs/licensing/overview): Core self-hosted free; Cloud Core $89/month billed yearly or $99 monthly; Open Innovation Grant can provide free self-hosted software to eligible organizations; 14-day Cloud trial. Team pricing conflicts: page shows $588/$698 while FAQ states $499/$599. | Marked `requires_confirmation`; Team numeric price deliberately not normalized until vendor discrepancy is resolved. Free self-hosted, paid Cloud hosting, grant eligibility and Cloud trial are distinct. |

## Validation safeguards

- Ten existing profile records were updated in place across three manifests; no new profile IDs were created.
- Evidence IDs were added to existing evidence arrays and linked to plan entries/trial details.
- Ambiguous dollar symbols remain unnormalized; only explicitly identified USD/GBP values are normalized.
- No trial was inferred from refund guarantees or permanent free tiers.
- Dashlane's renamed Omnix packaging and Lacework-to-FortiCNAPP identity were recorded without changing catalog IDs.
- Directus pricing is intentionally flagged `requires_confirmation` due conflicting figures on the vendor's own page.
- All profiles remain `in_progress`; no claim was promoted to verified. Exact-head schema/CI and the refreshed full-catalog source audit remain required. No Main merge or Production deployment was performed.

## Next

Reconcile IDs 1091–1100 against all existing manifests and the catalog before refreshing. Preserve any already refreshed profiles and do not duplicate them.
