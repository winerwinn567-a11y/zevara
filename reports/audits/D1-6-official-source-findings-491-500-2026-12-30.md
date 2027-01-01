# D1.6 official-source reconciliation — IDs 491–500
**Review date:** 2026-12-30  
**Scope:** Ten catalog profiles, existing evidence/profile batch reconciliation, current official vendor pricing checks, and targeted structured updates.  
**Files updated:** `pricing-2026-12-official-source-089.json`, `pricing-2026-12-official-source-090.json`, `pricing-2026-12-official-source-009.json`.  
**Gate:** all records remain `in_progress`; no claim promoted to independently verified.

## Results by profile

| ID | Vendor | Current official-source finding | Structured disposition |
|---:|---|---|---|
| 491 | UserVoice | [Pricing](https://uservoice.com/pricing): Launch starts USD 1,000/month equivalent with USD 12,000 billed yearly and 20 admins included; Business starts USD 1,833/month equivalent with USD 22,000 billed yearly and 50 admins included; additional admins USD 40/month; Enterprise custom. Annual billing saves 17%. | Preserved annual contract basis and admin allowances. Removed unsupported 30-day self-serve trial assertion; current public page routes to demo and does not state a trial duration. Free-plan status is unknown rather than inferred from absence. |
| 492 | Aha! Roadmaps | [Pricing](https://www.aha.io/roadmaps/pricing): Premium USD 74/user/month monthly or USD 59 annual equivalent; Enterprise USD 124 monthly or USD 99 annual equivalent. Enterprise reviewers/read-only users free. Trial is 30 days with Enterprise features. | Refreshed Premium/Enterprise price options and trial evidence. Enterprise+ $149 is not shown in the current page capture, so its numeric price is held at `requires_confirmation`. Card requirement not established in this capture. |
| 493 | Tempo Strategic Roadmaps | [Pricing](https://www.tempo.io/pricing/roadmaps): Starter USD 19, Business USD 49, Professional USD 99 per editor/month, all billed annually; Enterprise custom. Optional two-way Jira/Azure DevOps sync USD 9/collaborator/month. [Official help](https://help.tempo.io/roadmaps/latest/get-started-with-a-free-trial) states 14-day trial. | Kept annual-only public billing for new plans; added 14-day trial and billing FAQ. Monthly billing may exist only for grandfathered accounts. Card requirement remains unknown. |
| 494 | Userpilot | [Pricing](https://userpilot.com/pricing/): Starter USD 299/month billed annually for up to 2,000 MAUs; Growth from USD 849/month billed annually; Enterprise custom. Growth includes 100,000 free emails/month and 5,000 free session replays/month. | Corrected stale quote-only/null Starter/Growth amounts to published rates. Did not infer a Growth MAU cap from its email or replay allowances. Trial duration and free-plan status remain unknown from current capture. |
| 495 | Appcues | [Pricing](https://www.appcues.com/pricing): Grow from USD 9,000/year, scales with MAUs up to 50,000; Enterprise custom. | Added the disclosed annual starting amount; no monthly billing option or trial duration inferred. Free-plan status remains unknown. |
| 496 | Chameleon | [Plans](https://www.chameleon.io/plans): Pro from USD 750/month for 5,000 MTUs; Growth from USD 1,750/month for 5,000 MTUs billed annually; Enterprise custom. 14-day trial, no card, 10,000 AI credits. [Help Center](https://help.chameleon.io/en/articles/2403321-chameleon-pricing-plans) references a Startup plan but does not publish its current numeric price. | Refreshed Pro/Growth amounts and trial. Held the older USD 279 Startup amount for confirmation because the current public rate card does not show it. Free-plan status remains unknown. |
| 497 | Userflow | [Official FAQ](https://www.userflow.com/faq) and [pricing explainer](https://www.userflow.com/blog/understanding-userflow-pricing): Essentials USD 300/month or USD 240/month billed annually; Studio USD 500/month or USD 400/month billed annually; each includes 1,000 MAUs. Additional MAUs start at USD 40/month per 1,000 and decline to USD 10 at scale. 14-day trial, no card. | Replaced null/dynamic-only price state with published plan rates and monthly/annual options. Added MAU basis and trial evidence. Free-plan status remains unknown rather than assuming no free tier from the calculator page. |
| 498 | SignWell | [Pricing](https://www.signwell.com/pricing/): Free 1 sender/1 template/3 documents monthly; Light USD 12 monthly or USD 10 annual; Business USD 36 monthly or USD 30 annual. New business accounts receive a 7-day paid-feature trial then revert to Free if not upgraded. | Confirmed existing price options and free limits; refreshed trial evidence. Card requirement remains unknown. |
| 499 | Zoho Sign | [Pricing](https://www.zoho.com/sign/pricing.html): Free one user/5 envelopes monthly; Standard USD 10, Professional USD 16 and Enterprise USD 22 per user/month billed annually; 14-day Enterprise trial without a card. Integration/API actions consume Zoho Sign credits; taxes may apply. | Existing plan matrix retained and current official evidence date refreshed. No change to plan prices. |
| 500 | Papersign | [Pricing](https://papersign.com/pricing/): Free 3 signed documents/month; Pro USD 24/user/month or USD 240/user/year (USD 20/month annual equivalent), 10 API signed documents per seat/month; Enterprise custom. | Existing record already reflects the current monthly and annual price options and limits; no duplicate update made. |

## Cross-profile corrections and guardrails

1. UserVoice's prior 30-day trial claim was unsupported by the current public pricing page; it is now unknown.
2. Aha! Enterprise+ is not present in the current public Roadmaps rate card; its old USD 149 amount is held rather than presented as current.
3. Userpilot's live Starter/Growth prices replace a stale quote-only/null-price representation. Email and replay allowances are not MAU limits.
4. Appcues does publish a USD 9,000/year Grow starting price; it should not remain represented as entirely price-undisclosed.
5. Chameleon's current public Pro/Growth rates supersede the older Growth USD 1,250 capture; Startup's older USD 279 figure is withheld pending current confirmation.
6. Userflow's official FAQ/blog disclose numeric Essentials/Studio prices even though the pricing page calculator text is dynamic.
7. Free-plan status is set to unknown where the public source does not explicitly establish absence of a free tier. This avoids unsupported negative claims.
8. Evidence source types were normalized to the schema's supported values. No profile was marked verified; automated validation is still required.

## Scope and next steps

- IDs 491–500: 10/10 records reconciled against existing profile/evidence data; 8 profiles received targeted structured updates, while Zoho Sign and Papersign required no pricing-value change.
- This is official-source reconciliation, not independent claim-level approval. The records remain `in_progress`.
- Run catalog/profile validators and all required regression workflows on the latest PR head. Resolve any schema or evidence-reference errors before treating these changes as accepted.
- Continue with IDs 501–600 only after checking all existing 501–600 source findings and structured batches to avoid duplicate work. Keep PR #208 Draft; no Main merge or Production deployment.
