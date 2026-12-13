# D1.6 — Next official pricing source review (IDs 196–200)

- Review date: 2026-12-13
- Base: `work/d1-6-enrichment-batch-008` (195 draft profiles)
- Scope: research packet only; no profile data, public catalog, Main, Supabase, or Production changes.
- State: `research_ready`; not a verified profile batch.

## Source review

| Catalog ID | Product | Official source | Findings captured | Required caution |
|---:|---|---|---|---|
| 196 | GoTo Meeting | https://www.goto.com/pricing/meeting | Professional and Business plans are organizer-based and billed annually on the displayed page; Professional supports 150 participants, Business 250; Enterprise is custom; a free-trial CTA is present. | The captured page does not expose a reliable numeric amount in the text result. Do not infer a price from old checkout captures or third-party listings. Recheck currency selector and monthly-vs-annual options directly. |
| 197 | RingCentral | https://www.ringcentral.com/pricing/business-phone | RingEX Core, Advanced and Ultra are shown at $20/$25/$35 per user/month when paid annually, with monthly list amounts $30/$35/$45; paid trial CTA appears on Advanced/Ultra. | Page is US-facing and uses a dollar symbol; keep ISO currency null unless explicit currency metadata is captured. Confirm trial eligibility and minimum user count before normalizing. |
| 198 | Dialpad | https://www.dialpad.com/pricing/ | Pricing page exposes currency selector with USD selected and monthly/annual controls. Contact-center Essentials/Advanced/Premium are shown at $89/$119/$149 per user/month; outbound Sales Essentials/Advanced/Premium at $39/$59/$79 per user/month. Free-trial CTA appears on selected plans. | These are distinct product modules, not one universal Dialpad plan ladder. Preserve product scope, selected currency, billing toggle and market context. Do not merge Support and Sell prices into one starting price. |
| 199 | 8x8 CPaaS | https://cpaas.8x8.com/en/pricing/ | Official pricing describes pay-as-you-go, usage-based destination-specific SMS/voice rates, subscription discounts, and enterprise custom pricing. Messaging setup fees may apply; some video/JaaS offerings have fixed plans and a free tier. | CPaaS is a multi-product catalog. Do not claim the entire CPaaS product has a free plan because JaaS has one. Capture destination-specific rate cards separately before numeric price normalization. |
| 200 | Aircall | https://aircall.io/pricing/ | US page shows AI Voice Agents at $99/month minimum; Essentials $30/license/month; Professional $50/license/month; Enterprise custom. Minimum seats shown: 3/3/25 respectively; additional number $6/month. | Page country selector is United States and price symbol is $. Preserve US scope, minimum licenses, AI Voice Agent inclusion, telephony scope and add-on/usage fees. Do not generalize to global or Indonesian pricing without local rate confirmation. |

## Source handling rules

1. Official vendor pages only for price claims. The URLs above are primary sources.
2. Numeric price and ISO currency must remain null in structured fields when currency, region, billing period, unit or product scope cannot be represented safely.
3. Keep regional price evidence region-bound. Do not convert US pricing into IDR or describe it as an Indonesian offer.
4. Free trial, free plan, demo, and free add-on are separate states.
5. Every draft profile remains `in_progress` until claim-level evidence and independent review are complete.

## Next work

- Capture full page state for each product, including currency selector, billing toggle, locale, minimum seats and taxes/fees.
- Resolve product-specific pricing modules and destination rate cards.
- Create batch 031 only after the above evidence is sufficient.
- Update pricing audit fixtures and expected inventory metrics when batch 031 is added; existing tests currently pin the 195-profile baseline, so do not add a batch without updating and rerunning those assertions.

## Integrity note

This packet does not change the 195-profile inventory baseline and is not a claim that IDs 196–200 have completed profiles.


---

# D1.6 — Batch 033 official pricing source review (IDs 206–210)

- Review date: 2026-12-14
- Batch artifact: `reports/enrichment-batches/pricing-2026-12-official-source-031.json`
- State: `research_ready`; five draft profiles added; none marked verified.
- Scope remains internal research only. No public catalog, Main, Supabase, or Production changes.

| Catalog ID | Product | Official source | Findings captured | Required caution |
|---:|---|---|---|---|
| 206 | ZoomInfo | https://www.zoominfo.com/pricing | Teams package starts at $3K/year; Enterprise is quote-led; credit-package and unmetered options; free-trial CTA. | Dollar symbol has no explicit ISO currency in captured text; exact region, configuration and trial terms unresolved. Keep normalized price/currency null. |
| 207 | Outreach | https://www.outreach.ai/pricing | Seat-based platform access plus consumption-based AI credits. Amplify Essentials/Core/Plus/Pro show 10K/25K/50K/100K AI credits. | Credit allocations are usage entitlements, not prices or proof of a free plan. All monetary prices are quote-based. |
| 208 | Salesloft | https://www.salesloft.com/pricing | Sales execution, Revenue predictability and Connected revenue packages; per-user pricing; quote starts with a 15-minute call; vendor says no platform fee. | No numeric list price or general free-plan/trial terms in captured page. |
| 209 | Gong | https://www.gong.io/pricing | Per-user licenses plus a platform fee based on supported user count; customized proposal. | Free tech-stack integrations are not a free plan. Fee formula, minimum seats and numeric prices not published. |
| 210 | Clari | https://www.clari.com/pricing/ (redirect observed) and https://www.salesloft.com/pricing | Clari pricing URL redirects to Salesloft Talk to Sales; Salesloft Revenue predictability package explicitly includes Clari Forecast, Inspect and Analytics. | Standalone Clari price remains unconfirmed. Do not merge Clari identity into Salesloft or infer standalone commercial terms. |

## Integrity and next step

- All five records are `in_progress`; none is `verified`.
- Monetary numeric fields and ISO currency remain null where vendor evidence does not establish a safe comparable value.
- Do not copy third-party estimates into official pricing fields.
- Next batch: catalog IDs 211–215, after confirming current branch head and avoiding duplicate IDs.
