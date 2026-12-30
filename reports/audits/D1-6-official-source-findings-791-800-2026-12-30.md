# D1.6 official-source reconciliation — IDs 791–800 (2026-12-30)

**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** Ten existing Zoho automation, forms, security, collaboration and commerce profiles. Current official US pricing routes and help pages rechecked; two existing batch files updated in place.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Duplicate and manifest reconciliation
- IDs 791–795 already existed in `pricing-2026-12-official-source-786-795-001.json`.
- IDs 796–800 already existed in `pricing-2026-12-official-source-796-805-001.json`.
- No current record for ID 799 was found in the older batch file after checking its actual contents; the current Zoho Contracts record remains in 796–805.
- No new catalog records were created. Existing profiles were updated in place only.
- Zoho US pricing routes can redirect based on locale; the US pricing route was requested explicitly and US prices were retained only where the official US source labels or context supports them.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Structured disposition |
|---:|---|---|---|
| 791 | Zoho Flow | [Official US pricing](https://www.zoho.com/flow/pricing.html?autoCC=US) confirms Free 100 tasks/month; Standard 5,000 tasks; Professional 10,000 tasks; higher tiers up to 5M. Existing USD rates: Standard $25 annual/$29 monthly; Professional $41 annual/$47 monthly. 15-day trial. | Reconfirmed task limits, pricing and 15-day trial; card requirement remains unknown. |
| 792 | Zoho Forms | [Official US pricing](https://www.zoho.com/forms/pricing.html?autoCC=US) confirms Free 3 forms/500 submissions/1 user; Basic 10,000 submissions, Standard 25,000, Professional 75,000; paid prices Basic $10 annual/$12 monthly, Standard $25/$30, Professional $50/$60, Premium $90/$110. Trial CTA exists, duration/card requirement not explicit. | Reconfirmed plan limits/prices; kept trial duration and card requirement unknown. |
| 793 | Zoho Vault | [Official US pricing](https://www.zoho.com/vault/pricing.html?autoCC=US) explicitly supports USD: Free forever; Standard $0.90 annual/$1 monthly; Professional $4.50/$5 (min 5 users); Enterprise $7.20/$8 (min 5 users); Flex custom. 15-day trial, no card. | Reconfirmed USD prices and no-card trial. |
| 794 | Zoho Mail | [Official US pricing route](https://www.zoho.com/mail/zohomail-pricing.html?autoCC=US) lists Mail Lite 5GB $1, Lite 10GB $1.25, Workplace Standard $3 annual/$4 monthly, Mail Premium $4 annual and Workplace Professional $6/$7. Free plan is limited to selected data centers/regions. 15-day trial. | Reconfirmed rates and trial; Free availability remains unknown for US. |
| 795 | Zoho Meeting | [Official pricing](https://www.zoho.com/meeting/pricing.html?autoCC=US) confirms 14-day trial with no card. Free supports 100 participants and 60-minute meetings; Standard supports 250 attendees, recording and 5GB/host; Professional adds breakout rooms, analytics, API and transcripts. Paid prices vary by host count and billing cadence. | Reconfirmed free tier/trial; kept paid numeric price null because current capture does not expose one reliable starting rate. |
| 796 | Zoho Cliq | [Official US pricing](https://www.zoho.com/cliq/pricing.html?autoCC=US) shows Free, Standard USD $18/month up to 25 users, Professional $2/user/month and Enterprise $4/user/month; annual equivalents $16.20/$1.80/$3.60. Region-specific prices differ. 15-day trial. | Reconfirmed USD tier basis and 15-day trial; do not apply US rates globally. |
| 797 | Zoho Assist | [Official US pricing](https://www.zoho.com/assist/pricing.html?autoCC=US) confirms Free; Remote Support Standard USD $10 annual/$12 monthly, Professional $15/$18, Enterprise $24/$28 per technician/month. 15-day full-featured trial, no card. | Reconfirmed USD prices and no-card trial. |
| 798 | Zoho Bookings | [Official US pricing](https://www.zoho.com/bookings/pricing.html?autoCC=US) confirms Free for one user; Basic USD $6 annual/$8 monthly; Premium $9/$12 and three workspaces. 15-day trial, no card. | Reconfirmed free tier, prices and trial. |
| 799 | Zoho Contracts | [Official US pricing](https://www.zoho.com/contracts/pricing.html?autoCC=US) confirms Free up to 3 users; Standard USD $25 annual/$30 monthly; Professional $40/$48; Premium $50/$60. Lite User licenses $5/$10/$15 depending on primary plan. 15-day trial, no card. | Corrected freeTrial from unknown to yes and added 15-day no-card trial. |
| 800 | Zoho Commerce | [Official US pricing](https://www.zoho.com/commerce/pricing.html?autoCC=US) confirms Standard USD $15 annual/$19 monthly; Professional $49/$59; Premium $79/$99; Plus $129/$159 per organization/month. 14-day trial, no card; paid plans include 0% transaction fee. | Reconfirmed US plan ladder and no-card trial. |

## Batch disposition
- IDs 791–800: 10/10 existing records reconciled; no duplicate catalog records created.
- All ten profiles remain `in_progress`; this is official-source context review, not independent verification.
- Full-catalog queue rebuild/persistence was not run in this pass. The 2026-12-29 queue snapshot may be stale; do not claim it is refreshed.
- No Main merge, Production deployment or public verified promotion.

## Next
Reconcile IDs 801–810 against the existing 796–805 and 806–815 batch manifests and all older batch files before source work. Search each catalogId globally before creating or updating; do not assume the numbered batch file contains every ID.
