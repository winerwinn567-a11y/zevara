# D1.6 claim reconciliation — IDs 258, 259, 271, 272, 283, 294, 302, 303, 310, 314, 334

**Audit date:** 2026-12-27 local / 2026-12-26 UTC evidence date  
**Scope:** 11 high-signal profiles (105 candidate claim signals) checked against current official pricing pages.

| ID | Product | Current official facts matched | Disposition |
|---:|---|---|---|
| 258 | BILL | Spend & Expense $0/user/month; AP & AR Essentials $49, Team $65, Corporate $89/user/month; Enterprise custom. Transaction/payment fees are separate from subscription. | Current profile matched; no change required. |
| 259 | Brex | Essentials $0/user/month; Premium $12/user/month; Enterprise and Smart Card custom. | Current profile matched; no change required. |
| 271 | MyCase | Basic $60 monthly/$50 annual; Pro $120/$100; Advanced $150/$130 per user/month. 10-day full-access trial, no card; Accounting add-on $39/user/month on Pro/Advanced. | Current profile matched; no change required. |
| 272 | PracticePanther | Solo $49, Essential $69, Business $89, Business Pro $114 per user/month; annual prepayment saves $120/user/year. 7-day no-card trial. | Added annual monthly-equivalent options: $39/$59/$79/$104. |
| 283 | Publer | Free one user/one workspace/3 social accounts; Professional starts $5/month, Business $10/month, Enterprise custom; Professional 7-day trial, Business 14-day trial; annual saves 20%. | Current profile matched; no change required. |
| 294 | Shippo | Starter free up to 30 labels/month; Pro $17/month or $205/year, 1–10K labels/month; Premier custom; overage $0.08/label. | Current profile matched; no change required. |
| 302 | Render | Workspace subscriptions separate from compute: Hobby $0, Pro $25, Scale $499/month; bandwidth 5/25/1,000 GB, unlimited seats on paid plans; compute billed separately. | Current profile matched; no change required. |
| 303 | Railway | Free $0 with $5 monthly usage/no card; Hobby $5, Pro $20/month, subscription offsets actual resource use; CPU/RAM/egress/storage metered; 30-day trial credit $5. | Current profile matched; no change required. |
| 310 | Pinecone | Starter free (2GB, 2M write units, 1M read units); Builder $20 flat; Standard $50 monthly minimum; Enterprise $500 minimum; Standard 3-week trial with $300 credits. | Added structured 21-day trial and $300 credit; card requirement remains unknown. |
| 314 | Milvus / Zilliz Cloud | Milvus OSS free; Zilliz Cloud Free 5GB/2.5M vCUs/5 collections; Standard Serverless usage-based; Dedicated from $126/month; Enterprise Dedicated from $197/month; BYOC custom. | Current profile matched; no change required. |
| 334 | AWS Amplify | Basic free allowance: 1,000 build minutes, 5GB storage, 15GB transfer, 500K SSR requests; Pro $20/month, Pro Plus $45/month; usage overages metered. | Current profile matched; no change required. |

## Scope accounting

- Profiles checked: 11/100 in IDs 241–340.
- Candidate claim signals represented: 105.
- PracticePanther annual options were added from the vendor's stated USD 120/user/year savings; Pinecone's 3-week/$300 trial was structured.
- No profile was marked independently verified.

## Validation

Automated validation passed on data commit `28de8551af9b2436079ba94f837733d8fe778c54`:
- Catalog foundation run `52002792886` passed.
- Zevara push regression run `52002793007` passed.
- BENITEZH push regression run `52002793025` passed.
- BENITEZH PR regression run `52002799480` passed.
- Zevara PR regression run `52002799363` passed.

PracticePanther added four annual price options; Pinecone added trial metadata. No assertions were removed or weakened. Vercel Preview remains READY on older commit `34f8ea6a6438f51314d27adcf0b7be0ece040739`; no Preview was returned for `28de855...`. Production/Main unchanged.
