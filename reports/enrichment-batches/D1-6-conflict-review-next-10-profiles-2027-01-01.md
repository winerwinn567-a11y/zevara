# D1.6 conflict review — next 10 profiles
Date: 2027-01-01
Branch: work/d1-6-missing-profiles-160-170-20261219
Scope: IDs 26, 34, 38, 49, 50, 58, 61, 63, 65, 66 selected from the refreshed conflict bucket.
This is a source-review record only. No catalog data file was edited and no profile is promoted to verified.

## Findings

| ID | Product | Official-source findings | Reconciliation decision |
|---:|---|---|---|
| 26 | DocuSign | Personal eSignature $10/month ($120 billed annually); Standard $25/user/month ($300 billed annually). | Existing $10 starting price supported only for Personal tier. Do not present it as the team plan price. Source: https://ecom.docusign.com/en-us/plans-and-pricing/esignature |
| 34 | Zapier | Free forever, $0/month and 100 tasks. Professional starts at $19.99/month billed annually, 750 tasks; Team $69/month annually; Enterprise custom. | Free plan and $19.99 annual starting price supported. The official pricing page has a “Try it free” CTA but does not state trial duration; do not infer duration from button text. Source: https://zapier.com/pricing |
| 38 | Dropbox | Basic is free (2 GB); Plus $9.99/month for one person; Standard $15/user/month; Advanced $24/user/month. Standard and Advanced show “Try for free” options. | $9.99/$15/$24 candidate prices supported but are different products/user bases. Trial duration not confirmed by the pricing excerpt. Sources: https://www.dropbox.com/plans/ and https://www.dropbox.com/individual/ |
| 49 | NordVPN | Basic promotional price $2.99/month on a 2-year term plus 3 months; first 27 months $80.73, then renews at $139.08/year. A 7-day trial exists only in listed countries and eligible new-user/platform/plan combinations. | $2.99 is an introductory effective monthly rate, not a stable monthly subscription price. Trial is not available in Indonesia per the published country list; don't show it as available to Indonesian users. Sources: https://nordvpn.com/pricing/ and https://support.nordvpn.com/hc/en-us/articles/19744837091217-Does-NordVPN-have-a-free-trial |
| 50 | Gmail / Google Workspace | Google Workspace Starter shows $7/user/month with a one-year commitment (annual discount); regular monthly price $8.40/user/month. | $7 is a Google Workspace business-email price, not consumer Gmail pricing. Keep product identity as Google Workspace Starter; do not merge with free Gmail. Source: https://workspace.google.com/lp/gmail-for-business/ |
| 58 | Perplexity | Free tier is $0. Official pricing currently shows Pro at $17/month when billed annually; official Indonesian pricing hub also lists Pro $20/month and $200/year. Max is shown at $167/month annual. | Existing $17 annual Pro value supported. Keep annual rate distinct from monthly price and regional/localized display; avoid treating $17 as month-to-month. Sources: https://www.perplexity.ai/pro and https://www.perplexity.ai/id/hub/pricing |
| 61 | Grok / X Subscription | Current X Subscription pricing lists Free $0, Plus $8/month, Premium $30, Super $100 and Ultra $200. Annual prices are also offered at lower effective rates. | $8/month supported for Plus. Product packaging is now “The X Subscription”; legacy SuperGrok/X Premium names need date/product-scope reconciliation. Sources: https://grok.com/pricing and https://docs.grok.com/x-subscription/pricing |
| 63 | Mistral Le Chat (now Vibe) | Official pricing lists Free, Pro $14.99/month, Max $74.99/month, Team $24.99/user/month and Enterprise custom. | $14.99 Pro and $24.99/user Team supported. Product is now marketed as Vibe (formerly Le Chat); do not confuse $50/month team calculator total with per-user price. Source: https://mistral.ai/pricing/ |
| 65 | Tableau | Tableau Standard starts at $15/user/month billed annually; Enterprise starts at $35/user/month annually; Tableau Cloud capacity pricing and Cloud+ are quote-led. | $15 annual starting price supported. Trial was not established by the pricing page reviewed; do not mark free trial yes without separate current official evidence. Source: https://www.tableau.com/pricing |
| 66 | Linear | Free plan $0; Basic $10/user/month billed yearly; Business $16/user/month billed yearly; Enterprise custom and annual-only. Billing documentation also describes monthly and yearly cycles for non-Enterprise plans. | Free plan supported; paid starting price $10/user/month annual. Preserve Enterprise annual-only distinction and monthly availability for eligible paid plans. Sources: https://linear.app/pricing and https://linear.app/docs/billing-and-plans |

## QA notes
- 10/10 profiles checked against official vendor-owned pricing or help pages.
- Critical corrections: NordVPN trial country eligibility excludes Indonesia; Google Workspace Starter is not consumer Gmail; Mistral Le Chat has been renamed Vibe; Grok is now bundled as The X Subscription.
- Trial duration was left unconfirmed where the current official pricing page did not specify it (Zapier, Dropbox, Tableau).
- No profile was promoted to verified and no catalog data file was edited.
