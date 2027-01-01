# D1.6 conflict review — eighteenth 10-profile batch
Date: 2027-01-01
Branch: work/d1-6-missing-profiles-160-170-20261219
Scope: IDs 1117, 1118, 1119, 1126, 1129, 1131, 1134, 1138, 1145, 1159 from the refreshed conflict bucket.
This report records official-source findings. No catalog profile fields were edited and no profile is promoted to verified.

## Findings

| ID | Product | Official-source findings | Reconciliation decision |
|---:|---|---|---|
| 1117 | Playground AI | Free: up to 5 images/3 hours and 6 monthly credits. Pro $15 monthly or $12/month billed annually ($144/year); Pro Plus $45 monthly or $36/month annually ($432/year). | Free plan and prices supported. Queue's $15/$12/$144/$45 values are different monthly/annual rates and tiers; preserve credit allowances. Sources: https://playgroundai.com/design/pricing?pro_plus=1 and https://help.playgroundai.com/en/articles/11165689-how-do-credits-work-on-paid-plans-pro-pro-plus |
| 1118 | Photoroom | Limited Free Space available. 7-day trial applies only to first upgrade to yearly Pro or Max; no standard trial for Ultra/API, and only one trial per customer. | Limited Free and 7-day trial supported with strict eligibility. Do not mark trial yes for all plans or repeat spaces. Sources: https://www.photoroom.com/pricing and https://help.photoroom.com/en/articles/13366906-free-trials-of-photoroom |
| 1119 | Upscayl Cloud | Free trial includes 10 credits and requires a trial application. Pro is $24.99 for 300 credits/month; credits roll over up to 3x monthly allocation. | Free/open-source Upscayl desktop and separate paid Upscayl Cloud must be distinct. $24.99 is Cloud Pro; trial is limited to 10 credits, not a permanent cloud Free plan. Source: https://upscayl.org/pricing |
| 1126 | Cloudinary | Free forever: 3 users, 1 account, 25 monthly credits. Plus $99/month monthly or $89/month annual effective; 3 users, 2 accounts, 225 monthly credits. | Free plan and paid starting price supported. Queue $99/$89/$249 signals map to tier/billing context; preserve users/accounts/credits. Source: https://cloudinary.com/pricing |
| 1129 | Filestack | Free forever $0: 1 GB bandwidth, 500 uploads, 1,000 transformations, 1 GB storage, 1 workflow, 1 team member. Start $69/month; Grow $199/month; Scale $379/month. Annual Grow $90/month effective and Scale $100/month effective. | Free plan and paid prices supported. The $90/$100 annual effective amounts are discounted totals, not monthly list prices. Source: https://www.filestack.com/pricing/ |
| 1131 | CloudConvert | Free for personal/testing: 10 conversion credits/day, 1 GB max file size, 5-minute max processing time. Paid one-time packages and monthly subscriptions are credit-based; custom Enterprise. | Free plan and usage-based model supported. 1,000 credits is a paid package/volume selection, not free monthly allowance; do not invent a universal starting price. Source: https://cloudconvert.com/pricing |
| 1134 | Smallpdf | Official product offers limited free PDF tools; the retrieved official result did not expose current paid prices or trial duration. | Free tier supported; paid starting price/trial remain unconfirmed until current official pricing page is captured. |
| 1138 | Matter (getmatter.com) | Queue URL points to getmatter.com reading app, but search surfaced Matter employee-recognition product at matterapp.com with Free, Basic $2/user/month, Pro $4 and 14-day trial. These are different products/domains. | Do not transfer matterapp.com pricing to getmatter.com. Product identity must be confirmed; leave all getmatter.com price/trial fields unconfirmed. Source for the distinct product only: https://matterapp.com/pricing |
| 1145 | Typst | Free $0/month, 200 MB storage and 100 files/project. Pro $7.99/month; Teams $19.99/seat/month with 3-seat minimum; On-Premises custom with 5-seat minimum. | Free plan and prices supported. Preserve per-seat and minimum-seat terms; don't confuse free community product with on-prem deployment. Source: https://typst.app/pricing |
| 1159 | Animoto | Free plan allows unlimited video creation with watermark. Paid plans add watermark-free downloads, branding and team features; current official page does not expose numeric paid prices in the retrieved text. | Free plan supported; do not infer trial (vendor help says no trial period) or paid starting price without current numeric price capture. Sources: https://animoto.com/pricing and https://help.animoto.com/hc/en-us/articles/4409035868307-Free-Plan |

## QA notes
- 9 profiles have useful official-source findings; Matter is an identity conflict and Smallpdf/Animoto paid prices remain unconfirmed.
- Main corrections: Photoroom trial is yearly Pro/Max only; Upscayl desktop vs Cloud are separate; CloudConvert free is 10 credits/day; Matter's reading app must not inherit pricing from the unrelated Matter employee-recognition product.
- No profile was promoted to verified and no catalog data file was edited.
