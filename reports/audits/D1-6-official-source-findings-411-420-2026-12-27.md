# D1.6 official-source reconciliation — IDs 411–420 (2026-12-27)

Ten profiles checked against current official pricing pages, rate cards and documentation. This is vendor-source reconciliation, not independent human approval. All remain `in_progress`.

| ID | Product | Official-source findings and disposition |
|---:|---|---|
| 411 | Graphite | Hobby free; Starter $20/user/month and Team $40/user/month billed annually (20% discount); Enterprise custom. Replaced staging URL with official graphite.com/pricing and clarified prices are annual-equivalent. Source: https://graphite.com/pricing |
| 412 | Checkmarx | Essentials, Professional, Enterprise and focused packages are custom quote; no public fixed price or self-serve trial. Personalized demo only. Source: https://checkmarx.com/pricing/ |
| 413 | Chainguard | Starter free: 5 users, 5 images, 100GB downloads, 50K dependency pulls, 1M tokens, 100GB storage. Team $500/month: unlimited users, 1TB downloads, 1M pulls, 5M tokens, 500GB storage. Enterprise custom. Source: https://www.chainguard.dev/pricing |
| 414 | Harness | Free $0, 25 users, 1,000 HSU/month. Capability rates are denominated in HSU, not USD: deployment 1 HSU/event; repo build 60 HSU/repo/month; active workspace 20 HSU/month; database 30 HSU/month; SAST 2 HSU/scan. HSU dollar value not public; Enterprise custom. Source: https://www.harness.io/pricing and https://www.harness.io/pricing/rate-card-free |
| 415 | Buildkite | Free 5 users, 10 concurrent jobs, 2,000 Linux vCPU minutes, 250K test executions, 1GB OTEL traces/month. Pro $30/active user/month, 50 users, 250 agents (10 included), 4K vCPU minutes, 1M tests, 10GB traces; Enterprise custom. 30-day all-access trial, no card. Source: https://www.buildkite.com/pricing/ |
| 416 | GitBook | Free one user. Premium $125/site/month annual or $150 monthly; Ultimate $250 annual or $300 monthly; additional users $12 annual/$15 monthly. Includes 5K/10K AI credits; 14-day trial. Source: https://www.gitbook.com/pricing |
| 417 | ReadMe | Starter $0/month, one project; Pro $250/month billed annually, one project; Enterprise custom. Ask AI is separate $150/month add-on. 14-day full Pro-feature trial, no card. Source: https://readme.com/pricing |
| 418 | Mintlify | Free 5 editors; Starter $150/month annual or $180 monthly, 10 editors and 5K AI credits; Pro $450 annual or $540 monthly, unlimited editors and 10K credits; $0.01/credit overage; Enterprise custom. Source: https://www.mintlify.com/pricing |
| 419 | Document360 | Tailored quote only; price depends on workspaces, users, languages, privacy, SSO/security and AI. No public fixed price, free plan or self-serve trial. Source: https://document360.com/pricing/ |
| 420 | Helpjuice | Knowledge Base $249/month/30 users/12GB; AI Knowledge Base $449/100 users/24GB; Unlimited AI Knowledge Base $799/unlimited users/38GB. No free plan; 14-day full trial, no card. Source: https://helpjuice.com/pricing/ |

## Batch disposition
- IDs 411–420: 10/10 official-source reconciliations recorded.
- Corrections: Graphite staging source replaced with official domain; Checkmarx trial not offered; Harness HSU rates recorded without inventing a dollar conversion; Buildkite Free OTEL allowance corrected to 1GB and Pro usage verified; GitBook current Premium/Ultimate prices corrected to $125/$250 annual-equivalent; ReadMe Ask AI separated as add-on; Mintlify AI credit allowances added.
- Static consistency check: no duplicate evidence IDs and no missing evidence references.
- Latest changes not CI-passed; automated CI did not trigger. No profile independently verified.