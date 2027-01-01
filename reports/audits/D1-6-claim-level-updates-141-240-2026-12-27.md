# D1.6 claim-level source reconciliation updates — IDs 141–240 (2026-12-27)

## Scope and limits

This follow-up applies current official-source findings to selected profile records in the 141–240 block. It is not a claim that all 529 candidate signals in this block, all 2,910 signals in IDs 141–640, or all 1,250 catalog profiles have been independently verified. All affected profile review states remain `in_progress`; no independent reviewer is recorded.

## Applied profile-data changes

| Catalog ID | Product | Applied change | Remaining caveat |
|---:|---|---|---|
| 181 | NiCE CXone | Added a current official pricing-page evidence capture for the published Omnichannel, Essential, Core, Complete and Ultimate reference amounts, including USD 0.25/session on Ultimate. | Existing profile prices remain reference-only and `requires_confirmation`; request/contract pricing may vary with configuration and usage. |
| 189 | Jira Service Management | Removed flat numeric Standard/Premium amounts from the structured plan price fields. Added the current progressive Service Collection monthly price tiers with seat-count context. | This is a bundle (JSM, Customer Service Management, Assets and Rovo), not standalone JSM; headline amounts do not transparently reconcile with detailed list tables. Status remains `requires_confirmation`. |
| 193 | Atera | Added numeric IT Department plan prices and annual-vs-monthly options: Professional USD 149/169, Expert USD 189/229, Master USD 219/269 per technician/month. Refreshed explicit USD source and trial evidence. | Kept MSP pricing separate; 30-day trial/no-card captured. Status remains `requires_confirmation` pending independent review. |
| 194 | Microsoft Teams | Added numeric US prices: Teams Essentials USD 4/user/month paid yearly; Microsoft 365 Business Basic with Teams USD 7/user/month paid yearly; Teams Premium USD 10/user/month paid yearly as an add-on. Updated business free-plan and trial terms. | US pricing only. One-month trial requires a credit card and eligibility depends on offer. Status remains `requires_confirmation`. |
| 228 | RudderStack | Updated Lookout Free to 1 live activation and 5,000 activated records/year; Lookout Growth to USD 1,000/month billed annually with 125,000 activated records/year. Kept Core event-based pricing separate. | Current public pricing page supersedes older captured allowance figures; Core and Lookout remain separate meters. Profile review state remains `in_progress`. |

## Additional official-source findings retained

- ID 155 Lucidchart: USD 9/month Individual and a 7-day trial; Team amount withheld because the official guide does not establish billing cadence.
- ID 156 Lucidspark: official Free/Individual/Team plan families confirmed; numeric prices withheld until current billing cadence is established.
- ID 172 HeyGen: current official pricing page confirms Free, Creator, Pro, Business and Enterprise lineup; annual and add-on terms retained separately.

## Automated validation

Latest tested commit: `4ca5fbf37768dc8b04d9d0d3ea08ceaa1219cc7f`.

- Catalog foundation tests: passed (run 51998663886).
- BENITEZH regression tests on push: passed (run 51998663863).
- BENITEZH regression tests on PR: passed (run 51998668916).
- Zevara source regression tests on PR: passed (run 51998668922).
- The preceding failed CI attempt exposed evidence-date and reference issues; these were corrected without weakening validators. The final four checks above passed after the corrections.

## Deployment and release gate

- Vercel Preview is READY on commit `4fb570474c343893144a4290cd21a8f86490a9cd`, which is older than the latest profile-data commit `4ca5fbf37768dc8b04d9d0d3ea08ceaa1219cc7f`. No Preview deployment was returned for the latest commit.
- Production/Main was not changed.
- PR #208 remains Draft and unmerged.
- Independent verification count remains 0. Automated tests establish structural correctness, not independent truth of every vendor claim.
