# D1.6 official-source reconciliation — IDs 381–390 (2026-12-27)

Ten profiles checked against current official pricing pages, documentation and changelog. This is vendor-source reconciliation, not independent human approval. All remain `in_progress`.

| ID | Product | Official-source findings and disposition |
|---:|---|---|
| 381 | AssemblyAI | Pre-recorded STT 3.7 $0.21/audio hour; Universal-2 $0.15; Realtime STT $0.30; Realtime Agent $0.45; Dictation $0.62. Add-ons separately: async diarization $0.02, streaming $0.12, Medical/Vet $0.15, Voice Focus $0.10/hour. $50 free transcription credits, no card. Corrected async vs streaming add-on. Source: https://www.assemblyai.com/pricing/ |
| 382 | Cartesia | Free 20K speech credits/month and $1 agent balance; Pro $5/month with 100K credits and $5 agent balance; Startup $49 with 1.25M credits; Scale $299 with 8M. Managed Agents $0.03/minute; US Cartesia phone numbers add $0.014/minute. Updated stale credit allowances. Source: https://www.cartesia.ai/pricing |
| 383 | Speechmatics | Pre-recorded: Melia 1 $0.16/hr, Enhanced $0.50, Oak 1 Medical $0.20, Standard $0.30. Real-time: Melia 1 $0.27, Enhanced $0.54, Oak 1 $0.31, Linden 1 $0.20, Standard $0.30. $100 starter credits; TTS $0.011/1K chars, first 1M free. Corrected Standard and Linden rates. Source: https://www.speechmatics.com/pricing |
| 384 | LangChain | Open-source LangChain framework remains MIT-licensed and free; LangSmith is a separate paid product (ID 385). No subscription fee attributed to the framework. Source: https://github.com/langchain-ai/langchain |
| 385 | LangSmith | Developer $0/seat (one seat), 5K traces/month, 7 LSUs/org/month; Plus $39/seat/month, 10K traces/month, 37 LSUs/org/month, one small serverless Agent Server; Enterprise custom. Engine $1/LSU; extra resources separately metered. Developer offer currently free for new users through Dec 31, 2026. Source: https://www.langchain.com/pricing |
| 386 | LlamaParse | Pay-as-you-go $0/month with 10K credits/month then $1.25/1K; Pro $500/month with 500K credits/month then $1/1K; 800K bonus is one-time and eligibility-limited; Enterprise custom. Updated Pro included credits and overage rates. Source: https://www.llamaindex.ai/pricing |
| 387 | Dify | Sandbox Free: 500 app runs/month, 200 one-time AI credits, 1 member, 5 apps, 50 docs, 50MB vector storage, 1K one-time triggers. Professional $59/month or $590/year, 5K credits/month, 3 members, 50 apps; Team $159/month or $1,590/year, 10K credits/month, 50 members, 200 apps. Source: https://dify.ai/pricing/dify-cloud |
| 388 | Langflow | Core Langflow remains MIT-licensed and free to self-host; IBM support and managed hosting are separate and no standalone public price was established. Source: https://www.langflow.org/ and https://www.ibm.com/products/langflow |
| 389 | Relevance AI | Free plan retired. Pro $29 monthly/$19 annual equivalent; Team $349 monthly/$234 annual equivalent; Enterprise custom. Actions and Vendor Credits are separate meters; BYOK available. Source: https://relevanceai.net/docs/get-started/pricing |
| 390 | Gumloop | Current public pricing page shows Enterprise Custom Pricing, while changelog confirms Solo/Team consolidated into Pro and current Free/Pro usage tiers remain. Public self-serve Pro price/credit allowance is not shown; legacy $37/20K credits is not presented as current. Set Pro price to null and status `requires_confirmation`. Sources: https://www.gumloop.com/pricing and https://www.gumloop.com/changelog |

## Batch disposition
- IDs 381–390: 10/10 official-source reconciliations recorded.
- Major corrections: AssemblyAI add-on units; Cartesia credit allocations; Speechmatics realtime rates; LangSmith included LSUs; LlamaParse Pro 500K credits and $1/1K overage; Dify Sandbox and paid plan limits; Gumloop current Pro price remains unconfirmed.
- Static consistency check: no duplicate evidence IDs and no missing evidence references.
- Latest edits have no confirmed GitHub Actions run; this batch is not CI-passed. No profile marked independently verified.