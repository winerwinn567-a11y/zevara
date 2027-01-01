# D1.6 official-source reconciliation — IDs 1011–1015 (2026-12-31)

**Review date:** 2026-12-31  
**Scope:** Five existing LLM evaluation, gateway and search API products. All five IDs were already in `pricing-2026-12-official-source-1006-1015-001.json`; records updated in place.

## Official-source findings

| ID | Product | Official-source finding | Structured disposition |
|---:|---|---|---|
| 1011 | DeepEval | [Confident AI pricing](https://www.confident-ai.com/pricing): Free $0 forever (2 seats, 1 project, 5 test runs/week, 1 GB observability data/month); Starter $200/month (5 projects, 5 GB, 7,500 evals/month); Team $2,000/month (unlimited projects, 75 GB, 75,000 evals/month); Enterprise custom. Overage $1/GB and $1/1,000 evals. [DeepEval framework page](https://www.confident-ai.com/frameworks/deepeval) confirms DeepEval itself is Apache 2.0 open-source and free. | Split the free DeepEval OSS framework from the separate hosted Confident AI plans. Dollar-symbol paid amounts remain text-only; no ISO currency inferred. |
| 1012 | Ragas | [Official Ragas homepage](https://www.ragas.io/) describes Ragas as an open-source evaluation library; [quickstart](https://docs.ragas.io/en/latest/getstarted/quickstart/) installs locally and uses the buyer's own model-provider key. No separately priced hosted Ragas subscription was found in current official sources. | Kept open-source free status, removed misleading docs URL as pricing page, and held pricing status at requires_confirmation because there is no dedicated official pricing page. |
| 1013 | LiteLLM | [Official pricing](https://www.litellm.ai/pricing): Open Source gateway is free forever to self-host; Enterprise is annual and custom-sized to request capacity, deployment and support, never per token. Instant 30-day Enterprise trial key is offered. | Updated self-hosted free plan, annual custom Enterprise, and 30-day trial. |
| 1014 | Firecrawl | [Official pricing](https://www.firecrawl.dev/pricing), effective 2026-12-21, explicitly states USD: Free 1,000 credits/month; Hobby 5,000 credits $19/month or $16/month billed yearly; Standard 100,000 credits $99/$83; Growth 500,000 credits $399/$333; Scale 1,000,000 credits $749/$599; Enterprise custom. Credit meters differ by endpoint (scrape/crawl/map, search, interact, monitor and agent). | Updated monthly/annual USD price options and limits from the latest official rate card; no free trial inferred from free plan. |
| 1015 | Exa | [Official pricing](https://exa.ai/pricing/): Starter free with $10 credits/month plus $10 bonus and no payment method; Developer pay-as-you-go with Search from $4/1k requests; Growth $1,000/month or $10,000/year; Enterprise custom. Endpoint rates include Lite Search $4/1k, Auto $7/1k, Deep $12/1k, Contents $1/1k pages, Monitors $2/1k requests, Agent $0.012–$1/run, Websets $0.10/ACU + $5/1k searches. [Official changelog](https://exa.ai/docs/changelog) notes the March 2026 pricing update and free keyless MCP quota. | Refreshed usage meters and product-specific rates. Dollar symbols remain text-only because the page does not explicitly identify ISO currency. |

## Additional identity correction — ID 1020

The existing 2026-12-29 source review for ID 1020 already established that LlamaCloud is now called **LlamaParse**. This pricing review was not repeated. The existing profile identity was updated in place to vendor LlamaIndex, product LlamaParse, formerly known as LlamaCloud, with the existing pricing evidence retained.

## Non-repeat check

- IDs 1016–1019 (Tavily, SerpApi, Jina AI, Unstructured) already had live official-source reviews checked 2026-12-29 in the existing profile JSON. Those records were not re-researched or overwritten in this pass.
- No duplicate profile JSON was created. New evidence IDs were added only for IDs 1011–1015 and the LlamaParse identity update for 1020.
- All five reviewed pricing profiles remain `in_progress`; no claims promoted to verified. Ragas remains `requires_confirmation` because no dedicated official pricing page was found.
- Exact-head schema/CI validation is required before QA-complete. No merge to Main or Production deployment performed.

## Next
Reconcile IDs 1021–1030 against every existing manifest and `features/catalog.json` before source review. Do not repeat 1011–1020.
