# D1.6 structural and claim-risk audit — IDs 141–160

Date: 2026-12-26  
Scope: 20 catalog profiles (141–160), assembled from the existing official-source profile batches. This is an audit/report-only commit; no pricing claims or profile data were changed.

## Structural checks

| Check | Result |
|---|---:|
| Expected catalog IDs present | 20 / 20 |
| Required sections (schemaVersion, reviewState, identity, pricing, evidence, review) | 20 / 20 |
| Profiles still held at in_progress | 20 / 20 |
| Plan rows | 66 |
| Plan rows with evidence refs | 66 / 66 |
| Evidence records | 39 |
| Broken plan/trial evidence references | 0 |
| Missing pricing-page/product URLs | 0 |
| Assigned independent reviewers | 0 / 20 |

All profile objects pass this structural check. It is not final independent QA and does not mean the pricing claims are verified.

## Claim-level risks requiring correction or confirmation

1. **ID 151 — Surfer SEO:** profile has zero plan rows. Its source is a pricing FAQ that explicitly points readers to the separate Surfer pricing page for current plan details. Add and inspect the actual pricing page before recording plan rows. Keep the 7-day trial claim separate from paid plan details.
2. **IDs 155 and 156 — Lucidchart / Lucidspark:** both profiles currently use a Lucid blog guide about Lucidspark as the pricing evidence URL. This is not a dedicated pricing page and does not independently substantiate the current plan ladder for both products. Replace/augment with the correct vendor pricing pages and inspect product-specific plan coverage.
3. **ID 158 — Adobe Express:** captured pricing is localized to Indonesia (IDR), including VAT/introductory offer terms. BENITEZH's target market for this catalog batch is US, UK, Canada and Australia. Retain the Indonesia evidence as regional context, but do not use Rp93,699 or the Indonesia Teams offer as the target-market starting price. Obtain the relevant target-market official pricing display or leave those regional amounts unknown.
4. **ID 141 — Lemon Squeezy:** pricing is multi-component: ecommerce processing (5% + 50¢ per transaction), email marketing (free up to 500 subscribers then subscriber-based), and high-volume custom arrangements. Keep these as separate products/fee models; never collapse them into one monthly subscription price. Currency code and non-US fee variations remain explicit unknowns in this capture.
5. **ID 143 — signNow:** plan text has dollar amounts but the captured official source does not identify an ISO currency code. Numeric price/currency fields remain null; keep the raw amount and annual/monthly distinction in notes until the region/currency is confirmed. Site License is per invite, not a seat subscription.
6. **ID 146 — Tray.ai:** official page gives $500/month Pro and Team from $2,000/month, plus $100 one-time Free starter credit and $100/$250 recurring usage inclusions. The currency code is not explicit in the capture. Keep amount strings and usage-credit cadence distinct; do not convert the one-time starter credit into recurring monthly value.
7. **ID 147 — Pabbly Connect:** page uses rupee symbols and a monthly/yearly selector; ISO currency and selected annual checkout amount are not explicit. Preserve monthly task caps and lifetime one-time offer as separate terms; don't infer a chosen annual price.
8. **ID 148 — IFTTT:** pricing text shows $2.99/$8.99 monthly equivalents and $35.88/$107.88 annual totals, but the captured source does not explicitly identify ISO currency. Keep currency unknown until confirmed. The ifttt.ai offer is a separate product and must not be mixed with IFTTT.com plans.
9. **ID 149 — SE Ranking:** monthly list prices and annual-billed discounted equivalents are both present; trial is 14 days, no card, with starter limits distinct from paid Core/Growth limits. ISO currency remains unconfirmed. Do not represent the annual-equivalent amount as month-to-month billing.
10. **ID 150 — Screaming Frog:** official pricing page has regional/currency presentation. Confirm which currency/region the USD $279 value represents and keep the free 500-URL crawler separate from the paid annual licence.
11. **ID 153 — Similarweb:** captured price is for the Individuals package (one user), not a general multi-seat business or enterprise package. Preserve the product segment and annual commitment behind the monthly equivalent.
12. **ID 159 — Adobe Creative Cloud:** $34.99/month is a three-month new-subscriber promotion, then $69.99/month on an annual commitment billed monthly. Do not present the promotional amount as the recurring standard price.

## Lower-risk items

- ID 142 Dropbox Sign has separate evidence for pricing and a 30-day trial; API pricing is a separate product. Keep promotional discounts separate from list prices.
- ID 145 Workato is quote-led/usage-oriented; a demo is not a free trial.
- ID 160 Sketch has annual per-editor plans, a 30-day trial with workspace restrictions, and a separate $120 one-time Mac-only licence. Do not merge the perpetual licence with subscription tiers.
- IDs 152 Clearscope, 154 Mural, and 157 Whimsical have dedicated pricing URLs in the batch; retain billing cadence and plan-specific limits when carrying claims forward.

## Disposition

- Structural QA: **PASS** for 20/20 objects and 66/66 plan evidence links.
- Claim QA: **NOT COMPLETE**; 12 risk items above require targeted follow-up.
- Independent review: **NOT ASSIGNED**.
- No profile was promoted to Verified.
- No Main merge or Production change.
- Next work: resolve the 12 targeted risks using vendor-owned pricing/help pages, update only claim-supported fields, then run profile-level independent QA and regression checks.
