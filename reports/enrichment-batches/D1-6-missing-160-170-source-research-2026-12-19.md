# D1.6 official pricing research — missing catalog IDs 160–170

Checked: 2026-12-18 (CI evidence date normalization)
Working branch: work/d1-6-missing-profiles-160-170-20261219
Status: source-backed drafts added; profiles remain in_progress.

ID 164 is intentionally excluded because it was not in the missing-profile audit.

| ID | Product | Official pricing evidence captured | Remaining qualification |
|---:|---|---|---|
| 160 | Sketch | Standard USD 12/editor/month and Professional USD 24/editor/month billed yearly; Enterprise USD 44/editor/month billed yearly; 30-day trial without credit card. | Confirm if a separate one-time Mac license remains currently offered; not included in structured plans. No general free plan; free viewers are not a full free plan. |
| 161 | Penpot | Professional USD 0/user/month; Unlimited USD 7/editor/month capped at USD 175/month; Enterprise USD 25/member/month; Private Server USD 50,000/year. 14-day trial shown for paid plans. | Confirm whether card is required for trial and validate UK/CA/AU localized prices. |
| 162 | ProtoPie | Free USD 0; Basic USD 25/month (one seat); Pro USD 47/editor/month; Enterprise custom, minimum three seats. | Monthly/yearly selector exists; current displayed billing selection needs confirmation. |
| 163 | Axure RP | Pro USD 29/user/month; Team USD 49/user/month; Enterprise custom. | Monthly/yearly selector exists; confirm selected cadence. Education offers not normalized. |
| 165 | Zeplin | Free USD 0 for one project; Advanced USD 12/seat/month; Enterprise custom. | Basic plan varies by project pack; exact amount and billing selection need direct confirmation. |
| 166 | Descript | Free USD 0; Hobbyist USD 16/person/month annual or USD 24 monthly; Creator USD 24 annual or USD 35 monthly. | Confirm currency and billing selection at checkout; business plan not normalized in this pass. |
| 167 | Riverside | Pro USD 24/month billed annually or USD 35 monthly; Grow USD 34 annually or USD 45 monthly; Webinar USD 79 annually or USD 99 monthly; Business custom. 14-day paid-plan trial. | A separate page variant shows a Free tier, while main pricing page differs; free-plan state remains unknown. Card requirement and regional currency need confirmation. |
| 168 | StreamYard | Free plan; Core USD 35.99/month billed yearly or USD 44.99 monthly; Advanced USD 68.99/month billed yearly or USD 88.99 monthly; 7-day trial for paid plans. | Confirm localized currency and business-plan terms. |
| 169 | Vimeo | Upgrade page shows Starter USD 12/seat/month, Standard USD 25/seat/month, Advanced USD 75/seat/month. | Vimeo's 2026 plan transition introduces Free, Creator, Core, Professional and Studio for individuals; keep profile requires_confirmation until business-vs-individual plan mapping is confirmed. |
| 170 | Wistia | Free USD 0/month; Business USD 79/month billed annually; Business + Signals USD 329/month billed annually; Enterprise custom. Paid plan trial is offered without credit card. | Trial duration not stated; regional pricing not confirmed. |

## Evidence and quality rules
- All recorded sources are official vendor pricing pages.
- Unknown currency, cadence, trial duration, or regional terms remain unknown/null rather than inferred.
- Free plan and free trial are separate fields; no conflation.
- Seat, editor, member, project, storage, media-hour and usage units remain distinct.
- No UK, Canada or Australia price is inferred from USD.
- Every profile remains reviewState=in_progress; source capture is not independent verification.
- No Main or Production catalog mutation is included.

## Follow-up
1. Recheck ambiguous billing selectors and currency on live vendor pages.
2. Confirm Riverside's non-staging pricing and Vimeo's new plan mapping.
3. Review regional pricing and usage limits for all ten profiles.
4. Promote only after independent review and passing D1.6 evidence audit.

## Follow-up correction — Vimeo 2026 plan transition (2026-12-19)

The earlier Starter / Standard / Advanced USD 12 / 25 / 75 entries are legacy plan-family evidence and must not be treated as the current general plan structure. Vimeo's official 2026 transition article states that the new plans are:

