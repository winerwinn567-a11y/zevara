# D1.6 official-source reconciliation — IDs 751–760 (2026-12-30)

**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** Ten existing eDiscovery, legal research and insurance agency software profiles. Current official pricing, product and support pages rechecked; two existing batch files updated.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Duplicate and manifest reconciliation
- IDs 751–755 already existed in `pricing-2026-12-official-source-746-755-001.json`.
- IDs 756–760 already existed in `pricing-2026-12-official-source-756-765-001.json`.
- IDs 752, 756, 757 and 759 already had current official evidence dated 2026-12-30; no duplicate evidence was added for them.
- No new catalog records were created. Existing profiles were updated in place only.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Structured disposition |
|---:|---|---|---|
| 751 | Logikcull | [Official pricing](https://www.logikcull.com/pricing) offers monthly no-commit Pay As You Go billed by stored data with a 10 GB minimum; annual storage- or matter-based subscription; and annual Corporate Suite (discovery, legal hold, collection from 31+ sources). Each Pay As You Go account includes a sample matter with no commitment; a card is added only when uploading customer data. Corporate Suite promotion runs through Dec 31, 2026; no public numeric rate. | Reconfirmed sample-matter trial/no-card scope; no fixed trial duration or numeric price inferred. |
| 752 | Exterro | [Official contact](https://www.exterro.com/about/contact-us) remains demo/sales-led with no general rate card. AWS Marketplace separately lists Exterro Review at $43,400/12 months for unlimited review licenses up to 500 GB; additional AWS infrastructure costs may apply. | Keep requires_confirmation; Marketplace amount is product/channel-specific, not universal Exterro platform price. |
| 753 | Reveal | [Official product page](https://www.revealdata.com/product/reveal) describes enterprise eDiscovery/investigations and routes buyers to demos; no numeric price, free plan or standard trial. Product family includes Reveal Enterprise, Reveal AI, Reveal Hold, Onna and Logikcull. | Set sales-led custom quote; keep product families distinct. |
| 754 | Westlaw | [Official Advantage pricing](https://sales.legalsolutions.thomsonreuters.com/en-us/products/westlaw-advantage/plans-pricing) shows $256.75/month single-circuit or $399.75 all-state/federal; 2-year savings 12%, 3-year 18%; online price for new firms up to 10 attorneys. Another official Westlaw page lists different Advantage/Edge/Edge+AI starting prices. | Keep requires_confirmation; preserve jurisdiction/plan/billing conflict, currency null. |
| 755 | vLex | [Official subscription help](https://knowledge.vlex.com/en/support-1/account-management/your-subscriptions) confirms three days of full access, then restricted vLex Open if no paid subscription. Individual subscription availability and price vary by country/content; organization/consortium plans are quote-based. | Structured 3-day trial and restricted free tier; no universal paid price or card requirement inferred. |
| 756 | Zywave | [Official Sales Cloud](https://www.zywave.com/sales-cloud/) lists lead generation/marketing, quoting/proposals (CPQ) and agency management; no numeric price, billing basis, free plan or trial. | Existing 30-Dec evidence retained; no price inferred. |
| 757 | Applied Systems | [Official Applied Epic page](https://rebrand.appliedsystems.com/en-us/platform/applied-epic/) targets established multi-line agencies (typically 10–500+ staff) and directs prospects to specialist consultation; implementation depends on book size, lines and data conversion. No public price/trial. | Existing 30-Dec evidence retained; custom quote. |
| 758 | Vertafore | [Official site](https://www.vertafore.com/) describes insurance agency management/distribution software and routes prospects to consultation/sales; no public numeric rate or standard trial. Third-party directory prices are not vendor evidence. | Keep custom quote; exclude third-party price estimates. |
| 759 | Guidewire | [Official PricingCenter page](https://www.guidewire.com/en/products/core-products/insurancesuite/pricingcenter-insurance-pricing-software) describes cloud-native SaaS subscription pricing but publishes no numeric rate or standard trial. PricingCenter is a specific InsuranceSuite product, not the entire PolicyCenter/ClaimCenter/BillingCenter suite. | Existing 30-Dec evidence retained; quote-based, product scope kept distinct. |
| 760 | EZLynx | [Official pricing FAQ](https://www.ezlynx.com/why-ezlynx/pricing/) says pricing depends on agency user count and selected products/features; network membership may provide a discount. Free-trial CTA exists but no duration/card requirement; no public numeric rate. | Reconfirmed per-seat/custom pricing and trial availability; no duration or amount inferred. |

## Batch disposition
- IDs 751–760: 10/10 existing records reconciled; no duplicate records created.
- IDs 752, 756, 757 and 759 already had current evidence; IDs 751, 753–755, 758 and 760 received refreshed official evidence in the two existing JSON batch files.
- All ten profiles remain `in_progress`; this is official-source context review, not independent verification.
- Full-catalog queue rebuild/persistence was not run in this pass. The 2026-12-29 queue snapshot may be stale; do not claim it is refreshed.
- No Main merge, Production deployment or public verified promotion.

## Next
Reconcile IDs 761–770 against the existing 756–765 and 766–775 batch manifests and prior reports before any source pass. Do not recreate IDs 761–765 already present in the 756–765 batch.
