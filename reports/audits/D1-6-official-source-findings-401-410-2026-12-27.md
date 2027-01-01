# D1.6 official-source reconciliation — IDs 401–410 (2026-12-27)

Ten profiles checked against current official pricing, documentation and status pages. This is vendor-source reconciliation, not independent human approval. All remain `in_progress`.

| ID | Product | Official-source findings and disposition |
|---:|---|---|
| 401 | TestRail | Essentials $22/user/month annual, up to 5 users; Professional price conflicts ($38 card vs $39 FAQ) and remains null/requires confirmation; Enterprise $78/user/month annual. Free start, no card. Source: https://www.testrail.com/pricing/ |
| 402 | Qase | Free forever up to 4 users, 2 projects, 512MB, 30-day history, 5K API results/month and 2 active runs. Teams $35/user/month annual or $42 monthly; 2K AI credits/month; collaborator seats $10. 14-day trial, no card. Source: https://www.qase.io/pricing/ |
| 403 | mabl | One annual credit-based plan, custom quote; cloud test runs consume credits, local/CI runs, users and concurrency unlimited. 14-day full trial includes MCP/CLI/Desktop, no card. Native iOS/Android testing is add-on. Source: https://www.mabl.com/pricing |
| 404 | Testim | Free up to 1,000 runs/month; 7-day trial by contacting support. Current plan uses parallelization: first 3 parallel tests share 1,000 monthly test-run hours; each additional parallel test adds 200 hours. Local Editor runs excluded. Trial sign-ups currently unavailable per Tricentis status; requires confirmation. Sources: https://docs.tricentis.com/testim/content/administration/subscription-plans/index.htm and https://status.tricentis.com/ |
| 405 | Applitools | Starter $667/month paid annually, unlimited users, 100K component checkpoints or 1K page checkpoints. Professional custom from 150 active pages/1,500 components; Enterprise custom from 350 pages/1,500 components. Trial duration/card terms not public. Source: https://applitools.com/platform-pricing/ |
| 406 | Snyk | Free $0, 5 projects; 100 Code, 200 Open Source, 300 IaC and 100 Container tests/month. Team starts $25/month, up to 10 developers, 100 projects, 1,000 Code tests. Enterprise credit model: 1 credit=$1, rates per active contributor/target/day; AI pentest 4,000 credits/assessment. Source: https://snyk.io/plans/ |
| 407 | SonarQube | Cloud Free private projects up to 50K LOC, no card/expiry; Team starts $34/month for 100K private LOC, 14-day trial no card. Enterprise custom. Server Developer/Enterprise/Data Center are separate annual per-instance products; Community Build free self-hosted. Source: https://www.sonarsource.com/plans-and-pricing/ |
| 408 | Semgrep | Free: 10 repositories, 10 contributors, 60 AI credits/month; Code and Supply Chain free. Teams: Code $30/contributor/month, Supply Chain $30, Secrets $15; 20 AI credits/developer/month. Enterprise custom, 50 credits/developer/month. Source: https://semgrep.dev/pricing/ |
| 409 | Aikido Security | Developer free forever for 2 users. Basic $300/month total incl. 10 users, 100 repos, 25 AI credits; Pro $600/month incl. 10 users, 200 repos, 100 credits; Advanced $600/month incl. 10 users, 500 repos, 200 credits. Annual discount 10%; Enterprise custom. Source: https://www.aikido.dev/pricing |
| 410 | CodeRabbit | New pay-per-review: Essentials 1 Carrot ($1) per 25 files, max $5/review; Advanced 3 Carrots ($3) per 50 files, max $10/review; Enterprise annual commitment. Advanced 14-day trial, no card. Legacy seat-based subscribers grandfathered. Source: https://www.coderabbit.ai/pricing |

## Batch disposition
- IDs 401–410: 10/10 official-source reconciliations recorded.
- Major corrections: TestRail Professional pricing conflict preserved; Qase Free seats corrected to 4 and Teams trial/no-card verified; mabl confirmed annual credit model; Testim signup issue surfaced and status set requires_confirmation; Snyk and Semgrep limits/rate cards refreshed; Aikido fees changed to total 10-user bundle; CodeRabbit switched to per-review Carrots for new subscriptions.
- Static consistency check: no duplicate evidence IDs and no missing evidence references.
- Automated CI not triggered for latest changes; batch is not CI-passed. No profile marked independently verified.