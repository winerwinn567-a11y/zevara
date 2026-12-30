# D1.6 official-source reconciliation — IDs 871–880 (2026-12-30)

**Review date:** 2026-12-30  
**Scope:** Ten existing global payroll/HR and customer-review profiles. IDs 871–875 were found in the 866–875 manifest; IDs 876–880 were found in the 876–885 manifest. All existing profiles were refreshed in place.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Disposition |
|---:|---|---|---|
| 871 | CloudPay | [Official midsize payroll page](https://www.cloudpay.com/solutions/global-payroll-midsize-businesses/) lists a standardized growth solution from $20/employee/month; actual offer depends on countries and headcount. Enterprise pricing is tailored. Currency code is not explicit. | Updated from generic contact page to public starting-price page; amount remains text-only. |
| 872 | Atlas HXM | [Official pricing](https://www.atlashxm.com/pricing) lists AOR at USD $199/contractor/month (monthly, cancel anytime) and EOR from USD $599/employee/month; volume pricing for larger multi-country teams. Visa/mobility is a separate add-on. | Replaced prior unknown with current USD AOR/EOR prices and separate mobility add-on. |
| 873 | HR Acuity | [Current official demo page](https://www.hracuity.com/book-a-demo/) offers a tailored demo but publishes no current numeric subscription price or standard billing unit. An older 2018-era press release contains a historical Essential Edition price, not treated as current. | Kept pricing unknown; did not promote stale historical pricing. |
| 874 | PeopleStrong | [Official pricing article](https://www.peoplestrong.com/blog/hrms-software-price-in-india/) says pricing is quote-based and tailored to organization size, modules and deployment scope; no standard public list price. | Updated to custom quote; recorded setup/migration/integration/add-on cost drivers. |
| 875 | PayFit | [Current official UK site](https://payfit.com/) describes payroll/HR and managed payroll but does not publish current numeric prices or trial terms. Earlier official FAQ described monthly per-employee billing dependent on headcount/plan. | Retained monthly subscription model but no numeric price/trial claim; current public price remains unknown. |
| 876 | REVIEWS.io | [Live pricing page](https://www.reviews.io/front/free-trial-sign-up) shows $29/$99/$299/$499 and an AUD label while also stating prices are USD. [Official support article](https://support.reviews.io/en/articles/15862829-what-s-included-in-each-reviews-io-subscription-plan) says USD $29/$79/$175/$500 and Free is Shopify-only with 25 invites. Both official sources conflict on currency and some tier prices. | Set `requires_confirmation`; numeric fields withheld, 14-day trial retained, and both sources documented separately. |
| 877 | Trustpilot Business | [Official pricing](https://business.trustpilot.com/pricing) lists FreeStart with 50 invitations/month; Plus from $319/domain/month billed annually with 12-month commitment and 14-day trial; Premium from $799/domain/month billed annually; Enterprise custom. Currency ISO is not explicit. | Refreshed contract, per-domain basis and trial; prices remain text-only pending explicit currency code. |
| 878 | Bazaarvoice | [Official FAQ](https://www.bazaarvoice.com/company/bazaarvoice-faqs/) says multiple SMB/enterprise packages are available, directs prospects to contact sales and offers a demo rather than a free subscription trial. | Kept custom quote; no public numeric rate. |
| 879 | PowerReviews | [Official product page](https://www.powerreviews.com/products/) says some offerings are priced by reviews collected. Fees and billing cycle are set in the customer's Service Order; no universal public numeric rate. | Updated to usage-based/custom quote and separated product types. |
| 880 | Okendo | [Official pricing](https://okendo.io/pricing/) prices Platform/bundles by monthly order volume, with sales consultation; Platform Scale is custom fixed annual pricing for unlimited orders. Bundles combine three products at 30% less than buying separately; individual products may be monthly or annual. | Kept custom/usage-based; no third-party Shopify app prices imported as universal platform pricing. |

## Validation and safeguards

- IDs 871–875 were already present in `pricing-2026-12-official-source-866-875-001.json`; IDs 876–880 were already present in `pricing-2026-12-official-source-876-885-001.json`.
- All ten profiles were updated in place; no new catalog IDs or profile drafts were created.
- Official evidence and review dates refreshed to 2026-12-30. No profile was promoted to verified.
- REVIEWS.io's conflicting official price/currency captures remain unresolved; numeric prices are withheld.
- CloudPay's $20 amount remains text-only because ISO currency is not explicit. Atlas HXM prices are structured as USD because the official pricing page has an explicit USD selector.
- No stale HR Acuity price or third-party Atlas/Okendo pricing estimate was imported.
- Full schema validation and exact-head CI must pass before acceptance. Source capture alone is not independent verification.
- No Main merge or Production deployment was performed.

## Next

Reconcile IDs 881–890 against all existing manifests and `features/catalog.json` before source review. Do not repeat 871–880.
