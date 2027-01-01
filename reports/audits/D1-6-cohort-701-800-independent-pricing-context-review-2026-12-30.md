# D1.6 cohort 701–800 — independent pricing context review
**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** 100 catalog profiles (IDs 701–800), 438 extracted candidate signals, queue-state reconciliation, and 16 current official-source cross-checks with 16 existing profile updates.  
**Gate:** profile evidence updated in existing records; no candidate claim promoted to independently verified.

## Cohort inventory
- 100/100 catalog IDs mapped to existing profile records. Most use 10-ID batch files; IDs 773 and 789 are held in older shared batch files.
- 438 candidate signals: 156 price, 143 billing-interval, 59 usage-limit, 33 free-trial, 32 custom-quote and 15 free-plan.
- Queue states: 57 `candidate_signals_needs_review`; 16 `no_reachable_source`; 11 `pricing_page_reachable_no_signals`; 5 `homepage_only_needs_pricing_source`; 4 `profile_evidence_matched_pending_independent_review`; 7 `requires_confirmation`.
- Many records already had 2026-12-29 live-review evidence. Those checks were not repeated; this pass targeted source gaps, changed product pages and new public commercial details.
- Queue snapshot is dated 2026-12-29 and remains a triage worklist, not verified pricing data.

## Current official-source checks and profile updates

