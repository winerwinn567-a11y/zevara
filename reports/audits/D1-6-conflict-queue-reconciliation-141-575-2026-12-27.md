# D1.6 conflict queue reconciliation — selected IDs 141, 146, 151, 195, 222, 248, 253, 287, 290, 298, 342, 358, 424, 575

**Audit date:** 2026-12-27 local / 2026-12-26 UTC evidence date  
**Scope:** 14 conflict-queue profiles representing 100 candidate signals. Thirteen were updated from official pages; Webex was held because its official pricing URL was inaccessible to the reader.

| ID | Product | Current official-source finding | Disposition |
|---:|---|---|---|
| 141 | Lemon Squeezy | Ecommerce payment processing has no monthly charge or trial: 5% + USD 0.50/transaction; extra +1.5% international, +1.5% PayPal, +0.5% subscription; payout and marketing fees separate. | Email Marketing Free entry marked unknown; it is not part of the ecommerce pricing page. Overall remains `requires_confirmation` pending product-scope separation. |
| 146 | Tray.ai | Free $0/no time limit, one workspace, one-time $100 credit; Pro $500/month with $100 recurring usage; Team from $2,000/month with $250 recurring usage; Enterprise custom. No per-seat fee. | `requires_confirmation`: dollar ISO code not explicit; numeric price fields remain null. |
| 151 | Surfer SEO | Discovery $49/month billed yearly; Standard annual equivalent $99, Pro $182, Peace of Mind $299; first-year promotional annual equivalents $83.16/$152.88/$251.16. Separate AI Visibility offer; 7-day Pro trial. | Current plan pricing refreshed; promotion separated from renewal rates. |
| 195 | Webex | US pricing URL could not be accessed during this check. Existing captured US figures remain unchanged. | Held; no current pricing claim added. |
| 222 | Campaign Monitor | Contact-count calculator; Lite 2,500 sends/month, Essentials/Premier unlimited; USD page, 10% annual discount; 30-day trial capped at 500 contacts/500 sends. | `requires_confirmation`: dynamic calculator did not expose a stable price in page capture. |
| 248 | 360Learning | Team USD-display $8/active user/month up to 100 users; Business/Enterprise custom; no minimum user count; 30-day trial. | `requires_confirmation`: currency ISO not explicit; keep numeric fields null. |
| 253 | LearnWorlds | Starter $49 monthly/$44 annual, Pro Trainer $99/$79, Learning Center $299/$249; 30-day trial. Temporary 15% monthly discount and 10x AI credits through Dec 31, 2026 are not standard prices. | `requires_confirmation`: currency ISO not explicit; numeric fields remain null. |
| 287 | Ecwid | Effective March 2, 2026: Starter USD $5/month annual; Venture $35 monthly/$29 annual; Business $65/$49; Unlimited $149/$119. Billing currencies vary by country. | Current prices and billing options refreshed. |
| 290 | commercetools | Current order-based pricing, not GMV-based; packages/add-ons customized; no public numeric price or free tier. | Custom quote retained; no invented starting price. |
| 298 | Yotpo Reviews | Official page still conflicts internally: cards show Starter $89 and Pro $169/month, FAQ says Starter from $15 and Pro from $119; Free up to 50 orders appears only in FAQ. | `requires_confirmation`; keep prices and Free availability held. |
| 342 | Glide Classic | Classic is no longer available to new customers; existing Business starts $199/month billed yearly, 30 users, $5/additional user, 5K updates/month, $0.02/update, 100K rows/500 GB. GlideOS is separate. | Legacy Classic scope retained; do not mix GlideOS pricing. |
| 358 | Udio | Standard USD $10/month (2,400 credits), Pro $30/month (6,000 credits); one-time 7-day Standard trial per creator, no Pro trial. UMG transition disables audio/video/stem downloads. | `requires_confirmation`: do not promise downloads or assume new signups can subscribe while transition is active. |
| 424 | Nuclino | Free 50 items/3 canvases/2 GB; Starter unlimited items/canvases, publishing, 10 GB/user; Business adds AI Sidekick/SSO/audit log/20 GB/user; Starter 14-day trial, no card; annual saves up to 25%. | `requires_confirmation`: dynamic price selector did not expose numeric prices. |
| 575 | Rytr | Product has pivoted from AI writing to Engage/relationship management. Free: 25 relationships/25 actions/3 research runs; Personal $19/month; Pro $49/month with 1,000 relationships/2,000 actions/50 runs; annual saves 20%. | Pricing status current; numeric price/currency fields remain null pending ISO currency confirmation. |

## Scope accounting

- Profiles updated or held: 14/59 conflict queue.
- Candidate claim signals represented: 100.
- 13 records received current official-source updates; Webex was held due inaccessible pricing page.
- Rytr profile changed to current Engage product direction and structured usage quotas.
- Yotpo, Tray.ai, LearnWorlds, 360Learning, Nuclino and Campaign Monitor retain `requires_confirmation` for currency, dynamic pricing or source conflicts.
- No record promoted to `verified`; independent reviewer count remains zero.

## Validation

Automated validation passed on profile-data commit `bc4630b77cb69be3fd75627512d5fb15b29ecb7f`:
- Catalog foundation: run `52001664620` passed.
- BENITEZH regression: run `52001664534` passed.
- Zevara source regression: run `52001664607` passed.

Surfer added three first-year price options; Rytr added nine usage-limit records. No test assertions were removed or weakened. Vercel Preview is READY on older commit `34f8ea6a6438f51314d27adcf0b7be0ece040739`; no Preview deployment was returned for `bc4630b...`. Production/Main unchanged.
