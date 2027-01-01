# D1.6 conflict-queue cleanup — low-signal profiles (IDs 143, 147, 148, 171, 177, 219, 262, 263)

**Audit date:** 2026-12-27 local / 2026-12-26 UTC evidence date  
**Scope:** Eight remaining conflict-queue records representing three candidate claim signals. These profiles had zero or very few signals but material pricing-model or plan-scope gaps.

| ID | Product | Current official facts reconciled | Remaining caveat |
|---:|---|---|---|
| 143 | signNow | Business $20 monthly/$8 annual; Business Premium $30/$15; Enterprise $50/$30 per user/month; Site License $1.50/invite; 100 invites/user/year; 7-day trial. | Dollar ISO code and trial card requirement not stated; numeric fields remain held. |
| 147 | Pabbly Connect | Free 100 tasks/month; Standard USD 19/month or INR 1,799/month (3-year equivalents USD 14/INR 1,138); Unlimited USD 79 or INR 7,499 (3-year equivalents USD 59/INR 4,999); custom above 7M tasks. | Lifetime offers are separate one-time deals; monthly plans do not include team-member access. |
| 148 | IFTTT | Current domain is ifttt.ai: Free 1K credits, Starter $4.99/month/$41.88 year, Pro $7.99/$65.88, Pro+ $19.99/$167.88; all plans now unlimited Applets; Team is coming soon. | Replaces old 2/20-Applet limits; App Store/local currency billing may differ. |
| 171 | Synthesia | Basic Free, Starter USD 19/month or $168/year, Pro $89/$708, Team $99/$948, Enterprise custom; Personal is maintenance mode; holiday promo expired Dec 21. | Survey response allowance still conflicts across official sources; no UK/CA/AU price extrapolation. |
| 177 | Fireflies.ai | Free 20 AI credits; Pro $10 annual/$18 monthly, Business $19/$29, Enterprise $39 annual per seat. AI credits are one-time plan grants, with separate top-up packs. | Dollar ISO code not explicit; no separate paid trial stated. |
| 219 | Customer.io | Flex free-to-start with 250 profiles; Essentials from $100/month for 5K profiles; Premium from $1,000/month; Enterprise custom; active-profile and message usage billed separately. | Dollar ISO code not explicit; volume-based charges require selected profile/message quantities. |
| 262 | Payoneer | No monthly subscription; USD 29.95 annual account fee may apply below USD 6,000 received in 12 months; receiving, withdrawal and FX fees vary by country/corridor. | Not a universal price list; country-specific fee schedule must be applied. |
| 263 | Mercury | Free $0; Plus $35/month or $29.90 annual equivalent; Pro $350/month or $299 annual equivalent; Enterprise custom; 30-day paid-plan trial. | Card requirement not stated; US business-banking eligibility and partner-bank terms apply. |

## Scope accounting

- Profiles refreshed: 8/59 conflict queue.
- Candidate signals represented: 3; focus was on closing zero-signal plan/fee model gaps, not repeating discovery.
- Pabbly and IFTTT pricing structures were normalized with regional/annual options; IFTTT's old applet caps were replaced by current credit allowances.
- No profile was marked independently verified.

## Validation

Automated validation passed on data commit `b66b9852914f1b30b535065908e187415b7fba54`:
- Catalog foundation run `52002086326` passed.
- BENITEZH push regression run `52002086275` passed.
- Zevara source regression run `52002092047` passed.
- BENITEZH PR regression run `52002092057` passed.

Test metrics were updated to measured output after adding Pabbly regional price options, IFTTT annual prices and credit allowances. No assertions were removed or weakened. Vercel Preview remains READY on older commit `34f8ea6a6438f51314d27adcf0b7be0ece040739`; no Preview was returned for `b66b985...`. Production/Main unchanged.