| ID | Vendor | Current official-source findings | Profile disposition |
|---:|---|---|---|
| 702 | Phreesia | [Pricing](https://www.phreesia.com/pricing/): full access to every Phreesia Intake product is offered at no cost through May 31, 2027. The same page says standard pricing begins May 1, 2027. After the offer, price is customized to organization size, workflows and selected products; no per-message fees. | Updated existing profile. The May 1 standard-price date overlaps the May 31 free-end date; status `requires_confirmation`. This is a temporary promotion, not a permanent Free plan. |
| 708 | DrFirst | [Price Transparency](https://drfirst.com/price-transparency) is a patient-specific prescription-benefit product integrated into EHR prescribing workflows; it is not a subscription pricing page. No software rate card is disclosed there. | Clarified that the URL is product functionality, not SaaS price transparency. Quote/unknown status retained. |
| 711 | Abridge | [Official site](https://www.abridge.com/) positions the platform as enterprise clinical AI for health systems, payers and life sciences, with Contact Us as the sales path. No current public rate card or standard trial is published. | Refreshed official evidence; no numeric price or permanent free tier inferred. |
| 712 | Suki | [Official site](https://www.suki.ai/) is sales/demo-led for the clinical assistant; no public numeric price, permanent free plan or self-serve trial terms are disclosed. Third-party $299/$399 estimates were not used. | Refreshed official evidence; third-party estimates excluded. |
| 713 | ServiceTitan | [Packages](https://www.servicetitan.com/pricing-page-1): Starter, Essentials and The Works use per-technician pricing; every tier routes to Request Pricing. No numeric per-technician rate is public. | Updated package feature scope and per-technician basis; free/trial remains unknown. |
| 721 | Simpro | [Pricing](https://www.simprogroup.com/pricing): tailored quote based on office/field team size and add-ons; monthly or annual billing; initial setup fee varies with onboarding, training, migration and customization. | Updated quote model, billing choices and setup-fee disclosure. |
| 731 | Raken | [Request Pricing](https://www.rakenapp.com/request-pricing): Performance plan uses a personalized quote and one predictable price; no counting sheets, users or pictures. Unlimited projects/reports, free collaborators, support and onboarding. | Updated quote basis and included services; no numeric rate inferred. Current page does not restate trial duration. |
| 734 | Rent Manager | [Pricing bundles](https://www.rentmanager.com/pricing/): Basic, Plus and Premium; Basic is designed for portfolios up to 100 units. Public page describes feature differences but no numeric prices. | Replaced unknown model with quote-based tiers; trial/free status remains unknown. |
| 741 | Litify | [Vendor contact](https://www.litify.com/contact) is demo-led and has no public vendor rate card. [Salesforce AppExchange](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N3A00000DvNozUAF) separately displays a starting amount of $200/user/month, but currency code and contract terms are not explicit. | Added the AppExchange figure as a channel-specific signal only; status `requires_confirmation`, not a universal vendor price. |
| 752 | Exterro | [Vendor contact](https://www.exterro.com/about/contact-us) is demo-led and publishes no universal rate card. [AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-xi36j4kzmpddq) lists a specific Exterro Review 12-month contract at $43,400 for unlimited review licenses up to 500GB; AWS infrastructure costs may apply. | Added as a product/channel-specific contract signal; broad Exterro platform remains `requires_confirmation`. Currency code not explicit in the captured marketplace page. |
| 756 | Zywave | [Sales Cloud](https://www.zywave.com/sales-cloud/) lists marketing automation, CPQ and agency-management product families, but no public pricing or explicit billing model. | Refreshed evidence; price and commercial model remain unknown. |
| 757 | Applied Systems | [Applied Epic](https://rebrand.appliedsystems.com/en-us/platform/applied-epic/) is positioned for established multi-line agencies and routes buyers to an Applied specialist. No public numeric price or trial terms. | Refreshed quote-led evidence; no numeric price inferred. |
| 759 | Guidewire | [PricingCenter](https://www.guidewire.com/en/products/core-products/insurancesuite/pricingcenter-insurance-pricing-software) is described as cloud-native SaaS with subscription pricing, but no numeric rate is public. PricingCenter is one InsuranceSuite product, not the whole suite. | Refreshed source; kept broad InsuranceSuite quote model and product scope distinct. |
| 767 | NCR Voyix | [Aloha POS](https://www.ncr.com/platform/restaurant-applications/ordering-fulfillment/point-of-sale): pricing varies by deployment requirements, locations, capabilities and services; contact NCR Voyix for a tailored quote. | Refreshed quote-only pricing. |
| 772 | Restaurant365 | [Pricing](https://www.restaurant365.com/pricing/): Accounting Essentials $258/location/month; Accounting Pro $399/location/month. Payroll is per location plus per employee/month. Payroll Essentials implementation is a separate $500 fee. The page uses dollar signs without explicit ISO currency code. | Updated existing profile with per-location amounts, payroll exception and implementation fee; currency code remains null. |
| 782 | OpenTable for Restaurants | [Current plans](https://www.opentable.com/restaurant-solutions/plans/): Core $299/month and Pro $499/month, each with $1/network cover; prepaid experiences/ticketing 2% fee; standard one-year auto-renew contract with 30-day notice. A separate US-only page variant shows Basic $149/month, $1.50/cover after 30 days and website reservations $0.25/cover or $49/month flat; current main page omits Basic. | Updated Core/Pro and fees; Basic remains `requires_confirmation`. Dollar symbol not ISO-coded. The Basic 30-day cover-fee waiver is not a free product trial. |

## Cross-cutting risks
1. **Temporary promotion vs permanent Free:** Phreesia's free Intake offer is time-limited; its standard-price start date conflicts with the published offer end.
2. **Product page vs pricing page:** DrFirst's Price Transparency URL describes prescription benefit information, not software subscription price.
3. **Channel-specific marketplace rates:** Litify's AppExchange amount and Exterro Review's AWS Marketplace contract are not universal vendor list prices.
4. **Product scope:** Guidewire PricingCenter is one InsuranceSuite product; Exterro Review is one eDiscovery SKU; Restaurant365's $258/$399 prices apply only to Accounting packages.
5. **Per-technician/per-location/cover pricing:** ServiceTitan is per technician; Restaurant365 is per location (Payroll adds per employee); OpenTable combines monthly subscription and network-cover fees.
6. **Trial vs fee waiver:** OpenTable's 30-day Basic cover-fee waiver is not a product trial.
7. **No public price:** Abridge, Suki, Simpro, Raken, Rent Manager, Zywave, Applied Epic, NCR Voyix and others require quotes; no unsupported amount was inserted.

## Not re-written in this pass
- IDs 701, 703–707, 709–710, 714–720, 722–730, 732–733, 735–740, 742–751, 753–755, 758, 760–766, 768–771, 773–781, 783–800 were not re-scraped where 2026-12-29 live-review evidence or earlier official-source records already exist. The queue still shows candidate claims requiring independent claim-level review; no claim is verified solely by the presence of a recent evidence record.

## Disposition
- 16 existing profile records updated with official-source evidence; no new catalog profile files created.
- No candidate claim promoted to `verified`.
- No Main merge or Production deployment.
- Refresh the full-catalog queue on an authorized push/audit run before further profile selection; the PR-event workflow skips live source audit/queue persistence.
- Keep PR #208 Draft until independent claim review, profile-contract validation, catalog tests and mobile/desktop QA pass.
