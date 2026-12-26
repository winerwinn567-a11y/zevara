# D1.6 claim reconciliation — IDs 241, 244, 247, 264, 265, 275, 277, 288, 312, 338

**Audit date:** 2026-12-27 local / 2026-12-26 UTC evidence date  
**Scope:** 10 profiles (38 candidate claim signals) checked against current official pricing pages.

| ID | Product | Current official facts matched to structured profile | Disposition |
|---:|---|---|---|
| 241 | Culture Amp | Engage, Perform, Develop and Effectiveness are annual quote-based modules; price depends on employee count, product configuration and service tier. | No public numeric price; existing custom-quote model matched. |
| 244 | Docebo | Elevate and Enterprise are quote-based; billing can use Monthly Active Users, Yearly Active Users or Registered Active Users; no universal free trial or public price. | Existing custom-quote and user-model fields matched. |
| 247 | LearnUpon | Employees starts at 100 users, Customer Education at 300, Associations at 150; all require demo/quote; implementation consultant, Customer Success and 24/7/365 support included. | Existing user minimums and quote-only status matched. |
| 264 | Ironclad | Custom quote based on selected CLM, AI assistant/eSignature products, implementation, integrations and support; no public numeric subscription price. | Existing custom-quote model matched. |
| 265 | Juro | Custom quote based on contract volume, workflow complexity, integrations and support; unlimited users/workflows/templates; quotes can be in USD, GBP or EUR. | Existing quote-based, non-per-seat model matched. |
| 275 | Secureframe | Fundamentals starts at $7,500/year; Complete and Defense quote-based. Fundamentals includes one framework and 100 AI questionnaire responses/year; Complete includes 15,000 responses/year. | Annual price evidence date aligned; currency context still requires quote confirmation. |
| 277 | CrowdStrike | Falcon Go $7.99/device/month or $59.99/year; Pro $14.99/$99.99; Enterprise $19.99/$184.99; Complete custom; 15-day trial. | Monthly/annual options evidence dates aligned; trial card requirement remains unknown. |
| 288 | Shopware | Community Edition free; Rise from €600/month, Evolve from €2,400/month, Beyond custom; paid prices exclude VAT; Rise includes first 30 days free. Community Edition requires paid plan if linked stores exceed €1M GMV in prior 365 days. | Existing price tiers and GMV boundary matched. |
| 312 | Qdrant | Free managed tier: single node 0.5 vCPU/1GB RAM/4GB disk; Standard usage-based hourly compute/memory/storage; Premium minimum spend with SSO/private VPC/99.9% SLA; Hybrid/Private Cloud custom. | Existing usage-based and free-tier limits matched. |
| 338 | FlutterFlow | Free; Basic $39/month or $351/year; Pro $80/month or $720/year; Max $150/month or $1,350/year; Enterprise custom. Yearly saves 25%; Pro/Max seat add-ons share AI allowance. | Monthly/annual option evidence dates aligned. |

## Scope accounting

- Profiles checked: 10/100 in IDs 241–340.
- Candidate claim signals represented: 38.
- Three profiles with public price options had their monthly/annual evidence timestamps aligned to the current official capture.
- No unsupported prices were inferred; custom-quote profiles remain quote-based and no profile was marked independently verified.

## Validation

Automated validation passed on profile-data commit `6126fcee0d3064a40a1d147a28bd3494a7a16080`:
- BENITEZH push regression run `52003183970` passed.
- Catalog foundation run `52003183978` passed.
- Zevara PR source regression run `52003185957` passed.
- BENITEZH PR regression run `52003185947` passed.

Changes in this batch are evidence-date-only; no prices, plan names, limits or test assertions changed.
