# D1.6 official-source reconciliation — IDs 361–370 (2026-12-27)

Ten profiles checked against current official pricing/help pages. This is vendor-source reconciliation, not independent human approval. All profiles remain `in_progress`; no profile is marked independently verified.

| ID | Product | Official-source findings and disposition |
|---:|---|---|
| 361 | Napkin AI | Free 500 AI credits/week; Plus $9/person/month with 10K credits/month; Pro $22/person/month with 30K; annual billing saves 25%. Paid teamspaces share credit allowance; top-ups do not expire. Updated official evidence. Source: https://www.napkin.ai/pricing/ |
| 362 | Pitch | EUR storefront: Free up to 5 members with 500 one-time AI credits; Plus €10/member/month annual equivalent (1 seat); Team €15 (up to 25); Business €20 (up to 200); Enterprise custom. Paid tiers share 750 AI credits/month; annual saves 17%. Source: https://pitch.com/pricing |
| 363 | Prezi | Basic Free; Standard $7/month equivalent billed annually ($84/year) with 500 AI credits; Plus $19 ($228/year); Premium $29 ($348/year); paid individual plans advertise 14-day trial. Card requirement not stated. Source: https://prezi.com/pricing/ |
| 364 | Mentimeter | Free 50 participants/month plus one unlimited-participant session/month; Basic $14/presenter/month annual; Pro $28/presenter/month annual; Enterprise custom. Education prices separate. Source: https://www.mentimeter.com/plans |
| 365 | Slido | Basic free; annual Engage $210, Professional $900, Enterprise $2,400, paid upfront. One-time events up to 7 days: $60/$240/$1,000. 30-day money-back guarantee is not a free trial. Source: https://www.slido.com/pricing |
| 366 | Jotform | Starter free (5 forms, 100 submissions/month); Bronze $39 monthly/$34 annual equivalent; Silver $49/$39; Gold $129/$99; Enterprise custom. Excluded temporary promotions. Source: https://www.jotform.com/pricing/ |
| 367 | SurveyMonkey | Individual Basic Free; Standard $149/month; Advantage $468/year; Premier $1,668/year; overage up to $0.15/response. Team Advantage/Premier official pages conflict ($27/$50 vs $30/$92 per user/month), so numeric team prices remain null and plan status requires confirmation. Source: https://www.surveymonkey.com/pricing/individual/ and https://www.surveymonkey.com/pricing/teams/ |
| 368 | Qualtrics | Free account: 3 active surveys, 30 questions/survey, 500 total responses, 8 question types. Strategic Research self-serve $420/month or $5,040/year for 1,000 shared responses and 23 question types. Broader XM enterprise suites custom. Source: https://www.qualtrics.com/buy-online/ |
| 369 | Alchemer | Collaborator $55/user/month or $315/year; Professional $165/month or $1,075/year; Full Access $275/month or $1,895/year; Business Platform custom. Official help article describes 7-day trial but is older; card requirement and current trial restrictions remain unknown. Source: https://www.alchemer.com/plans-pricing/ and https://help.alchemer.com/help/trial-features |
| 370 | Cohere | Trial API keys are free but rate-limited/non-production; Production API usage-based by model/token. Model Vault pricing is now GPU-hour/replica-based. Captured on-demand rates per GPU range from L4 $3/hour to GB200 $12.50/hour; temporary promotional rates through 2027-03-31 range from $1 to $10/hour. Replaced legacy per-model instance rows with current GPU-based pricing. Source: https://cohere.com/pricing |

## Batch disposition
- IDs 361–370: 10/10 official-source reconciliations recorded.
- Important corrections: exact Qualtrics Free limits; SurveyMonkey Team price conflict is now explicit; Slido refund guarantee is not a trial; Jotform promotional pricing excluded; Cohere Model Vault pricing normalized to current GPU-hour model.
- Static consistency check: no duplicate evidence IDs; no unresolved evidence references after Prezi trial-reference repair.
- Automated CI did not trigger for the latest commits; this batch is not CI-passed. No profile marked independently verified.