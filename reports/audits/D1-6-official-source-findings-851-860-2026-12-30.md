# D1.6 official-source reconciliation — IDs 851–860 (2026-12-30)

**Review date:** 2026-12-30  
**Scope:** Ten existing payroll, PEO and global-employment profiles. IDs 851–855 were found in the 846–855 manifest; IDs 856–860 were found in the 856–865 manifest. Existing profiles were refreshed in place.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Disposition |
|---:|---|---|---|
| 851 | Justworks | [Official pricing](https://www.justworks.com/pricing/) lists US Payroll at USD $8/employee/month + $50/month base; PEO Basic $79/employee/month; PEO Plus $124/employee/month; Global EOR $599/employee/month. Month-to-month, no long-term contract. | Reconfirmed current plan prices and base-fee distinction. |
| 852 | TriNet | [Official PEO pricing](https://www.trinet.com/peo/pricing) requires a personalized quote. It uses flat PEPM administrative fees, not a percentage of payroll; price varies by region, industry, company size and service scope. Benefits and payroll taxes are separate. | Kept custom quote; recorded pricing unit and drivers, no generic amount. |
| 853 | Paychex | [Official pricing](https://www.paychex.com/payroll/compare-payroll-solutions) says standard packages start at USD $65/month + $8/employee. Separate limited-time Flex Essentials offer for 1–9 employees is $39/month + $5/employee. Other packages quote; price varies by headcount, payroll frequency and add-ons. | Refreshed standard and promotional offer separately. |
| 854 | OnPay | [Official pricing](https://onpay.com/payroll/software/costs-pricing/) lists Payroll Essentials at USD $49 base + $6/worker/month. HR, Time Tracking and bundles have separate base/per-worker fees. No implementation/integration fees; direct-mail year-end forms $10/form. | Updated from older help article to current pricing page; first-month promotion is not classified as a free plan/trial. |
| 855 | Remote | [Official pricing](https://remote.com/pricing) lists EOR USD $599/employee/month annual; Global Payroll $19/employee/month; US PEO $99/employee/month (US bank account required); Contractor of Record $325/contractor/month. Platform included, no base fee. | Added Contractor of Record as a separate product from Contractor Management; retained existing $29 Contractor Management SKU separately. |
| 856 | Oyster | [Official US pricing](https://www.oysterhr.com/pricing) lists EOR USD $599/employee/month annual, Global Contractors USD $29/contractor/month and People Partner Services USD $300/hour. | Refreshed current prices; earlier official 30-day Global Contractors free period remains separately evidenced. |
| 857 | Multiplier | [Official pricing](https://www.usemultiplier.com/pricing?product=contractor_of_record) lists EOR Core USD $459 annual/$499 monthly, Growth $519 annual/$559 monthly, Contractor of Record $400/contractor/month annual, Contractors $40/contractor/month annual, Global Payroll $20/person/month annual; country adjustments and add-ons may apply. | Added monthly/annual price options and preserved country-specific adjustments. |
| 858 | Papaya Global | [Official pricing](https://www.papayaglobal.com/pricing/) lists EOR from USD $499/employee/month, Contractor of Record $199/contractor/month, Contractor solution $0/no monthly fee, Payroll Plus $29/employee/month and OnePay $0 platform fees. | Corrected Contractor solution from old $5 to current $0/no monthly fee; other payment/FX charges may apply. |
| 859 | Safeguard Global | [Official EOR FAQ](https://www.safeguardglobal.com/resources/faq/employer-of-record-eor-frequently-asked-questions/) confirms EOR in 187 markets; pricing remains country-specific and requires an estimate. No standard numeric fee is published in the official material reviewed. | Kept custom quote; evidence classified as official documentation. |
| 860 | WorkMotion | [Official pricing](https://workmotion.com/pricing/) lists EOR from EUR €499/USD $549/GBP £399/CHF 459 per talent/month; Direct Hiring EUR €399/USD $429/GBP £339/CHF 379; Contractor Management EUR €29/USD $31/GBP £24/CHF 28. Currency selector explicitly lists EUR, GBP, USD and CHF. | Updated all four currency options and preserved Synmatch AI's conditional $0/10% commission terms. |

## Validation and safeguards

- IDs 851–855 were already present in `pricing-2026-12-official-source-846-855-001.json`; IDs 856–860 were already present in `pricing-2026-12-official-source-856-865-001.json`.
- All ten records were updated in place; no new catalog IDs or profile drafts were created.
- Official evidence and review dates refreshed to 2026-12-30. No profile was promoted to verified.
- Product-specific prices were kept separate (Remote Contractor of Record vs Contractor Management; Papaya Contractor solution vs COR; Justworks Payroll vs PEO vs EOR).
- Multi-currency WorkMotion rates are preserved by currency selector. Country/statutory employment costs remain separate from platform management fees.
- Full schema validation and exact-head CI must pass before acceptance. Source capture alone is not independent verification.
- No Main merge or Production deployment was performed.

## Next

Reconcile IDs 861–870 against all existing manifests and `features/catalog.json` before source review. Do not repeat 851–860.
