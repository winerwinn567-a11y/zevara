# D1.6 official-source pricing refresh — IDs 1176–1185 (2026-12-31)

**Scope:** Rechecked existing profiles in the 1176–1185 manifest. Eight profiles were refreshed in place. ID 1178 (Activepieces) was excluded because its profile had already been reviewed on 2026-12-30; ID 1184 (TeleportHQ) was excluded because it belongs to a previously completed Batch 006/007 capture. No profile records were created or duplicated.

| ID | Product | Current official-source finding | Data treatment |
|---:|---|---|---|
| 1176 | MuleSoft | [Official pricing](https://www.mulesoft.com/pricing): packages start at displayed $2,000/month billed annually; Pre-Purchase credit blocks, Pre-Commit with $50,000 annual minimum and custom Unlimited. The page confirms a 30-day full-portfolio trial. | Dollar symbol is not ISO-qualified in the captured page; amount remains text-only. Shared Mule Credits and usage rates vary by capability/package. No flat all-features price inferred. |
| 1177 | Pipedream | [Official pricing](https://pipedream.com/pricing): Free development/testing with no card; Startup displayed $99/month billed annually or $150 monthly, includes 100 external users and 10,000 credits; overages are $2/user and $0.012/credit; Business custom annual. | Dollar symbol is not ISO-qualified; prices and overages remain text-only. Free development is distinct from production; timed trial status remains unknown. |
| 1178 | Activepieces | Previously refreshed 2026-12-30. | Excluded to avoid duplicate review. |
| 1179 | Prowork (formerly Parabola) | [Official pricing](https://prowork.ai/pricing): Basic ongoing free tier (one user, 1,000 credits/month); paid self-serve pricing not displayed; Business custom with Applied AI team support. | Preserved rebrand and legacy alias. No old Parabola prices reused. Free tier is not classified as a timed trial. |
| 1180 | Bravo Studio | [Official pricing](https://www.bravostudio.app/pricing/): Starter free, Solo displayed $22/month, Bravo To Go $999 per app/site one-time. Solo trial includes full features and requires no card; duration unstated. | Vendor says prices are based on current exchange rate and exact charge is shown at checkout. Amounts remain text-only with currency null. Bravo Advanced/Business app add-ons remain separate. |
| 1181 | Thunkable | [Official pricing](https://thunkable.com/pricing): Free; Accelerator $18/month annual equivalent or $19 monthly; Builder $37 annual equivalent or $59 monthly; Advanced $99 annual equivalent or $189 monthly; Enterprise custom. AI token and app-publishing limits vary by tier. | Dollar symbols are not ISO-qualified in the captured page; numeric prices remain text-only. Free tier is not treated as a timed trial. |
| 1182 | Plasmic | [Official pricing](https://www.plasmic.app/pricing): Free forever; Starter $39/month, Pro $103/month, Scale $399/month (paid tiers billed yearly); Enterprise custom. | Dollar symbols are not ISO-qualified; paid amounts remain text-only. Collaborator limits and annual billing retained. |
| 1183 | Builder.io Visual Copilot | [Official pricing](https://www.builder.io/pricing): Code/Visual IDE Free (60 credits/month, 15/day), Pro $24/user/month, Team $40/user/month and Enterprise custom. Pro/Team include 500 Agent credits/month; on-demand credits are separate. | Dollar symbols are not ISO-qualified; amounts remain text-only. Product scope is Builder Code/Visual IDE, not a separate Visual Copilot-only subscription; Content/CMS is a separate product surface. |
| 1184 | TeleportHQ | Previously covered by Batch 006/007. | Excluded; no duplicate source capture. |
| 1185 | Anima | [Official pricing](https://www.animaapp.com/pricing): Free; Growth $20/seat/month billed annually; Pro $40/seat/month billed annually; Business starts $150/month annual; Enterprise starts $500/month annual. Some chat allowances are limited-time offers. | Dollar symbols are not ISO-qualified; paid amounts remain text-only. Promotional chat-message allowances and starting-price basis preserved. |

## Manifest update and safeguards

- Updated in place: `reports/enrichment-batches/pricing-2026-12-official-source-1176-1185-001.json`.
- Refreshed IDs: 1176, 1177, 1179, 1180, 1181, 1182, 1183 and 1185 (8 profiles).
- Excluded 1178 and 1184 for prior work.
- New evidence IDs `official-pricing-refresh-{id}-2026-12-31` linked to every plan, free-plan status, trial status and structured trial-details object.
- Ambiguous dollar symbols and exchange-rate checkout amounts were not normalized to USD. No numeric price/currency values were invented.
- All eight profiles remain `in_progress`; no claim promoted to verified and no reviewer identity invented.
- No Main merge, Production deployment, paid service, upgrade or Firecrawl credits used.

## QA

Exact-head catalog/profile schema, BENITEZH regression, Zevara source regression and full-catalog audit/queue persistence must pass after this update. The generated audit/queue must be checked for the exact new head, not borrowed from a prior commit.
