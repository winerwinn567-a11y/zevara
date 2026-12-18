# D1.6 official pricing research — missing catalog IDs 160–170

Checked: 2026-12-19
Base: PR #207 head f487bde2a057e34d2ff72a1c75b83b60e85dc284
Working branch: work/d1-6-missing-profiles-160-170-20261219

## Scope and identity
Catalog IDs are taken from features/catalog.json. ID 164 is not in the missing-profile audit list and is intentionally excluded.

| ID | Product | Official source | Pricing evidence / disposition |
|---:|---|---|---|
| 160 | Sketch | https://www.sketch.com/pricing/ | Standard USD $12/editor/month billed yearly; Professional $24/editor/month yearly; Enterprise $44/editor/month yearly; Mac-only license $120 one-time; 30-day trial without card. |
| 161 | Penpot | https://penpot.app/pricing | Official page explicitly states USD: Professional $0/user/month; Unlimited $7/editor/month capped at $175/month; Enterprise $25/member/month; Private Server $50,000/year. Free plan; 14-day trial shown for paid plans. |
| 162 | ProtoPie | https://www.protopie.io/plans | Free $0; Basic $25/month (one seat); Pro $47/editor/month; Enterprise custom, minimum three seats. Page shows yearly/monthly toggle; captured amounts require billing-toggle confirmation before normalized interval is finalized. |
| 163 | Axure RP | https://www.axure.com/pricing | Pro $29/user/month; Team $49/user/month; Enterprise custom. Monthly and annual billing toggle. Qualified students/educators may receive Team free. No public free tier or trial stated on captured page. |
| 165 | Zeplin | https://zeplin.io/pricing/ | Free $0 for one project; Basic priced per project with packs (captured $13.75/month for one project); Advanced $12/seat/month paid annually; Enterprise custom. Basic exact price depends on project quantity. |
| 166 | Descript | https://www.descript.com/pricing | Free $0; Hobbyist $16 monthly / $24 monthly-billed?; Creator $24 / $35; Business $50 / $65 per person/month. Page toggle labels are Monthly / Annual; preserve both values as displayed and confirm ordering in live page before writing numeric normalized plan options. Free plan is available; no card required for free plan. |
| 167 | Riverside | https://riverside.com/pricing | Official page lists Pro and Grow with 14-day trials, plus Business custom. Staging warning and incomplete price rendering appear in captured content; comparison table includes plan equivalents but amounts are not sufficiently stable here. Leave numeric prices null pending direct live checkout/page confirmation. |
| 168 | StreamYard | https://streamyard.com/pricing | Free plan; Essential $18.99 monthly / $14.99 annual-billed monthly equivalent; Core $44.99 / $35.99; Advanced $88.99 / $68.99. 7-day trials for paid plans. Currency options are USD or INR; capture the chosen currency explicitly before setting ISO currency. |
| 169 | Vimeo | https://vimeo.com/upgrade-plan | Starter $12/seat/month; Standard $25/seat/month; Advanced $75/seat/month; Enterprise custom. Currency and billing toggle need explicit confirmation before normalization. |
| 170 | Wistia | https://wistia.com/pricing | Free $0/month; Business $79/month billed annually; Business + Signals $329/month billed annually; Enterprise custom. Free plan and no-card free trial for paid plans are shown. Currency must be confirmed from checkout/page locale before numeric normalization. |

## Evidence and quality rules
- All links above are official vendor pages, not third-party comparison sources.
- Prices with ambiguous currency, locale, billing cadence or toggle state must remain null / requires_confirmation until confirmed.
- Do not equate a product's free plan with a free trial.
- Keep seat, editor, member, project, storage, media-hour and usage units distinct.
- No regional prices for UK, Canada or Australia are inferred from US prices.
- All profiles must remain reviewState=in_progress until independent review.
- No production catalog, Supabase, Main, affiliate status or public UI changes are authorized by this research note.

## Follow-up before JSON promotion
1. Re-open live official pricing pages and record selected billing toggle and currency for each vendor.
2. Confirm Riverside's current non-staging public prices and StreamYard's currency selector.
3. Confirm Descript's monthly vs annual amount ordering from the live toggle.
4. Create structured profiles only after these ambiguities are resolved; use null for unsupported values.
