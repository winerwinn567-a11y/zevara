# D1.6 official-source reconciliation — IDs 641–650
**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** 10 security/customer-success profiles, 20 extracted candidate signals, current official-source rechecks and structured updates across five existing profile batches.  
**Gate:** records remain `in_progress`; no claim promoted to independently verified.

## Queue reconciliation
- 641–650: 10/10 profile records mapped to existing batch files.
- 20 candidate signals across the cohort.
- Snapshot states: 3 `candidate_signals_needs_review`; 3 `no_reachable_source`; 2 `homepage_only_needs_pricing_source`; 1 `profile_evidence_matched_pending_independent_review`; 1 `pricing_page_reachable_no_signals`.
- Several no-source/homepage-only states are stale because current official pricing/product pages were located on 2026-12-30.

## Official-source findings and structured updates

| ID | Vendor | Current official-source finding | Structured disposition |
|---:|---|---|---|
| 641 | Aqua Security | [Pricing](https://www.aquasec.com/pricing/): Dev Security is priced by code-repository count; Cloud Security by workload count (EC2, Fargate, Lambda, etc.). Both have Request a Trial paths; Aqua Platform is demo-led. No numeric price or currency published. | Refreshed current source evidence and usage drivers; trial duration/card requirement remain unknown. |
| 642 | Tailscale | [Pricing](https://tailscale.com/pricing): Personal is permanently free for up to 6 users; Standard $8/user/month; Premium $18/user/month; Enterprise custom. Dollar symbol is shown without ISO currency code. [Official trial FAQ](https://tailscale.com/pricing) states a custom-domain tailnet receives a 14-day full Enterprise trial with unlimited users/devices/usage. | Refreshed free-plan limits, paid plan amounts and custom-domain trial condition. Currency remains null; do not apply Enterprise trial to every free Personal account. |
| 643 | Twingate | [Pricing](https://www.twingate.com/pricing): Starter free up to 5 users/50 resources; Home $15/month up to 7 users and non-commercial use; Teams $5/user/month up to 100 users; Business $10/user/month up to 500 users; Enterprise custom. Teams/Business yearly billing 15% less. Home, Teams and Business offer 14-day trials. Dollar symbol has no ISO currency code. | Refreshed plan limits, 15% annual discount and 14-day trial. The queue's no-reachable-source state is stale. Currency remains null. |
| 644 | NordLayer | [Pricing](https://nordlayer.com/pricing/): Lite USD 10/user/month monthly or USD 8 annual; Core USD 14 monthly or USD 11 annual; Premium USD 18 monthly or USD 14 annual. Minimum 5 users. Dedicated IP server is a separate USD 40/month add-on required for Core and Premium; Custom for 50+ users. The page advertises a 14-day money-back guarantee, not a free trial. | Corrected the previous annual/monthly inversion: the prior USD 8/11/14 figures are annual equivalents, not monthly rates. Added explicit USD price options and preserved 5-user minimum/add-on. Free-trial status remains unknown. |
| 645 | Cisco Security | [Official Cisco small-business security page](https://www.cisco.com/site/us/en/solutions/small-business/security/index.html) directs buyers to sales specialists or certified partners for pricing and advertises Cisco Security free for 30 days. No numeric public rate. | Refreshed quote-only pricing and added a 30-day trial; product eligibility/card requirement remain unknown. |
| 646 | Gainsight | [Pricing](https://www.gainsight.com/pricing/): Product Experience offers Request Pricing and a free trial. Customer Communities has Professional (3 admin seats), Business (5) and Enterprise (10) packages; no public prices. Trial duration/card requirement not stated. | Refreshed package/seat details and retained trial duration as unknown. |
| 647 | Vitally | [Pricing](https://www.vitally.io/pricing): Tech-Touch, Hybrid-Touch and High-Touch all use Request Pricing. Plans include core features, unlimited automations, observer seats, SSO, integrations and docs; no public prices. | Refreshed current quote-only plan evidence. Queue's reachable-page state is confirmed; no price/trial inferred. |
| 648 | Planhat | [Pricing](https://www.planhat.com/pricing?list_view=true): Customer Success Platform, CRM and Professional Services Automation packages use Enquire/Contact Sales. Fees and fee-calculation basis are set out in the customer order confirmation; no public numeric price/trial. | Refreshed official page and terms basis. Queue's no-reachable-source state is stale. |
| 649 | Totango | [Pricing](https://www.totango.com/pricing): Enterprise/Premier CSP, Unison Standard/Custom AI Models and Catalyst Growth are listed; purchase path is Talk to Sales/Request a Demo. No public numeric prices; extra seats/accounts/email blocks are charged via account manager. | Refreshed package map and custom-quote basis; homepage-only queue state is stale. |
| 650 | ClientSuccess | [Pricing](https://www.clientsuccess.com/pricing): Startup supports up to 500 customers/10 full licenses; Growth up to 5,000/50; Enterprise unlimited. Price depends on CSM seats, modules, contract length and integrations. FAQ explicitly says no public pricing, no self-serve free trial and no free plan; personalized demo/POC offered. | Refreshed package limits and explicit no-free-plan/no-self-serve-trial evidence. Queue's no-reachable-source state is stale. |

## Important corrections
1. **NordLayer billing selector:** $8/$11/$14 are annual-billing equivalents; monthly rates are $10/$14/$18. The previous profile incorrectly treated the annual figures as monthly.
2. **Tailscale trial scope:** 14-day Enterprise trial applies to custom-domain tailnets; Personal remains permanently free for up to six users. Do not conflate the two.
3. **Twingate trial and free plan:** Starter is permanent free; the 14-day trial applies to paid Home/Teams/Business plans. Dollar symbols are not an ISO currency code.
4. **NordLayer money-back guarantee:** 14-day money-back guarantee is not the same as a 14-day free trial.
5. **Source discovery states:** Twingate, Cisco, Vitally, Planhat, Totango and ClientSuccess all have current official pages; the old no-source/homepage-only states are stale, though not all pages disclose numeric rates.
6. **No unsupported amounts:** Aqua, Cisco, Gainsight, Vitally, Planhat, Totango and ClientSuccess remain quote-led/unknown where the current source does not publish rates.

## Batch disposition
- IDs 641–650: 10/10 current official-source context checks and dated evidence updates completed across five existing profile batch files.
- 20 queue signals reconciled; no candidate claim promoted to independently verified.
- No public catalog/Main/Production changes.
- Next: continue with IDs 651–660 after checking the current queue and the existing 566–665 profile batches. Keep PR #208 Draft until independent claim-level review and all QA gates pass.
