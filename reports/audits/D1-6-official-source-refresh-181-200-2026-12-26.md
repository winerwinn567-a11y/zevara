# D1.6 official-source refresh and structural QA — profiles 181–200

Date: 2026-12-26

## Scope
Reviewed the 20 catalog IDs 181–200 against their existing profile batch files. No catalog IDs were added or removed. Profile records remain `in_progress`; this is a source refresh and structural QA checkpoint, not a completion or independent verification sign-off.

## Structural results
- 20/20 requested catalog IDs are present.
- 20/20 are still marked `in_progress`.
- Every plan and trial evidence reference resolves to an evidence record.
- Every evidence record in the checked files has an ID, URL, checked date and support statement.
- All 20 have a pricing page URL.
- No profile was promoted to verified or complete.
- One extra legacy record (catalog ID 801) exists in a shared batch file; it is outside the 181–200 scope and was excluded from the 20-profile count.

## Official-source updates
- **182 LiveAgent:** refreshed 30-day no-card trial and current per-agent tiers; Enterprise is a flat fee for 80 agents with separately priced additional agents.
- **183 Front:** refreshed annual per-seat tiers and seat caps. Trial CTA appears only on Starter; duration/card terms remain unknown.
- **187 HubSpot Service Hub:** corrected trial interpretation. The 14-day Customer Agent offer is conditional on purchase of a Service seat, not a general Service Hub trial. Preserved onboarding fees.
- **188 Freshservice:** refreshed Starter/Growth/Pro/Enterprise and Freddy AI Copilot add-on; add-on remains separate from core ITSM tiers.
- **191 ManageEngine ServiceDesk Plus:** clarified Cloud vs On-Premises, technician and asset-count dimensions, free Standard allowance, and 30-day trial. Numeric starting price is intentionally not normalized into one value because deployment and asset count change the amount.

## Existing risk controls retained
- **181 NiCE CXone:** published plan amounts are reference signals only; commercial terms are usage/configuration/quote dependent.
- **189 Jira Service Management:** Service Collection bundle and progressive per-agent pricing remain flagged for confirmation; not presented as standalone JSM pricing.
- **193 Atera:** dollar display has no confirmed ISO currency code; normalized numeric prices remain withheld.
- **194 Microsoft Teams:** US dollar symbol is not treated as an ISO currency code; Teams Essentials, Microsoft 365 bundle and Teams Premium add-on remain separate.
- **195 Webex:** US pricing and free-plan limits are retained; translation add-on trial is not treated as a general Webex trial.
- **196 GoTo Meeting:** numeric price remains null because official captured content did not expose the amount.
- **197 RingCentral:** numeric prices remain null until currency code is unambiguous.
- **198 Dialpad:** Connect tiers are distinct from Sell and Support product families.
- **199 8x8 CPaaS:** $500/month is a minimum spend with annual commitment, not a flat plan fee; SMS rates vary by destination.
- **200 Aircall:** core seat plans, AI Voice Agents add-on and usage charges remain separated.

## Remaining work
- Independent reviewer assignment and sign-off for all 20.
- Reconcile unresolved price/currency/seat-count conflicts, especially IDs 181, 189, 193–197.
- Run regression workflows after this batch update and inspect deployment status.
- Do not merge PR #208 or promote to Main/Production based on this checkpoint alone.
