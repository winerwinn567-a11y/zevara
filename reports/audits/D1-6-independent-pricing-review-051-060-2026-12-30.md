# D1.6 independent pricing review — IDs 51–60

**Review date:** 2026-12-30  
**Queue snapshot:** reports/d1-6-pricing-evidence-review-queue.json, generated 2026-12-29 20:44:33 UTC.  
**Profile source:** existing records in reports/enrichment-batches/email-marketing-002.json, pricing-2026-12-official-source-001.json, and pricing-2026-12-official-source-002.json.  
**Scope:** 10 sequential catalog profiles; 74 existing candidate signals plus two profiles with no extracted signals; current official-source contextual checks.  
**Gate:** report-only; no profile JSON changed, no claim promoted to verified, no review state changed.

## Cohort inventory

| ID | Product | Queue state | Candidate signals |
|---:|---|---|---:|
| 51 | Systeme.io | candidate_signals_needs_review | 15 |
| 52 | Claude | candidate_signals_needs_review | 1 |
| 53 | Miro | candidate_signals_needs_review | 8 |
| 54 | OpenRouter | candidate_signals_needs_review | 6 |
| 55 | Lovable | candidate_signals_needs_review | 11 |
| 56 | CircleCI | candidate_signals_needs_review | 12 |
| 57 | n8n | homepage_only_needs_pricing_source | 0 |
| 58 | Perplexity | requires_confirmation | 0 |
| 59 | Google Gemini | candidate_signals_needs_review | 12 |
| 60 | Microsoft Copilot | candidate_signals_needs_review | 9 |
| **Total** | **10 profiles** |  | **74** |

Queue signals are extraction candidates, not verified claims. A page returning HTTP 200 or containing a matching string does not establish the correct product, plan, currency, billing basis, region or eligibility.

## Current official-source findings

