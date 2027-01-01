# D1.6 independent pricing-context review — cohort 301–400
**Review date:** 2026-12-30  
**Queue:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** 100 catalog profiles, 705 candidate signals, 13 current official-page context checks.  
**Gate:** contextual review only; no profile JSON changed and no candidate claim promoted to `verified`.

## Cohort inventory
- 100/100 IDs mapped.
- 705 candidate signals: 275 price, 31 free-plan, 166 usage-limit, 160 billing-interval, 48 custom-quote, 25 free-trial.
- Queue states: 65 candidate-signals-needing-review; 8 reachable pricing pages/no extracted signals; 4 matched-evidence profiles pending independent review; 12 no reachable source; 7 homepage-only/source discovery; 4 require confirmation.
- Existing `profileBatch` references show previous source captures in batches 051–070 and older batch 101–120. This is a current-page context review, not 100 newly researched or independently verified profiles. Do not repeat original capture batches.
- Extraction and page reachability are not claim verification.

## Current official-source cross-checks

| ID | Vendor | Current official-page findings | Disposition |
|---:|---|---|---|
| 301 | Cloudflare | [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/): Free 100,000 requests/day and 10 ms CPU/request. Standard 10M requests/month then $0.30/additional million; 30M CPU ms/month then $0.02/additional million; up to 5 min CPU/invocation (30s default). $5/month minimum charge applies across documented Workers/Pages Functions/KV/Hyperdrive/Durable Objects usage. | $5 is not a simple flat Workers subscription. Separate Free daily limits, paid monthly allowances, CPU and related product meters. |
| 302 | Render | [Pricing](https://render.com/pricing): $15 new-customer credit is promotional, not plan price. Compute table: Free 512MB/$0; 0.5 CPU/512MB $7/mo; 1 CPU/2GB $25/mo; higher tiers scale by CPU/RAM; SSD $0.25/GB-month. | Queue's $15 signal is promo credit. Price per service/resource size; separate storage and promo credit. |
| 303 | Railway | [Plans](https://docs.railway.com/pricing/plans): Free $0 with $5 monthly usage/no card; Hobby $5/mo; Pro $20/mo; Enterprise custom. Subscription fee offsets usage; RAM $10/GB-month, CPU $20/vCPU-month, egress $0.05/GB, volume $0.15/GB-month. | Preserve minimum commitment and included-usage relationship; don't double-count subscription plus same credit. |
| 304 | Fly.io | [Pricing](https://fly.io/pricing/): Free $0 includes $5 usage but card required for monthly $5 credit; Developer $0 plus usage; Team $250/mo includes $150 usage. Machines billed by second; storage and egress separate. | Do not call Free no-card. Separate Developer and Team; compute preset/region drive cost. |
| 308 | PlanetScale | [Pricing](https://planetscale.com/pricing): Vitess from $39/mo; Postgres single node from $5/mo; HA Postgres from $15/mo (1 primary + 2 replicas); Metal from $50/mo. Resource-based compute/topology/storage/backup/egress/add-ons. | Product-specific starts, not one universal PlanetScale tier. Keep Vitess and Postgres product families, HA and Metal distinct. |
| 309 | CockroachDB | [Cloud pricing](https://www.cockroachlabs.com/cockroachdb/pricing/): Basic $0/mo (50M RUs + 10 GiB free); Standard starts $0.18/hour for 2 vCPUs; Advanced starts $0.60/hour for 4 vCPUs. Try free with $400 credits; no card for Basic/Standard. | Queue's $0.092/vCPU-hour and $0.162 don't directly match current tier headlines. Do not overwrite until determining legacy value vs workload estimate/unit conversion. |
| 310 | Pinecone | [Pricing](https://www.pinecone.io/pricing/): Starter free; Builder $20/mo flat; Standard $50/mo minimum usage + 3-week trial/$300 credits; Enterprise $500/mo minimum. Database meters storage, read/write units, egress and separate AI services; rates vary by cloud/region. | $300 is trial credit, not plan price; $50 is minimum usage, not flat cap. Separate plan and usage dimensions. |
| 311 | Weaviate | [Pricing](https://weaviate.io/pricing.html): page distinguishes managed Cloud and Self-managed. Self-managed section has forever-free option; Flex starts $45/mo pay-as-you-go; hosted embeddings have separate token rates. | Don't mix self-managed licensing, managed-cloud compute and hosted embeddings. $45 is a cloud entry point, not universal DB cost. |
| 314 | Milvus / Zilliz Cloud | [Zilliz pricing](https://zilliz.com/pricing): Free $0 includes 5GB and 2.5M vCUs/mo; Standard from $0/mo serverless or $126/mo dedicated, 30-day trial; Enterprise has separate dedicated rates. | Catalog product is Milvus; this is managed Zilliz Cloud pricing. Keep open-source Milvus distinct from commercial managed plans; serverless vs dedicated. |
| 316 | Typesense | [Cloud calculator](https://cloud.typesense.org/pricing/calculator): dedicated cluster depends on RAM, vCPU/node, HA, Search Delivery Network and region; free cluster option. Help article lists hourly cluster fee, bandwidth, optional backup storage, extra disk and support. | Queue's $1k/$2k/$3k monthly strings are Algolia migration-spend thresholds, not Typesense tiers. Use calculator for a specified configuration. |
| 317 | Elastic Cloud Hosted | [Pricing](https://www.elastic.co/pricing/cloud-hosted): Standard from $99/mo and free trial; page separates Hosted, Serverless and self-managed. | $99 is advertised starting point, not universal workload quote. Trial duration/card terms not established by capture. |
| 320 | New Relic | [Pricing](https://newrelic.com/info/pricing), updated 2026-12-21: perpetual Free has 100GB ingest/mo, 1 full-platform user, unlimited basic users, 8+ days default retention, 500 synthetic checks. Original ingest $0.40/GB above free; Data Plus $0.60/GB; EU storage +$0.05/GB-month. Core users $49/user; full-platform Standard $10 first/$99 additional (max 5); Pro $349/user annual or $418.80 monthly pay-as-you-go. | Usage + role-based model, not simple per-seat. Separate ingest, role, edition, retention and EU storage. |
| 326 | CodeSandbox | [Pricing](https://codesandbox.stream/pricing): says CodeSandbox is now part of Together AI and highlights SDK. Build $0, up to 5 members; Scale from $170/mo/workspace with 160 VM-credit hours; on-demand VM credits $0.15/hour; up to 20 members. | Product identity changed: page describes SDK Editor/SDK plans, not necessarily legacy browser IDE. Do not map SDK prices to legacy product without identity reconciliation. |

## High-risk extraction patterns
1. Promo credit vs price: Render $15 is new-customer credit; Pinecone $300 is trial credit.
2. Minimum usage vs flat fee: Railway, Pinecone and Fly.io apply fees/credits to usage; don't double-count.
3. Usage meters: Cloudflare, CockroachDB, Pinecone, New Relic and Typesense require exact units, configuration, region or included thresholds.
4. Product identity/deployment: PlanetScale has several database products; Weaviate managed vs self-managed; Milvus vs Zilliz Cloud; CodeSandbox now emphasizes SDK products.
5. Marketing numbers: Typesense $1k/$2k/$3k are Algolia spend comparisons, not Typesense list prices.
6. Unit mismatch: CockroachDB queue values per vCPU-hour differ from current 2-vCPU/4-vCPU tier headlines; preserve exact basis pending reconciliation.
7. Trial/card: Fly.io monthly $5 credit requires a card; CockroachDB Basic/Standard no-card; Elastic page capture doesn't establish trial duration/card policy.

## Remaining work in IDs 301–400
- These 13 checks are contextual cross-checks, not verification of all 705 signals.
- 65 profiles remain with candidate signals; 4 matched-evidence profiles need independent review; 4 require confirmation; 8 reachable/no-signal; 7 need pricing-source discovery; 12 no reachable source in the dated queue.
- Follow up on CockroachDB unit mismatch, Cloudflare related-product scope, CodeSandbox identity, Typesense calculator configuration, and no-signal pages without repeating capture batches.
- Keep unsupported values unknown or `requires_confirmation`; no claim is verified by extraction or reachability.
- No profile JSON changed. Re-run full-catalog audit/queue after supported profile-field updates.
