# D1.6 official-source reconciliation — IDs 991–1000 (2026-12-31)

**Review date:** 2026-12-31  
**Scope:** Ten existing collaboration, office, file-storage and productivity products. All ten IDs were already present in the two existing manifest files; records were updated in place, not duplicated.

## Reconciliation
- IDs 991–995 are in `pricing-2026-12-official-source-986-995-001.json`.
- IDs 996–1000 are in `pricing-2026-12-official-source-996-1005-001.json`.
- Canonical catalog names: 991 Sciwheel; 992 Microsoft Loop; 993 Dropbox Paper; 994 ONLYOFFICE; 995 Collabora Online; 996 Nextcloud Office; 997 CryptPad; 998 Proton Drive; 999 Box; 1000 Google Workspace.
- No new profile JSON records were created.

## Official-source findings

| ID | Product | Official-source finding | Structured disposition |
|---:|---|---|---|
| 991 | Lean Library Workspace (formerly Sciwheel) | [Official pricing](https://sciwheel.com/pricing): Starter free, up to 3 projects; Premium $6.99/month; Institution/Lab Group custom. The current official page and footer use Lean Library Workspace/Lean Library branding. | Updated identity from Sciwheel to Lean Library Workspace and retained Sciwheel as formerly known as. Price symbol remains text-only because ISO currency is not explicit. |
| 992 | Microsoft Loop | [Microsoft Loop access guidance](https://support.microsoft.com/en-us/loop/loop-access-via-microsoft-365-subscriptions) says the app is available to personal and work/school accounts; full features need OneDrive/SharePoint licensing and Copilot in Loop requires Microsoft 365 Copilot. [Microsoft 365 plans](https://www.microsoft.com/en-us/microsoft-365/business/microsoft-365-plans-and-pricing) include Loop in business bundles. | Kept Loop's own price null; Microsoft 365 plan amounts are not copied as standalone Loop prices. |
| 993 | Dropbox Paper | [Dropbox Help FAQ](https://help.dropbox.com/organize/dropbox-paper-faqs): Paper is free with any Dropbox account; unlimited Paper docs, each uses less than 100 bytes. | Reclassified Paper as free; Dropbox storage plan prices remain excluded from Paper-specific pricing. |
| 994 | ONLYOFFICE | [Official pricing](https://www.onlyoffice.com/pricing): Cloud Startup is free (up to 3 admins, unlimited users/guests, 12 rooms, 2 GB). Self-hosted Home $149/server/year; Enterprise from $33/connection/year (50+); Developer from 250 connections and quote-led. Paid editions show 30-day trial CTAs. | Added separate cloud and self-hosted plans. Paid amounts remain text-only because currency code is not explicit; 30-day trial scoped to paid editions. |
| 995 | Collabora Online | [Official subscriptions](https://www.collaboraoffice.com/subscriptions/) lists free CODE for home/testing/startups, Business for up to 99 users, Enterprise for 100+ users. Official FAQ says supported subscriptions are annual and priced by number of users; CODE has no SLA or long-term support. | Separated unsupported free CODE from supported Business/Enterprise; paid dollar-symbol amounts remain text-only. |
| 996 | Nextcloud Office | [Current Nextcloud Office page](https://nextcloud.com/office/) identifies Nextcloud Office powered by Euro-Office; current admin documentation says production requires a dedicated Euro-Office Document Server. It is open-source and available alongside Collabora Online. Enterprise support is separately scoped; no standalone Office price published. | Updated product architecture and corrected old Collabora-powered description. No standalone Office price inferred. |
| 997 | CryptPad | [Official pricing](https://cryptpad.org/pricing/): free public instance and self-hosting; CryptPad.fr €5–€100/month; managed own instance from €1.5K/year. Enterprise Mini €3,000/year (50 users/100 GB), Small €6,000/year (250/200 GB), Medium €12,500/year (500/500 GB), Large €25,000/year (1,000/1 TB); education/nonprofits 50% off. | Refreshed existing EUR tiers and deployment distinctions. |
| 998 | Proton Drive | [USD-specific pricing](https://proton.me/drive/pricing?currency=USD): Free 5 GB; Drive Plus 200 GB $4.99/month, current annual offer $3.99/month equivalent ($47.88 first 12 months). Proton Unlimited/Duo/Family are bundles with other Proton products. 30-day money-back guarantee is not a trial. | Reconfirmed USD; added separate monthly and annual Drive Plus options; bundle prices are not treated as Drive-only. |
| 999 | Box | [Official pricing](https://www.box.com/pricing): Individual free 10 GB; paid Personal Pro and Business tiers; business plans require minimum 3 users. Pricing page localizes displayed currencies (retrieval surfaced A$ and ¥ in separate locale contexts). Trial CTAs exist for paid business plans but duration/card terms were not in the captured page. | Kept paid numeric amounts and currency null rather than treating one localized amount as a global rate. Trial duration remains unknown. |
| 1000 | Google Workspace | [US official pricing](https://workspace.google.com/pricing?hl=en_US) explicitly states USD: Starter $7/user/month with annual commitment or $8.40 flexible; Standard $14 or $16.80; Plus $22 or $26.40. Both are billed monthly; annual fixed-term commitment saves 16%. Enterprise custom. 14-day trial. | USD normalized; added Enterprise custom and 14-day trial. Excluded future-dated promotional prices. |

## Validation and safeguards
- New evidence IDs `official-pricing-refresh-{991..1000}-2026-12-31` were added to existing records and linked to plan records.
- ID 991's branding change is recorded without changing its catalog ID/slug.
- ID 992 Microsoft 365 bundle prices are not attributed to Loop.
- ID 996 now reflects the current Euro-Office architecture; old Collabora-powered product description is not carried forward.
- ID 999 localized pricing is deliberately not normalized into a global currency.
- All profiles remain `in_progress`; no claim promoted to verified. Exact-head schema/CI checks remain required. No merge to Main or Production deployment performed.

## Next
Reconcile IDs 1001–1010 against every existing manifest and `features/catalog.json` before review. Do not create duplicates or assume the next ten IDs are missing.