| ID | Product | Current official-source context | Review disposition |
|---:|---|---|---|
| 51 | Systeme.io | [Official pricing page](https://systeme.io/pricing) describes Free (2,000 contacts, 3 funnels, 1 automation rule), Startup ($17/month, 5,000 contacts), Webinar ($47/month, 10,000 contacts) and Unlimited ($97/month). The page says annual billing offers two months free; the profile's annual totals ($170/$470/$970) are corroborated by the [official affiliate-program page](https://systeme.io/affiliate-program/). | Existing US profile values are consistent. Keep US/English pricing isolated from localized pages; preserve contact/funnel/automation caps. Free is permanent and no-card; do not count it as a trial. Candidate “7 Email” and “1 email” fragments need plan/context mapping rather than being treated as standalone limits. |
| 52 | Claude | [Current individual pricing](https://claude.com/pricing): Free $0; Pro $20 monthly or $200 billed annually ($17/month equivalent); Max $100/month; Ultra $200/month. Usage is limited in rolling five-hour and weekly windows and depends on model, prompt/file size and features. The official [Team-plan help article](https://support.claude.com/en/articles/9266767-what-is-the-team-plan) describes Standard seats at $25 monthly/$20 annual and Premium at $125 monthly/$100 annual, with a two-seat minimum. | Candidate custom-quote signal came from a Claude Duet resource page, not a pricing page. Do not treat that signal as proof of Enterprise pricing. Individual tiers are confirmed; retain Team as a distinct product tier and leave Enterprise minimum/seat pricing unconfirmed unless a current Enterprise-specific source states it. |
| 53 | Miro | [Official pricing](https://miro.com/pricing/): Free $0 with three editable boards; Starter $8/member/month billed yearly; Business $20/member/month billed yearly; annual view advertises 20% savings. Starter includes 25 AI credits/member/month and 500 MCP calls/day; Business includes 50 AI credits/member/month and 2,000 MCP calls/day. | Price basis is per member, not per workspace. Three editable boards means only the three most recent remain editable on Free. The profile's saved $12 monthly Starter option was not visible in the current annual-view capture; do not claim it was freshly reconfirmed. Business 14-day trial is in dated prior evidence, but current page capture does not state card requirement. |
| 54 | OpenRouter | [Official pricing](https://openrouter.ai/pricing): Free includes 25+ free models and 4 free providers, with a 50-requests/day limit. Standard charges a 5.5% platform fee on credit purchases; Business charges 8%; inference itself is billed at the provider/model's listed rates. Enterprise fees/discounts are contract-based. Standard and Business include a $25,000/month BYOK inference allowance before a 5% fee applies above that allowance. | The $25,000 signal is a BYOK inference allowance, not a subscription price, credit balance or minimum spend. Do not map it to numeric plan price. Keep token/model costs separate from credit-purchase platform fees; API usage is separate from subscription tiers. |
| 55 | Lovable | [Official pricing](https://lovable.dev/pricing): Free $0, no card; Pro $25/month and Business $50/month in the 100-credit tier. Credits are shared at workspace level, not per seat. Free includes up to 5 daily build credits (up to 30/month) and 20 monthly Cloud credits. [Official subscription-plan documentation](https://docs.lovable.dev/introduction/subscription-plans) shows Pro 100-credit annual billing at $250/year ($21/month equivalent); higher credit tiers have separate prices. | Do not treat $25/$50 as per-user pricing. Price depends on selected monthly credit tier and billing cadence; record included credits and workspace sharing. Enterprise is volume-based/platform-fee pricing, not a public flat subscription. |
| 56 | CircleCI | [Official pricing](https://circleci.com/pricing/): Free $0/month, no card, 30,000 credits/month, up to 5 active users and up to 6,000 build minutes only on the small Docker resource class. Performance starts at $15/month, includes 30,000 credits and 5 active users; additional credits are $15 per 25,000. Scale is custom and billed annually. | This is credit/usage pricing, not a flat per-build rate. Compute resource class, active users, add-ons, network and storage affect consumption. Do not generalize 6,000 minutes to larger resource classes. |
| 57 | n8n | [Official pricing](https://n8n.io/pricing/): cloud Starter €20/month billed annually for 2,500 workflow executions; Pro €50/month billed annually for 10,000 executions; Business €667/month billed annually for 40,000 executions and is self-hosted only; Enterprise is quote-based. Starter and Pro advertise free trials without a credit card. The pricing model is monthly workflow executions, independent of workflow step count. | This resolves the missing-source classification: a vendor-owned pricing page exists. Keep EUR as displayed and region/checkout currency unconfirmed. Separate free self-hosted Community Edition from paid hosted Cloud tiers; do not assign the Business price to n8n Cloud. Business trial card/duration terms are not established by this capture. |
| 58 | Perplexity | Official [Perplexity hub](https://www.perplexity.ai/hub) says core search is free and Pro is $20/month or $200/year. The official [Max billing FAQ](https://www.perplexity.ai/help-center/en/articles/11680686-perplexity-max) says Max is $200/month or $2,000/year; annual Max billing is web-only for new subscriptions. | Existing profile's $17/month Pro and $167/month Max annual-equivalent values came from a separate /pro page capture and conflict with current official help/hub terms. Keep the profile in requires_confirmation; do not silently overwrite the annual values or treat the discrepancy as resolved. Free/Pro/Max are distinct tiers; Enterprise is separate. |
| 59 | Google Gemini | [Official US subscriptions page](https://gemini.google/us/subscriptions/?hl=en): Free $0 (15 GB storage); Google AI Plus $4.99/month (400 GB); Google AI Pro $19.99/month (5 TB); Google AI Ultra 5x $99.99/month (20 TB); Ultra 20x $199.99/month (30 TB). Team and Enterprise seat pricing is a separate offering and not part of the individual subscription ladder. | Candidate values align with the US individual page. Preserve separate Ultra 5x and 20x variants and storage/usage allowances. Prices are US-localized; do not apply USD values to all 150+ supported countries. Country, age and feature eligibility may vary. |
| 60 | Microsoft Copilot | [Official Microsoft business pricing](https://www.microsoft.com/en-us/copilot/pricing/business) distinguishes Microsoft 365 Copilot Business add-on (standard $21/user/month annual list; page currently displays $18 annual offer; $25.20 monthly) from Microsoft 365 Business Standard with Copilot ($23.50/user/month annual) and Business Premium with Copilot ($32/user/month annual). The standalone Copilot Business add-on has a one-month trial; selected advanced AI features can incur usage-based billing. | Existing catalog profile is specifically the Microsoft 365 Copilot Business add-on. The $23.50 and $32 candidate amounts belong to separate Microsoft 365 bundles and must not be assigned to the add-on. The $18 offer's duration/eligibility is not stated in the capture; keep it requires_confirmation. The 300-user identity-management limit is not a Copilot seat limit. |

## Material corrections and open holds

1. **Source mismatch — Claude:** the sole candidate custom-quote signal points to a Claude Duet article. It is not pricing evidence; current individual pricing is available on the canonical pricing page.
2. **Resolved source discovery — n8n:** official pricing page is located; retain execution-count basis, EUR display and Cloud vs self-hosted Business distinction.
3. **Open pricing conflict — Perplexity:** current official hub/help center says Pro $20/month or $200/year and Max $200/month or $2,000/year, while the profile's older official /pro capture showed $17/$167 annual-effective amounts. Keep confirmation required pending reconciliation of the two official page variants.
4. **Product-family mismatch — Microsoft Copilot:** $23.50/$32 are Microsoft 365 suite bundles; $21/$18/$25.20 refer to the Microsoft 365 Copilot Business add-on.
5. **Usage pricing — OpenRouter and CircleCI:** neither should be represented as a simple flat subscription. OpenRouter has provider/model token costs plus credit-purchase fees; CircleCI consumes credits by users, compute, resource class and add-ons.
6. **Workspace/seat and annual basis:** Lovable is workspace-credit based; Miro is per member; n8n is execution-based. Annual-equivalent prices must remain separate from monthly billed amounts.
7. **No unsupported trial claims:** retain trial duration/card requirements only where the current source explicitly establishes them; do not infer a trial from a “Start free” CTA.

## Disposition

- 10/10 IDs reviewed against current official vendor-owned pricing or plan sources.
- 74 candidate signals were assessed contextually; the two zero-signal cases (n8n and Perplexity) received source discovery/conflict review.
- No profile JSON changed; no pricing field or reviewState changed; no claim marked verified.
- This report is a contextual independent-review pass, not a claim-by-claim approval of all 74 signals and not closure of the broader D1.6 queue.
- Next: reconcile Perplexity's two official price displays; check the current monthly billing toggle for Miro; resolve the Claude Enterprise pricing boundary; then continue the next non-overlapping independent review block (IDs 61–70).
