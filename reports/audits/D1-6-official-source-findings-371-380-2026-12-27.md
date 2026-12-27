# D1.6 official-source reconciliation — IDs 371–380 (2026-12-27)

Ten profiles checked against current official pricing/developer documentation. This is vendor-source reconciliation, not independent human approval. All profiles remain `in_progress`.

| ID | Product | Official-source findings and disposition |
|---:|---|---|
| 371 | Groq | Free rate-limited tier and Developer pay-as-you-go. Current model prices: GPT OSS 120B $0.33 input/$0.17 cached/$0.71 output per 1M tokens; Qwen 3.8 27B preview $0.80/$4.00. Free limits vary by model; GPT OSS 120B sample 30 RPM, 1,000 RPD, 8K TPM, 200K TPD. Source: https://console.groq.com/docs/models |
| 372 | Together AI | Serverless per-token pricing: GLM-5.3 $1.26/$0.234 cached/$3.96 output; Kimi K3.1 Pro $2/$0.20/$10; DeepSeek V4.1 Flash 1214 $0.24/$0.0048/$0.96. Dedicated H100/H200/B200/B300 $5.49/$5.99/$9.29/$11.49 per GPU-hour; cluster availability is live. Source: https://www.together.ai/pricing |
| 373 | Fireworks AI | Serverless from $0.05/1M input tokens; cached input half price or less. Reserved Throughput billed per minute with SLA. Dedicated GPU hourly list: H100/H200 $8, B200 $13, B300 $15, GB300 $20. Nexus Pro/Team are separate products, not inference API subscriptions. Source: https://fireworks.ai/pricing |
| 374 | Replicate | CPU $0.000100/sec; T4 $0.000225/sec; L40S $0.000975/sec; A100 $0.001400/sec; H100 $0.001525/sec. Public models bill hardware time or output units; private models bill setup/idle/active uptime. Source: https://replicate.com/pricing |
| 375 | Hugging Face | Account plans: Pro $9/month, Team $20/month, Enterprise $500/month; Pro includes $2 inference credit. Spaces: CPU Basic and ZeroGPU free; CPU Upgrade $0.03/hr; T4/L4/L40S GPU examples updated. Private Hub storage conflicting official captures ($18 vs $25/TB/month) left unresolved. Source: https://huggingface.co/pricing |
| 376 | Modal | Starter $0 plus $30/month compute credits; Team $250/month plus $100 credits; Enterprise custom. Compute is separately metered per CPU/GPU/memory second; Model APIs token-billed and not covered by workspace credits. Source: https://modal.com/pricing |
| 377 | Baseten | Usage-based, no fixed subscription. Dedicated GPU hourly rates: L4 $1.70, A10G $1.2072, H100 MIG $3.75, H100 $6.50, RTX PRO 6000 $5, B200 $9.98, B300 $15, GB300 $19. Model API and sandbox rates remain separately metered. Source: https://www.baseten.co/pricing/ |
| 378 | RunPod | Pods: B300 $9.29/hr, H200 $5.29, B200 $8.99, RTX PRO 6000 $2.69. Serverless GPU rates vary by accelerator, e.g. B300 $13.99, H100 $5.89, A100 $2.99, L4 $0.75/hr. Cluster examples H200 SXM $6.35, H100 SXM $5.27, A100 SXM $2.63/GPU-hour. Source: https://www.runpod.io/pricing |
| 379 | fal.ai | Current video examples: H3 Max Turbo $0.04/output second; H3 Max $0.08; FLUX 3 Max $0.17. Custom GPU list/low hourly rates include H100 $4.50/$2.49, H200 $6/$2.99, B200 $7.99/$5.49, B300 $12.99/$5.99, GB200 $9.99/$5.89. Source: https://fal.ai/pricing |
| 380 | Deepgram | $200 free credit, no card/minimum/expiry; Growth from $4,000/year prepaid. Monolingual streaming Nova-3 $0.29/hour and Flux STT $0.39/hour on PAYG; Growth $0.25/$0.34; multilingual $0.35/$0.47. Voice Agent billed per connection minute; TTS per 1,000 characters. Source: https://deepgram.com/pricing |

## Batch disposition
- IDs 371–380: 10/10 official-source reconciliations recorded.
- Corrections include Groq model-specific current prices; Fireworks GPU rate card; Hugging Face Spaces hardware rates and unresolved private-storage conflict; Baseten current GPU rates; RunPod current Pods/Serverless/Cluster rates; fal.ai current video rates; Deepgram credit and unit billing.
- Static consistency check across IDs 361–380: no duplicate evidence IDs and no missing evidence references.
- Latest changes did not yet have an automated CI run; do not treat this batch as CI-passed. No profile marked independently verified.