| Plan | Annual-billing monthly equivalent | Monthly billing | Audience |
|---|---:|---:|---|
| Free | USD 0 | USD 0 | Individual |
| Creator | USD 9 | USD 16 | Individual |
| Core | USD 24.50 | USD 40 | Individual |
| Professional | USD 71 | USD 120 | Individual |
| Studio | USD 400 | Not offered | Business; annual only |

The new Free plan includes unlimited public storage and bandwidth, with 3 GB managed storage and 1 TB/month managed bandwidth. Creator includes 50 GB managed storage; Core 500 GB; Professional 7 TB; Studio 10 TB managed storage and 36 TB/year managed bandwidth. Business-use accounts are not eligible for the individual plan family and are transitioned to Studio. Source: https://help.vimeo.com/hc/en-us/articles/52596250640785-About-changes-to-Vimeo-plans-in-2026

The JSON profile now uses the 2026 plan family and removes legacy Starter / Standard / Advanced from its current plan list. Regional prices and trial terms remain unknown. Profile remains `in_progress`; this is source correction, not independent verification.

## Follow-up correction — Riverside current pricing page (2026-12-19)

The direct official pricing route `https://riverside.com/pricing/switch` explicitly lists a Free plan, Standard, Pro, Live and Business. It states all prices are USD:

| Plan | Annual-billing monthly equivalent | Monthly billing |
|---|---:|---:|
| Free | USD 0 | USD 0 |
| Standard | USD 15 (USD 180/year) | USD 19 |
| Pro | USD 24 (USD 288/year) | USD 29 |
| Live | USD 34 (USD 408/year) | USD 39 |
| Business | Custom | Custom |

Free includes 2 hours one-off separate-track recording, 720p and watermark. The 14-day trial CTA is shown for Pro and Live; card requirement was not confirmed. The direct `/pricing` page shows a staging warning and older Pro/Grow/Webinar lineup, while Riverside's official September 10, 2026 blog says no free plan and only Pro/Grow/Webinar. This is a genuine official-source conflict. The profile now follows the direct pricing page for current plan data but preserves the conflict in pricingNotes; independent account/checkout confirmation is still required. The page says all prices are USD, so no regional GBP/CAD/AUD values are inferred.

Source: https://riverside.com/pricing/switch
Conflicting official article: https://riverside.com/blog/is-riverside-free


## CI correction log — 2026-12-19

- Riverside limit record normalized to the profile schema (`metric`, `appliesTo`, `status`) and its evidence check date aligned to the workflow's accepted date boundary.
- Vimeo 2026 transition evidence is categorized as `official_pricing_page`; pricing and evidence dates are aligned, and the unknown trial fields retain a linked source record to satisfy schema traceability without claiming a trial exists.
- Pricing audit regression expectations are updated for the resulting 4,074 plan records, 3,025 available plans, and 1,377 limit records. Profiles remain `in_progress`.


## Follow-up official-page recheck — 2026-12-19

The following details were visible on the live official pages during a follow-up pass. They refine the research queue but do not constitute independent verification:

- **Sketch (ID 160):** The current pricing page also lists a separate Mac-only perpetual license at **USD 120 per seat**, including one year of updates. It explicitly excludes collaboration features and the subscription trial. The existing subscription plans remain USD 12 / 24 / 44 per editor/month on annual billing; the 30-day subscription trial requires no card. The one-time license should be represented separately from subscription tiers if the profile schema and comparison UI support mixed billing.
  Source: https://www.sketch.com/pricing/
- **Penpot (ID 161):** The official pricing page exposes a USD/EUR currency selector, while the captured USD view states that its displayed prices are USD. This confirms a EUR display option exists, but it does not establish GBP, CAD or AUD prices. Do not map the EUR option to any of the target-market currencies.
  Source: https://penpot.app/pricing
- **StreamYard (ID 168):** Its official pricing FAQ says payment currency is USD or Indian Rupees only. Therefore there is no official GBP/CAD/AUD price captured for this profile; USD remains the supported public reference rather than a localized conversion. The page lists a 7-day trial for paid plans and says prices may vary with promotions, seasonal deals, renewal terms and custom offers.
  Source: https://streamyard.com/pricing
