# D1.6 independent pricing-context review — cohort 401–500
**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 23:22:05 UTC.  
**Scope:** 100 catalog profiles, 663 candidate signals, reconciliation of existing profile/source packets, and 11 current official-page cross-checks.  
**Gate:** only the CodeRabbit profile (ID 410) received a narrowly scoped evidence update; no claim was promoted to independently verified.

## Cohort inventory
- 100/100 IDs mapped to existing profile batches. No new duplicate profile batch created.
- 663 candidate signals: 230 price, 20 free-plan, 51 free-trial, 114 usage-limit, 191 billing-interval, 57 custom-quote.
- Queue states: 71 `candidate_signals_needs_review`; 6 `requires_confirmation`; 3 `profile_evidence_matched_pending_independent_review`; 10 `no_reachable_source`; 9 `pricing_page_reachable_no_signals`; 1 `homepage_only_needs_pricing_source`.
- Existing source excerpts for IDs 404–503 were retrieved from the completed 26-Dec batch; no new scrape was run for those excerpt files. Profile drafts in batches 071–090 already include extensive official evidence checked 27–29 Dec. This report reuses that work rather than repeating it.
- The queue is a dated extraction worklist, not verified/publishable pricing data.

## Current official-page cross-checks

| ID | Vendor | Official source findings | Disposition |
|---:|---|---|---|
| 401 | TestRail | [Pricing](https://www.testrail.com/pricing/): Essentials $22/user/month billed annually (Cloud only, up to 5 users); Professional card shows $38/user/month annual, but FAQ says $39; Enterprise $78/user/month annual. Page says start free/no card. | Preserve the conflict. Existing profile correctly keeps Professional numeric price null and status `requires_confirmation`; do not select $38 or $39 without vendor clarification. |
| 402 | Qase | [Pricing](https://www.qase.io/pricing/): Free $0/user/month; Teams $35/user/month billed yearly or $42 monthly; yearly saves 17%; 14-day Teams trial with no card; collaborator seats $10/user/month; extra AI credits $0.40 each. | Existing profile matches current public values. Keep tester seats distinct from collaborator seats and preserve annual/monthly options and trial conditions. |
| 405 | Applitools | [Platform pricing](https://applitools.com/platform-pricing/): Starter $667/month paid annually, unlimited users, 100,000 component checkpoints or 1,000 page checkpoints. Professional and Enterprise custom; their page gives active-page/component starting thresholds. | Existing profile matches; trial duration and card requirement remain unknown because the public capture does not state them. |
| 406 | Snyk | [Plans](https://snyk.io/plans/): Free $0/month; Team starts at $25/month for up to 10 developers; Free and Team have different product test/project limits; Enterprise is credit-based. | Preserve $25 as a team-level starting fee for up to 10 developers, not per-seat price. Enterprise credit rate card is a separate commercial model. |
| 407 | SonarQube | [Plans and pricing](https://www.sonarsource.com/plans-and-pricing/): Cloud Free supports private projects up to 50K LOC; Cloud Team starts at $34/month up to 100K private LOC; 14-day trial/no card. Self-hosted Server editions are separate per-instance annual quote products. Gitar AI Code Review is separately listed at $20/user/month annual. | Existing profile correctly separates Cloud, Server and Gitar. Do not merge Gitar into SonarQube subscription pricing. |
| 408 | Semgrep | [Pricing](https://semgrep.dev/pricing/): Free up to 10 repos and 10 contributors, includes Code and Supply Chain; Teams Code and Supply Chain $30/contributor/month each; Secrets $15/contributor/month; Enterprise custom. | Modular product prices; do not sum modules unless selected. Free and Teams AI-credit allocations are distinct. |
| 410 | CodeRabbit | [Pricing](https://www.coderabbit.ai/pricing): Individual developers receive 50 Carrot credits ($50 value) every month; 1 Carrot = $1; Essentials starts at 1 Carrot/review; public-repository reviews have separate rate limits. | **Structured profile updated** in `pricing-2026-12-official-source-072.json`: added separate Individual Developer free monthly-credit allocation and evidence dated 2026-12-30. Kept Open Source public-repo eligibility and organization pay-per-review plans distinct. Profile remains `in_progress`; no claim verified. |
| 411 | Graphite | [Pricing](https://graphite.com/pricing): Hobby free; Starter $20/user/month billed annually; Team $40/user/month billed annually; Enterprise custom. Team includes unlimited AI reviews; annual billing toggle indicates 20% off. | Keep per-user basis and annual commitment explicit; don't infer monthly-billing amounts from the annual toggle. |
| 413 | Chainguard | [Pricing](https://www.chainguard.dev/pricing): Starter $0/month, no card, 5 users, 5 container images, 100GB downloads, 50K dependency pulls, 1M tokens, 100GB private artifact storage. Team $500/month; Enterprise custom. | Preserve usage caps and flat Team fee; do not misrepresent $500 as per-user. |
| 414 | Harness | [Pricing](https://www.harness.io/pricing): Free $0/month, no card, up to 25 users and 1,000 units/month; Enterprise custom. Unit overage is billed pay-as-you-go; unused prepaid units expire at annual contract end; free units reset monthly. | The $100/$80/$66.67/$50 signals in the queue are unit-rate-card conversion factors, not plan prices. Keep units, rate card and plan fees separate. |
| 415 | Buildkite | [Pricing](https://buildkite.com/pricing/): Free $0, up to 5 users, 10 concurrent jobs, 2,000 Linux vCPU minutes/month, 250K test executions/month and 1GB traces/month. Pro $30/active user/month, up to 50 users and 4,000 included Linux AMD64 vCPU minutes/month. Both Free and Pro have a 30-day all-access trial, no card. | Preserve Pro active-user basis, included compute and trace limits; trial is not a permanent paid plan. Enterprise custom. |

## Reused existing profile evidence (not recaptured)
- **403 mabl:** existing official evidence says one annual credit-based custom subscription; cloud test runs consume credits while local/CI runs and users are unlimited; 14-day full-feature trial, no card.
- **404 Testim:** existing official documentation distinguishes free Community usage and paid parallelization-hour model; trial activation is not safe to advertise while vendor status reports signup issues.
- **409 Aikido Security:** existing profile shows Developer free for 2 users; paid amounts are total team fees including 10 users, not per-seat. The queue's reachable/no-signal status is stale relative to the existing dated profile evidence; no duplicate recapture was made.
- **412 Checkmarx:** existing matched evidence remains pending independent review; quote-only state should not be converted to a numeric price.
- Source excerpts for the remaining IDs 416–500 were already captured in the dated 26-Dec excerpt files. Their current queue states are not re-labeled from this contextual pass alone.

## High-risk extraction patterns
1. **Conflicting vendor copy:** TestRail Professional card $38 vs FAQ $39; retain unknown numeric field and confirmation state.
2. **Team price vs per-seat:** Snyk $25/month is for up to 10 developers; Chainguard Team $500/month is a flat plan; neither is a per-seat rate.
3. **Modular product pricing:** Semgrep Code/Supply Chain/Secrets are separately priced; SonarQube Cloud, Server and Gitar are distinct product families.
4. **Usage credits vs subscription price:** Harness unit rates are not plan prices; CodeRabbit Carrots are per-review credits, while individual monthly credits are a separate free allocation.
5. **Trial vs permanent free:** Qase and Buildkite have trials alongside permanent free plans; Testim trial activation is subject to a vendor signup issue.
6. **Plan capacity basis:** Applitools checkpoint thresholds, Chainguard downloads/tokens/storage, and Buildkite vCPU minutes/executions/traces must remain separate limits.

## Remaining work in IDs 401–500
- The 11 current-page cross-checks do not verify all 663 candidate signals.
- 71 profiles still have candidate signals, 6 require confirmation, 3 matched-evidence profiles await independent review, 10 have no reachable source, 9 have reachable pages with no extracted signals, and 1 needs pricing-source discovery in the 29-Dec queue snapshot.
- Resolve TestRail's $38/$39 inconsistency through a vendor clarification or preserve unknown; inspect no-source/no-signal cases without repeating existing 26-Dec source captures.
- Review the remaining 89 profiles against their already-captured evidence in the exact plan/product, billing, region, currency, user/seat, usage and trial context. Do not treat page reachability or candidate extraction as independent verification.
- Only ID 410 received a structured profile update in this pass; its review state remains `in_progress`. No other profile JSON changed and no claim was promoted to `verified`.
- Re-run full-catalog audit/queue after the structured update; keep PR #208 Draft and do not merge/deploy Production before all independent claim review and visual QA gates pass.
