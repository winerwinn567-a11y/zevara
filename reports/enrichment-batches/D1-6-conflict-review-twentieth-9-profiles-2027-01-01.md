# D1.6 conflict review — twentieth 9-profile batch
Date: 2027-01-01
Branch: work/d1-6-missing-profiles-160-170-20261219
Scope: IDs 1226, 1230, 1232, 1236, 1241, 1242, 1243, 1248, 1250 from the final conflict queue.
This report records official-source findings. No catalog profile fields were edited and no profile is promoted to verified.

## Findings

| ID | Product | Official-source findings | Reconciliation decision |
|---:|---|---|---|
| 1226 | Page Flows | The current official pricing page did not return a readable public plan table in this pass. | Leave $12/month, $96/$144 annual and $2,772 candidates unconfirmed until the vendor's plan page is captured directly. Do not infer annual totals from the monthly figure. |
| 1230 | Awwwards | Official user plans page is the pricing source, but the retrieved text did not expose enough of the plan table to reconcile $12/month, $96, $144 and $2,772 to a specific plan/term. | Keep Free and mixed model as draft only; leave numeric price and billing interval unconfirmed pending direct plan-table capture. Source: https://www.awwwards.com/plans/user-plans |
| 1232 | Dribbble | Free $0. Pro Lite $4/month billed yearly; Pro Standard $8/month billed yearly; Pro Plus $99/month billed yearly. | Free plan and prices supported; preserve annual billing and distinct service/lead limits. Source: https://dribbble.com/pro |
| 1236 | Motion Array | Everything $24.99/month billed annually or $39.99 monthly; Video Templates $15.99 annually effective or $23.99 monthly; AI Voiceover $10.99/month annual-only. Teams 2–7 seats, Business for agencies/companies with 50+ employees. | Do not use one universal starting price; preserve product bundle and billing term. No permanent free plan for full subscription; cancellation returns account to free asset access only. Sources: https://motionarray.com/pricing/ and https://motionarray.com/learn/motion-array/motion-array-plans/ |
| 1241 | Pexels | Photos and videos are free for personal and commercial use under the Pexels License; no attribution required. | Free model supported; no subscription/trial price. Note restrictions on standalone resale and implied endorsement. Sources: https://www.pexels.com/license/ and https://help.pexels.com/hc/en-us/articles/360042295174-What-is-the-license-of-the-photos-and-videos-on-Pexels |
| 1242 | Unsplash | Free library remains available. Unsplash+ currently advertises $7/month effective with annual billing ($84 billed yearly) and $20 monthly; current limited launch promotion applies. | $7 annual-effective and $20 monthly promotional prices supported only with promo caveat; don't store $7 as month-to-month. Source: https://unsplash.com/plus |
| 1243 | Pixabay | Photos, video, music, illustrations and other media are free under the Pixabay License; no payment required. | Free model supported; no subscription/trial price. Preserve restrictions on standalone redistribution/resale and third-party rights. Sources: https://pixabay.com/service/faq/ and https://pixabay.com/service/license-summary/ |
| 1248 | Google Fonts | Google Fonts are open-source fonts and can be used at no charge under their individual open-source licenses. | Free model supported. Preserve license differences (e.g., OFL/Apache) and do not describe the catalog as having one universal license. Source: https://fonts.google.com/knowledge/glossary/open_source |
| 1250 | Fontshare | Fontshare fonts are free for personal and commercial use; both proprietary freeware and open-source fonts are available under distinct licenses. | Free model supported. Do not claim all Fontshare fonts are open source; distinguish the ITF Free Font License from SIL Open Font License. Sources: https://www.fontshare.com/about and https://fontshare.com/licenses/sil-ofl |

## QA notes
- 7 profiles have useful official-source findings; Page Flows and Awwwards prices remain unconfirmed.
- Main corrections: Dribbble Pro is an annual-billed service tier, Motion Array has multiple product bundles, Unsplash+ $7 is annual-effective promotional pricing, and Fontshare uses more than one license type.
- No profile was promoted to verified and no catalog data file was edited.