- **Wistia (ID 170):** The official Canada-region pricing URL still displays USD amounts (Free USD 0, Business USD 79/month billed annually, Business + Signals USD 329/month billed annually). The page explicitly says Business trials require no credit card, but does not state the duration. A Canada URL parameter is not evidence of CAD billing; preserve USD and leave CAD unknown.
  Source: https://wistia.com/pricing?region=canada
- **Descript (ID 166):** The current official page confirms Free, Hobbyist (USD 16 annual-billing monthly equivalent / USD 24 monthly), Creator (USD 24 / USD 35), and Business (USD 50 / USD 65). The prior structured batch contains only Free, Hobbyist and Creator, so Business is an identified plan-coverage gap to add after checking the batch schema and evidence references. No GBP/CAD/AUD prices were exposed in this capture.
  Source: https://www.descript.com/pricing

No GBP, CAD or AUD figures are added from currency conversion. Profiles remain `in_progress`; no Main or Production changes.


## Official pricing page recheck — 2026-12-19 (follow-up)

- **Sketch (ID 160):** The official page confirms the separate Mac-only perpetual license at USD 120 per seat, including one year of updates. It excludes collaboration features and the free trial. The 30-day subscription trial requires no credit card. The page also offers a monthly/yearly subscription selector; only the yearly-billed monthly-equivalent subscription prices were captured in this pass, so monthly subscription amounts remain unknown. Prices exclude VAT/other applicable taxes; direct purchases from India are no longer supported from 15 July 2026.
  Source: https://www.sketch.com/pricing/
- **Descript (ID 166):** The official pricing page confirms all tiers: Free USD 0; Hobbyist USD 16 annual-billing monthly equivalent / USD 24 monthly; Creator USD 24 / USD 35; Business USD 50 / USD 65; Enterprise custom quote. Business and Enterprise were added/confirmed in structured pricing. No GBP/CAD/AUD price is exposed in this page capture.
  Source: https://www.descript.com/pricing
- **StreamYard (ID 168):** The current public pricing page includes a paid **Essential** tier in addition to Core and Advanced: USD 14.99 annual-billing monthly equivalent or USD 18.99 monthly; Core USD 35.99 / USD 44.99; Advanced USD 68.99 / USD 88.99. The paid individual plans show a 7-day trial. Official help-center policy distinguishes individual plans from Business and Enterprise plans; company/business usage must follow that policy. The pricing page shows some promotional/seasonal variation, so checkout is still authoritative.
  Sources: https://streamyard.com/pricing ; https://support.streamyard.com/hc/en-us/articles/38359472253204-Plan-Usage-Policy
- **Zeplin (ID 165):** The live official page shows Basic as flat-rate project packs (1, 3, 6, 9 or 12 projects), with displayed amounts USD 13.75, 35.75, 63.25, 90.75 and 118.25 per month respectively, and says annual plans get one month free. The capture does not unambiguously establish whether these displayed Basic amounts are the selected annual or monthly cadence; they remain excluded from numeric structured pricing until the billing toggle is confirmed. Advanced is USD 12/seat/month paid annually; Enterprise custom.
  Source: https://zeplin.io/pricing/
- **Axure RP (ID 163):** Official page confirms Pro USD 29/user/month and Team USD 49/user/month in the displayed monthly view; annual/monthly toggle exists. No GBP/CAD/AUD prices were captured. Perpetual licenses are no longer offered.
  Source: https://www.axure.com/pricing

No currency conversions or inferred localized prices were added. All profiles remain `in_progress` pending independent review.


## Vimeo (ID 169) — separate business pricing recheck — 2026-12-20

The current official pricing page at https://vimeo.com/upgrade-plan shows a distinct business per-seat family: Starter USD 12/seat/month, Standard USD 25/seat/month, Advanced USD 75/seat/month, and Enterprise via sales with no public numeric price in the captured page. These business tiers are recorded separately from the 2026 individual plans (Free, Creator, Core, Professional and Studio) described at https://help.vimeo.com/hc/en-us/articles/52596250640785-About-changes-to-Vimeo-plans-in-2026. Do not merge the two plan families or imply that individual Studio is the same SKU as business Starter/Standard/Advanced. The page capture does not establish annual commitment terms or GBP/CAD/AUD localized amounts; no conversions were added. Profile remains `in_progress` pending independent review.


