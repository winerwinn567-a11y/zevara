# D1.6 official-source reconciliation — IDs 771–780 (2026-12-30)

**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** Ten existing restaurant operations, inventory and workforce scheduling profiles. Current official vendor pricing pages rechecked; three existing batch files updated in place.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Duplicate and manifest reconciliation
- IDs 771, 772, 774 and 775 already existed in `pricing-2026-12-official-source-766-775-001.json`.
- ID 773 (MarginEdge) was already stored in the earlier `pricing-2026-12-official-source-004.json`; it was not recreated in the later 766–775 batch.
- IDs 776–780 already existed in `pricing-2026-12-official-source-776-785-001.json`.
- No new catalog records were created. Existing profiles were updated in place only.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Structured disposition |
|---:|---|---|---|
| 771 | 7shifts | [Official pricing](https://www.7shifts.com/pricing/) confirms Comp free (single location, up to 15 employees); Essentials $44.99 monthly/$39.99 annual-billed; Pro $89.99/$79.99; Premium $149.99/$134.99 per location. 14-day Pro trial, no card; after trial users may remain on Comp. | Reconfirmed per-location plans, employee caps and no-card trial. |
| 772 | Restaurant365 | [Official pricing](https://www.restaurant365.com/pricing/) remains demo/quote-led by location count, products, POS, inventory, accounting, payroll and integrations; no public numeric rate. | Existing 30-Dec evidence retained; custom quote. |
| 773 | MarginEdge | [Official pricing](https://www.marginedge.com/pricing/) explicitly USD: Core Platform $350/location/month or $315 annual-billed; Liquor Smart Scale $150/$135; SmartPrep $95/$85.50. MarginEdge Card is free for US customers; onboarding/tax and Toast API pass-through may apply. | Reconfirmed USD and separated add-ons/third-party pass-through charges. |
| 774 | MarketMan | [Official pricing](https://www.marketman.com/pricing-for-restaurant-inventory-management-system) lists Starter $249/location/month, Growth $299, Enterprise from $449. API add-on $25/$59/$99/$199 by location band; Commissary $499 standalone or $749 External Unlimited. | Reconfirmed per-location pricing and separate API/Commissary add-ons; currency code not explicit. |
| 775 | Craftable | [Official announcement](https://craftable.com/news-room/craftable-ap-automation-99-a-store) dated Dec 8, 2026 offers AP Automation standalone at $99/store/month introductory ($149 list), unlimited invoices. Full back-office platform remains custom quote. | Reconfirmed introductory/list price as text; no trial/free plan inferred. |
| 776 | Deputy | [Official US pricing](https://www.deputy.com/pricing?country_code=US) explicitly USD: Lite $5, Core $6.50, Pro $9/user/month; annual saves 10%. Monthly minimum invoice USD $30. Add-ons: Payroll $8/user + $49 base; HR $2, Messaging+ $1.95, Analytics+ $1.50. Main plans retain prior official 31-day trial evidence; add-ons have separate 30-day trials. | Reconfirmed current price and add-ons; preserved existing main-plan trial evidence and separated add-on trials. |
| 777 | When I Work | [Official pricing](https://wheniwork.com/pricing) lists Essentials $2.50/user/month, Pro $5 and Premium $8; multi-location starts $5; Enterprise tailored. Month-to-month or annual billing, no contract; 14-day full-access trial without card. | Reconfirmed prices and no-card trial; currency remains unnormalized. |
| 778 | Homebase | [Official pricing](https://www.joinhomebase.com/pricing) confirms Basic $0/location/month (one location, up to 10 employees), Essentials $30, Plus $70 (currently $0 for six months with Payroll), All-in-One $120. All-in-One 14-day trial/no card; payroll and other add-ons separate. | Updated prior rates and captured current conditional Plus promotion and trial. |
| 779 | Sling | [Official pricing](https://getsling.com/pricing/) explicitly USD: Free up to 30 users; Premium $1.70/user/month annual or $2 monthly; Business $3.40 annual or $4 monthly. 15-day trial; after trial may remain on Free; no contracts/base fees. | Reconfirmed free tier, USD rates and 15-day trial. |
| 780 | Connecteam | [Official Operations pricing](https://connecteam.com/pricing/?hub=operations) explicitly USD: Small Business free up to 10 users; Basic $29 annual/$35 monthly, Advanced $49/$59, Expert $99/$119 for first 30 users. 14-day trial/no card; other hubs/additional-user rates differ. | Reconfirmed Operations Hub rates and separated other hubs. |

## Batch disposition
- IDs 771–780: 10/10 existing records reconciled; no duplicate records created.
- ID 773 remained in its earlier batch file; all other records stayed in their existing batch manifests.
- All ten profiles remain `in_progress`; this is official-source context review, not independent verification.
- Full-catalog queue rebuild/persistence was not run in this pass. The 2026-12-29 queue snapshot may be stale; do not claim it is refreshed.
- No Main merge, Production deployment or public verified promotion.

## Next
Reconcile IDs 781–790 against the existing 776–785 and 786–795 batch manifests and prior reports before any source pass. Do not recreate IDs 781–785 already present in the 776–785 batch.
