# D1.6 official-source reconciliation — IDs 861–870 (2026-12-30)

**Review date:** 2026-12-30  
**Scope:** Ten existing benefits administration, HR and payroll profiles. IDs 861–865 were found in the 856–865 manifest; IDs 866–870 were found in the 866–875 manifest. Existing records were refreshed in place.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Disposition |
|---:|---|---|---|
| 861 | G-P | [Official pricing](https://www.globalization-partners.com/pricing/) lists EOR from USD $599/employee/month, Contractor from USD $39/contractor/month (only in months an invoice is paid), and G-P Gia from USD $500/seat/month. Gia offers a 14-day trial; volume discounts/negotiated rates may apply. | Refreshed product-specific rates and retained the Gia-only trial distinction. |
| 862 | Benefitfocus | [Official sales page](https://www.benefitfocus.com/contact/sales) directs prospects to sales/demo; no numeric subscription or standard plan price is published. | Kept custom quote and demo-only status. |
| 863 | Employee Navigator | [Official pricing portal](https://identity.employeenavigator.com/pricing/) lists Enhanced, Enhanced Plus, Elite and Platinum; core tier pricing is quote-based. 834 EDI feeds are USD $0.45 PEPM for Enhanced Plus/Elite and free on Platinum. | Kept core subscription quote-based; refreshed EDI add-on pricing separately. |
| 864 | Ease | [Official pricing](https://www.ease.com/pricing/) sets Pro (up to 2,000 employees/3 agency users), Agency (unlimited employees/6 users) and Enterprise (unlimited employees/10 users) as quote-based subscription tiers, not PEPM. Add-ons: Modernize USD $1 broker PEPM + $2 employer PEPM; ACA USD $6 per employee/form/year; payroll integration typically USD $0–$1.50 PEPM. | Kept core subscription quote-based; recorded add-on meters separately. |
| 865 | BerniePortal | [Official pricing](https://www.bernieportal.com/pricing/) lists Starter Edition at USD $5/employee/month + $25 monthly base fee. HR Upgrades are quoted separately per user. Free self-guided tour/demo is not a free subscription trial. | Reconfirmed Starter price and upgrade quote model; kept demo separate from trial. |
| 866 | Businessolver | [Official site](https://businessolver.com/) promotes Benefitsolver and demo/contact; no numeric subscription price or billing unit is published. | Changed pricing from unknown to custom quote; no numeric amount inferred. |
| 867 | bswift | [Official platform page](https://www.bswift.com/benefits-administration-platform/) describes Simplify and Unlimited configurations and directs visitors to get in touch; no public price or billing unit is listed. | Kept pricing unknown; contact CTA alone is not treated as a verified quote policy. |
| 868 | WEX | [Official RFP page](https://www.wexinc.com/products/employee-benefits/rfp/) invites employers/brokers to request proposals for benefits accounts, benefits administration and COBRA; scope form captures organization size and benefits population. No standard rate is public. | Kept custom quote and documented quote inputs. |
| 869 | Paycor | [Official small-business pricing](https://www.paycor.com/plans-pricing/small-business/) lists Basic $99/month + $5/employee; Essential $149 + $6; Complete $199 + $7; HCM $199 + $12. Dollar symbols are not ISO-normalized. Limited-time payroll-free/setup-waiver and 50%-off offers are promotions, not free plans. | Refreshed plan ladder and kept all amounts text-only until currency code is explicit. |
| 870 | Paycom | [Official pricing](https://www.paycom.com/pricing/) says quotes are customized to workforce size and selected tools; one-time implementation fee is included, ongoing dedicated-specialist support is at no extra cost. | Kept custom quote; support is not misrepresented as a free software plan. |

## Validation and safeguards

- IDs 861–865 were already present in `pricing-2026-12-official-source-856-865-001.json`; IDs 866–870 were already present in `pricing-2026-12-official-source-866-875-001.json`.
- All ten records were updated in place; no new catalog IDs or profile drafts were created.
- Official evidence and review dates refreshed to 2026-12-30. No profile was promoted to verified.
- Core subscriptions and add-ons remain distinct (Employee Navigator EDI, Ease Modernize/ACA, BerniePortal HR upgrades).
- Paycor dollar-symbol amounts remain text-only; limited-time offers are not generalized into free-plan claims.
- Full schema validation and exact-head CI must pass before acceptance. Source capture alone is not independent verification.
- No Main merge or Production deployment was performed.

## Next

Reconcile IDs 871–880 against all existing manifests and `features/catalog.json` before source review. Do not repeat 861–870.
