# D1.6 official-source reconciliation — IDs 1021–1030 (2026-12-31)

**Review date:** 2026-12-31  
**Scope:** Ten existing AI agent and memory products. Nine profiles were refreshed in place; ID 1022 was deliberately skipped because it already had a current official-source review dated 2026-12-29.

## Official-source findings

| ID | Product | Official-source finding | Structured disposition |
|---:|---|---|---|
| 1021 | Vellum | [Current brand pricing](https://www.vellum.ai/pricing) presents a personal AI assistant with Mighty $30/month, Super $100/month and Ultra $200/month. [Developer docs](https://docs.vellum.ai/home/getting-started/overview) still describe the AI development/workflow platform with Prompts, Workflows, Deployments and SDKs. These are different product offers; the assistant prices cannot be transferred to the developer platform. | Kept developer-platform pricing as not public; cleared the misleading pricing-page pointer and recorded the identity/offer mismatch for manual reconciliation. |
| 1022 | PydanticAI | Existing official-source review dated 2026-12-29 confirms the framework is open source; model-provider inference and optional Pydantic Logfire are separate services. | Skipped to avoid repeating completed work. |
| 1023 | CrewAI | [Official pricing](https://crewai.com/pricing): Basic Free with visual editor, AI copilot, GitHub integration and 50 workflow executions/month; Enterprise custom with SSO, RBAC, workload identity, PII redaction and private deployment. Enterprise has a Request trial CTA but no published duration. | Updated Basic and Enterprise; did not invent an Enterprise trial duration. |
| 1024 | Microsoft AutoGen | [Official repository](https://github.com/microsoft/autogen) is archived and no longer maintained; Microsoft provides no fixes/support and advises against production use. [Microsoft Agent Framework](https://learn.microsoft.com/en-us/agent-framework/user-guide/overview) is the direct successor. | Marked lifecycle discontinued and pricing outdated; preserved archived source as free/legacy and recommended successor reference. |
| 1025 | Agno | [Official pricing](https://www.agno.com/pricing): runtime/serving is free and open source; Free control plane $0/month; Pro $150/month with one live AgentOS connection and 3 seats; Enterprise custom annual. Add-ons: $30/seat, $95/live connection and $300/month SAML SSO. Free-trial CTA has no published duration. | Refreshed control-plane pricing and separated it from free runtime; trial duration remains unknown. Dollar symbols are not ISO-qualified. |
| 1026 | Mastra | [Official pricing](https://mastra.ai/pricing): Free $0/workspace/month (100K observability events, 10 GB egress, 5 connections); Starter $25/workspace/month; Team $250/workspace/month; Enterprise custom. Compute, connections, egress and observability events have separate overage rates. | Refreshed per-workspace pricing and usage overages; dollar symbols remain text-only. |
| 1027 | Letta | [Official pricing](https://docs.letta.com/pricing): Free up to 3 stateful agents with BYO keys; Pro $20/month includes $20 credits and up to 20 agents; Teams Pro $20/seat/month; Enterprise custom. | Refreshed plans and credit inclusions; dollar symbols remain text-only. |
| 1028 | Zep | [Official pricing](https://www.getzep.com/pricing/): Free 10,000 credits/month with no rollover; Flex $125/month with 50,000 credits and $25/10k overage; Flex Plus $375/month with 200,000 credits and $75/40k overage; Enterprise custom. Each Episode up to 350 bytes uses one credit; retrieval/storage/users are unmetered. Agent Skills promotion ends 2027-01-04. | Refreshed credit metering and rollover; noted temporary promotion expiry; dollar symbols remain text-only. |
| 1029 | Mem0 | [Official pricing](https://mem0.ai/pricing): Free and Custom. First 30 days include 10,000 adds and 1,000 retrievals/month with model calls on Mem0; with own LLM key, 50,000 adds and 10,000 retrievals/month. Usage beyond limits is billed with a user-set monthly cap. | Refreshed free usage and metered overage; no separate timed trial or public paid numeric price inferred. |
| 1030 | Cognee | [Official pricing](https://www.cognee.ai/pricing): Standard $0/month with $10 starting usage credit, then $0.10/1M tokens; Premium $99/month with $10 starting credit; Business $499/month with $250 monthly usage credit; all then $0.10/1M tokens. [Cloud docs](https://docs.cognee.ai/cognee-cloud/overview) also state additional workspace $5/month and optional Premium Ontology $99/month. | Refreshed cloud tiers and token billing; preserved self-hosted open-source separately. Dollar symbols remain text-only because ISO currency is not explicit. |

## Reconciliation and safeguards

- IDs 1021–1030 were all found in the existing manifests; no new profile JSON was created.
- ID 1022 was not modified because its official-source review was already refreshed 2026-12-29.
- ID 1024 AutoGen lifecycle was changed to discontinued because the official Microsoft repository is archived; Microsoft Agent Framework is the successor.
- ID 1021 Vellum price page and developer docs describe different offers; no assistant price was imported into the developer-platform profile.
- New evidence IDs `official-pricing-refresh-{1021,1023,1025,1026,1027,1028,1029,1030}-2026-12-31` plus distinct supporting docs IDs were added and linked to existing plans.
- All reviewed profiles remain `in_progress` except AutoGen lifecycle is recorded as discontinued; no profile was promoted to verified. Exact-head CI/schema validation required. No merge to Main or Production deployment performed.

## Next
Reconcile IDs 1031–1040 against all existing manifests and `features/catalog.json` before source review. Do not repeat 1022 or create duplicates.