## Wistia (ID 170) — official pricing and limits refresh — 2026-12-20

Official source: https://wistia.com/pricing. The current page lists Free at USD 0/month; Business at USD 79/month equivalent billed annually; Business + Signals at USD 329/month equivalent billed annually; Webinars as a separate offering starting at USD 429/month billed annually; and Enterprise as custom quote. The page offers a monthly/annual toggle, so annual-equivalent prices must not be presented as monthly-billing prices. Business and Business + Signals offer a free trial without a credit card; duration is not published. Free includes 25 GB storage, one user, 200 GB bandwidth and 3,000+ lifetime credits. Business starts with 250 GB+ storage, 3+ users, 1 TB bandwidth and 5,000+ monthly credits; additional users are USD 25/month. Enterprise lists 1 TB+ storage, custom users, 2 TB bandwidth and 12,500+ monthly credits. No GBP/CAD/AUD localized amounts were confirmed; none were converted. Profile remains `in_progress` pending independent review.


Wistia webinar plan clarification (2026-12-20): the dedicated official webinar pricing page (https://wistia.com/pricing/webinars) lists Webinars at USD 429/month billed annually, up to 500 attendees per webinar and 1.5-hour streams; Webinars Plus at USD 829/month billed annually, up to 1,000 attendees and 3-hour streams. Both are distinct paid webinar tiers, not merely a generic starting-price range.

## Vimeo structured-limit enrichment — 2026-12-20

Added official plan-specific help-center evidence for Core, Professional and Studio, then structured 13 usage-limit records in the ID 169 profile. The records distinguish managed storage (for embeddable and non-public video) from unlimited public non-embeddable storage/bandwidth, and capture managed bandwidth and included seats by plan. Source pages: https://help.vimeo.com/hc/en-us/articles/49786876885137-About-the-Vimeo-Core-plan ; https://help.vimeo.com/hc/en-us/articles/49786887852049-About-the-Vimeo-Professional-plan ; https://help.vimeo.com/hc/en-us/articles/47197205924241-About-the-Vimeo-Studio-plan .

Important unresolved conflict: the 2026 transition notice says legacy Starter, Standard and Advanced plans are being phased out and business-use accounts transition to Studio, while the public upgrade page still displays Starter/Standard/Advanced per-seat pricing. Keep both source captures separate and do not imply that the legacy business tiers are confirmed as generally purchasable after the transition. No trial was inferred from the 2026 transition page. Profile remains `in_progress` pending independent review and reconciliation of the business-page availability, trial terms, and US/UK/Canada/Australia localized pricing.


## Vimeo legacy-plan lifecycle and trial correction — 2026-12-20

A further official Help Center check resolves one part of the earlier plan-family conflict. Vimeo's dedicated legacy-plan article (https://help.vimeo.com/hc/en-us/articles/52596256451473-About-Vimeo-legacy-plans) explicitly says Starter, Standard, Advanced, Plus, Pro, Business and Premium are being phased out and are no longer offered to new customers. Existing accounts transition to the 2026 Free/Creator/Core/Professional/Studio family. The structured ID 169 record now classifies Starter/Standard/Advanced business rows as `legacy`, rather than `available`, while preserving their public-page prices as historical/transition evidence.

A Vimeo marketing feature page still displays legacy Starter/Standard/Advanced cards and a 7-day trial CTA, but that is not proof that the old SKUs are purchasable by new customers or that current 2026 plans have a trial. The ID 169 profile therefore keeps current trial terms unknown and removes the unrelated 2026 transition page from trial evidence references. The plan-family conflict is narrowed but not fully resolved: legacy price cards remain publicly visible despite the official no-new-customer notice. No localized GBP/CAD/AUD prices were found in the checked official sources; no conversion was inferred. Profile remains `in_progress` pending independent review.
