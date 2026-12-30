# D1.6 official-source reconciliation — IDs 1031–1040 (2026-12-31)

**Review date:** 2026-12-31  
**Scope:** Ten local inference and open-source AI developer tools. Nine profiles refreshed in place; ID 1040 was skipped because its official-source review was already refreshed 2026-12-29.

## Official-source findings

| ID | Product | Official-source finding | Structured disposition |
|---:|---|---|---|
| 1031 | DSPy | [Official repository](https://github.com/stanfordnlp/dspy) remains MIT-licensed and distributes the dspy package. No paid DSPy framework subscription is published; model API and compute charges are separate. | Confirmed free open-source framework; no paid plan inferred. |
| 1032 | Instructor | [Official site](https://www.useinstructor.com/) says the Python library is open-source and free under MIT license. No paid core-library subscription is published. | Confirmed free library; model-provider usage is separate. |
| 1033 | Outlines | [Official repository](https://github.com/dottxt-ai/outlines) describes the open-source structured-generation framework. The .txt API is a separate commercial/early-access service and is not part of this profile. | Kept Outlines free OSS; no .txt API price imported. |
| 1034 | vLLM | [Official repository](https://github.com/vllm-project/vllm) describes an open-source inference engine. Hardware, cloud GPU and third-party managed inference are separately billed. | Confirmed free project; no subscription price. |
| 1035 | SGLang | [Official repository](https://github.com/sgl-project/sglang) describes an open-source inference framework for LLMs and multimodal models. Hardware and hosted deployment costs are separate. | Confirmed free project; no subscription price. |
| 1036 | LM Studio | [Official blog](https://lmstudio.ai/blog/free-for-work) states the local LM Studio application is free at home and at work. The current [pricing page](https://lmstudio.ai/pricing) is branded Bionic and lists Bionic+ $20 USD/month and Pro $100 USD/month for cloud inference; those are not prices for the LM Studio local desktop application. | Kept LM Studio app free and separated Bionic cloud inference. No Bionic prices linked to the LM Studio app plan. |
| 1037 | Jan | [Official site](https://www.jan.ai/) describes Jan as free and open source; local model inference uses the user's hardware and external model-provider connections are billed by those providers. | Confirmed free desktop app; no Jan subscription or hosted price identified. |
| 1038 | GPT4All | [Official repository](https://github.com/nomic-ai/gpt4all) describes GPT4All as open source and available for commercial use; no paid application subscription is published. Model licenses and local hardware requirements vary. | Confirmed free application; Nomic's separate hosted platform prices are not imported. |
| 1039 | AnythingLLM | [Official Cloud pricing](https://anythingllm.com/cloud): Basic $50/month for a private instance, custom subdomain, RAG, agents and workflows; Pro $99/month with higher performance and 72-hour support SLA; Enterprise custom with on-prem deployment, integrations, SSO and RBAC. [Homepage](https://anythingllm.com/) confirms desktop/self-hosted MIT-licensed free product. Cloud does not include a built-in LLM; user brings a provider. | Refreshed free self-hosted and paid hosted Cloud tiers. Dollar symbols remain text-only because ISO currency is not explicit. |
| 1040 | Open WebUI | Existing official-source review was refreshed 2026-12-29. | Skipped to avoid repeating completed work. |

## Validation and safeguards

- IDs 1031–1039 were updated in place in existing manifests; ID 1040 was not touched.
- New evidence IDs for 1031–1035 and 1037–1039 were added; LM Studio's Bionic evidence is kept separate from its local-app plan.
- Products with no dedicated pricing page remain not_public; no unsupported pricing page was invented.
- LM Studio/Bionic are kept separate; AnythingLLM desktop/self-hosted and managed Cloud are separate tiers.
- All refreshed profiles remain in_progress; no claims promoted to verified. Exact-head CI/schema validation required. No merge to Main or Production deployment performed.

## Next
Reconcile IDs 1041–1050 against every existing manifest and features/catalog.json. The 100-profile integrity audit 944–1043 includes these IDs, but it is not a substitute for current official-source review. Do not duplicate records.
