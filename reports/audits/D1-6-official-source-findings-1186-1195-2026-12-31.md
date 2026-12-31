# D1.6 official-source pricing refresh — IDs 1186–1195 (2026-12-31)

**Scope:** Nine existing profiles were refreshed in place. ID 1188 (Principle) was excluded because its official-source record was already matched in earlier work. No new profile records were created.

| ID | Product | Official-source findings | Structured treatment |
|---:|---|---|---|
| 1186 | Locofy | [Pricing](https://www.locofy.ai/pricing): 7-day Hobby evaluation, Hobby displayed $40/month, Pro $80/month, Enterprise custom. [Terms](https://www.locofy.ai/terms-and-conditions) explicitly say valid payment method is required and trial auto-converts to US$40/month unless cancelled. | No permanent free plan; 7-day trial. Normalized Hobby as USD from explicit US$ terms; Pro remains text-only because ISO currency is not separately established. |
| 1187 | Abstract | [Official pricing](https://www.goabstract.com/pricing) now lists two distinct product families: Notebooks (Free forever, Pro $29/contributor/month annual or $32 monthly, Enterprise $49 annual) and Branches (Sketch design version control). Branches Pro appears with conflicting $35/$44 and $32/$40 price/storage variants. | Kept Notebooks and Branches separate; all dollar amounts remain text-only due no explicit ISO code. Trial CTA exists for Notebooks Pro but duration/card terms are unknown. Branches pricing conflict is preserved as a confirmation issue, not averaged. |
| 1188 | Principle | Previously matched official pricing source; not re-reviewed in this batch. | Excluded to avoid duplicate work. |
| 1189 | Origami Studio | [Official project site](https://origami.design/) announces Origami Studio is now open source and offers source download; [official repository](https://github.com/facebookincubator/origami-oss) documents the code. | Free/open source, no paid plan or pricing page. Marked `not_public`; no numeric zero price or timed trial inferred. |
| 1190 | Lyssna | [Official pricing](https://www.lyssna.com/pricing/) and [official help](https://help.lyssna.com/en/articles/4953377-plan-and-pricing-overview) explicitly state USD: Free $0, Growth $199/month or $166/month on annual billing ($1,990/year), Enterprise custom. Panel recruitment credits are charged separately. | USD normalized only because vendor help explicitly identifies currency. Free is ongoing; no separate timed trial stated. |
| 1191 | Useberry | [Official pricing](https://www.useberry.com/pricing/) explicitly displays EUR: Free €0, Growth €83/month billed yearly (€996/year), Business €659/month billed yearly (€7,908/year), Enterprise custom. | EUR normalized; seat and response customization noted. Free plan is distinct from a timed trial; trial remains unknown. |
| 1192 | Optimal Workshop | [Pricing](https://www.optimalworkshop.com/pricing): Starter displayed $199/month billed annually, Enterprise custom. [Official help](https://support.optimalworkshop.com/en/articles/2626911-the-difference-between-optimal-s-paid-subscription-plans) confirms no permanent free plan and a 7-day trial; trial excludes Interviews, permits up to nine invited teammates and shows results from two participants. | No permanent free plan; 7-day trial. Dollar amount remains text-only because ISO currency is not explicit. Recruitment credits are separate. |
| 1193 | Dovetail | [Dovetail One pricing](https://dovetail.com/pricing/): Bronze displayed $4,800/year platform fee for five users plus credits at 15 cents each; Silver and Gold custom; Gold includes a 30-day trial. | Updated to current Dovetail One product; Bronze is platform + usage credits, not flat per-seat. Dollar/cents amounts remain text-only; no legacy plans reused. |
| 1194 | Condens | [Official pricing](https://condens.io/pricing/): Lite €15/month or €165/year; Business €500/month billed yearly (€6,000/year); Enterprise custom. Extra contributors €15/month (Lite) or €85/month (Business). 15-day trial. | EUR normalized; contributor add-ons and 15-day trial recorded. |
| 1195 | EnjoyHQ | [Official help](https://help.usertesting.com/hc/en-us/articles/11880379082525-An-Overview-of-EnjoyHQ) and [UserTesting plan page](https://www.usertesting.com/plans) confirm EnjoyHQ remains within the UserTesting suite; current UserTesting pricing is customized and trials/demos are by request. No separate EnjoyHQ public price is published. | Kept standalone EnjoyHQ pricing `not_public`; did not copy UserTesting prices or imply that a parent-suite trial is an EnjoyHQ-specific trial. |

## Manifest update and safeguards

- Updated in place: `reports/enrichment-batches/pricing-2026-12-official-source-1186-1195-001.json`.
- Refreshed IDs: 1186, 1187, 1189, 1190, 1191, 1192, 1193, 1194 and 1195 (9 profiles).
- ID 1188 excluded because prior work already matched it.
- Added official-source evidence IDs dated 2026-12-31 and linked plan, free-plan, trial and trial-details fields to evidence.
- USD/EUR normalization is limited to explicit vendor evidence. Dollar-only and conflicting Abstract amounts remain text-only.
- All nine profiles remain `in_progress`; no claim promoted to verified and no reviewer identity invented.
- No Main merge, Production deployment, paid service or upgrade.

## QA

Run exact-head catalog/profile schema and pricing audits, BENITEZH and Zevara regressions, then full-catalog source audit and queue persistence. Generated audit/queue artifacts must match the final exact head.
