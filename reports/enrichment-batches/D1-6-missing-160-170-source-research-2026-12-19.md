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
