# D1.6 conflict review — sixteenth 10-profile batch
Date: 2027-01-01
Branch: work/d1-6-missing-profiles-160-170-20261219
Scope: IDs 939, 941, 952, 960, 980, 986, 1002, 1012, 1022, 1050 from the refreshed conflict bucket.
ID 939 is reconciled to the Jan 1 review already completed; it is not re-researched. No catalog profile fields were edited and no profile is promoted to verified.

## Findings

| ID | Product | Official-source findings | Reconciliation decision |
|---:|---|---|---|
| 939 | EventMobi | Jan 1 source review already found internal pricing-page conflicts: $3,000 vs $3,500/event and $8,900 vs $7,900/year; trial is request-only after demo. | Do not repeat research. Keep conflicting amounts in requires_confirmation and do not publish a starting price until vendor resolves the page inconsistency. |
| 941 | PheedLoop | Core event platform starts at $950/year; additional modules from $1/attendee; check-in bundle from $600; badges $1.50/unit and lanyards $1/unit. Pricing depends on modules, attendee count and event type. | $950/year is the Core platform starting price, not all-in price; $275/$600 are bundle/add-on values, not one monthly plan. Source: https://pheedloop.com/pricing/event-management-solutions-pricing |
| 952 | Kaseya | Kaseya 365 User pricing is quote-led; request form promises a tailored quote based on users/products. | Custom quote supported. “365 User” in the page is a product name, not a 365-user allowance. Source: https://www.kaseya.com/request/pricing-kaseya-365-user/ |
| 960 | SolarWinds Service Desk | Essentials $39/technician/month annual; Advanced $99; Premier $124. All support unlimited requestors. 30-day fully functional trial. | Candidate $39/$99/$124 and 30-day trial supported; preserve per-technician basis, annual billing and unlimited-requestor detail. Sources: https://www.solarwinds.com/service-desk/pricing and https://www.solarwinds.com/service-desk/faq |
| 980 | ASReview | ASReview LAB is open-source research software available under an open-source license; no subscription pricing or trial is required for self-hosted use. | Free/open-source classification supported for ASReview LAB. Do not confuse the software with paid hosting/support services. Source: https://asreview.nl/ |
| 986 | NotebookLM | NotebookLM has a free standard tier. Higher limits and NotebookLM Plus features are included through Google AI Pro/Ultra and eligible Workspace plans, rather than a separate NotebookLM subscription. | Freemium supported. Do not set a standalone NotebookLM starting price; map paid access to the relevant Google AI/Workspace bundle and region. Sources: https://notebooklm.google/ and https://support.google.com/notebooklm/answer/16213268 |
| 1002 | Poe | Free access is available; paid subscription plans are priced in USD with monthly and annual options. Official page states displayed prices can vary with local taxes and currency conversion. | $4.99 candidate is a monthly subscription rate; $49.99/year equates to $4.17/month, and $199.99/year to $16.67/month. Keep annual totals and monthly effective rates distinct. Source: https://poe.com/subscription_plans |
| 1012 | Ragas | Ragas core evaluation framework is open source; public documentation/GitHub allows self-hosted use. Hosted/enterprise services are separate and no public list price was established in this pass. | Free/open-source supported for core framework only. Do not infer that hosted platform, support or enterprise features are free. Sources: https://docs.ragas.io/ and https://github.com/explodinggradients/ragas |
| 1022 | PydanticAI | PydanticAI is an open-source Python agent framework; framework itself is free. Model/API provider charges and optional Pydantic Logfire observability are separate. | Free/open-source supported for the framework. Do not treat third-party model usage or Logfire pricing as PydanticAI license pricing. Sources: https://ai.pydantic.dev/ and https://github.com/pydantic/pydantic-ai |
| 1050 | Logseq | Core Logseq app is open source/free. Optional official sync access is available through $5/month Backer support; $15/month Sponsor tier is a higher contribution tier. | Free core app supported; $5 is optional recurring support/sync access, not a mandatory base subscription. Preserve separate core software and optional sync/support. Source: https://www.logseq.org/guide/logseq-pricing/ |

## QA notes
- 9 profiles reviewed or reconciled against official sources; EventMobi was deliberately not re-researched.
- Main corrections: PheedLoop pricing is annual platform + modular/attendee charges; NotebookLM paid features are bundled via Google AI/Workspace; Ragas and PydanticAI are open-source frameworks; Logseq sync is optional support-backed access.
- No profile was promoted to verified and no catalog data file was edited.
