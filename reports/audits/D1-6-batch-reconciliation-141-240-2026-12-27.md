# D1.6 batch reconciliation — catalog IDs 141–240

**Audit date:** 2026-12-27
**Scope:** 100 catalog IDs; source-registry/profile-file inventory cross-check. This report does not claim independent verification of vendor prices.

## Result
- Catalog IDs checked: 100/100 (141–240).
- Candidate claim signals queued: 529.
- Current registry status counts: requires_confirmation: 37; candidate_signals_needs_review: 41; no_reachable_source: 13; pricing_page_reachable_no_signals: 8; homepage_only_needs_pricing_source: 1.
- All 100 records are still marked `in_progress` in the source registry; no profile is promoted to verified by this inventory check.
- Previously completed source discovery/rendered retries are not repeated. The remaining work is claim-level source-to-field comparison and conflict resolution.

## Source-quality flags for claim-level review
- IDs 155 and 156 (Lucidchart/Lucidspark): registry source URL is a Lucid blog guide, not a dedicated pricing URL; do not use it as sole price evidence.
- ID 172 (HeyGen): registry source URL points to the application host (`app.heygen.com`), not an explicit public pricing page; require a canonical pricing source before validating price claims.
- ID 181 (NiCE CXone): registry status is `homepage_only_needs_pricing_source`; do not infer pricing from homepage.
- ID 228 (RudderStack): source URL is a billing-plans documentation page; check exact product scope and whether it is current before using for price claims.
- ID 193 (Atera): source URL is specifically an MSP pricing page; keep MSP scope distinct from IT department plans.
- ID 194 (Microsoft Teams): source URL is a trials page; do not treat trial availability as evidence of subscription pricing.
- ID 189 (Jira Service Management): source URL is a Service Collection pricing page; retain the bundle-vs-standalone distinction.
- IDs with `no_reachable_source`, `pricing_page_reachable_no_signals`, or zero signals remain unresolved; zero signals is not evidence of a free plan or no price.

## Profile inventory
| ID | Product | Candidate official source | Signals | Registry state |
|---:|---|---|---:|---|
| 141 | Lemon Squeezy | https://www.lemonsqueezy.com/pricing | 9 | requires_confirmation |
| 142 | Dropbox Sign | https://sign.dropbox.com/products/dropbox-sign/pricing | 11 | requires_confirmation |
| 143 | signNow | https://www.signnow.com/features/signnow-plans-and-pricing | 3 | requires_confirmation |
| 144 | Adobe Acrobat Sign | https://www.adobe.com/acrobat/business/pricing-plans.html | 5 | candidate_signals_needs_review |
| 145 | Workato | https://www.workato.com/pricing | 1 | candidate_signals_needs_review |
| 146 | Tray.ai | https://tray.ai/pricing/ | 10 | requires_confirmation |
| 147 | Pabbly Connect | https://www.pabbly.com/connect/ | 0 | requires_confirmation |
| 148 | IFTTT | https://ifttt.com/plans | 0 | requires_confirmation |
| 149 | SE Ranking | https://seranking.com/subscription.html | 17 | requires_confirmation |
| 150 | Screaming Frog SEO Spider | https://www.screamingfrog.co.uk/seo-spider/pricing/ | 0 | no_reachable_source |
| 151 | Surfer SEO | https://docs.surferseo.com/en/articles/7545943-pricing-faq | 4 | requires_confirmation |
| 152 | Clearscope | https://www.clearscope.io/pricing | 9 | candidate_signals_needs_review |
| 153 | Similarweb | https://www.similarweb.com/packages/web/ | 0 | no_reachable_source |
| 154 | Mural | https://www.mural.co/pricing | 10 | candidate_signals_needs_review |
| 155 | Lucidchart | https://lucid.co/blog/the-ultimate-lucidspark-guide | 0 | requires_confirmation |
| 156 | Lucidspark | https://lucid.co/blog/the-ultimate-lucidspark-guide | 0 | requires_confirmation |
| 157 | Whimsical | https://whimsical.com/pricing | 12 | candidate_signals_needs_review |
| 158 | Adobe Express | https://www.adobe.com/id_id/express/ | 0 | pricing_page_reachable_no_signals |
| 159 | Adobe Creative Cloud | https://www.adobe.com/creativecloud/plans.html | 0 | pricing_page_reachable_no_signals |
| 160 | Sketch | https://www.sketch.com/pricing/ | 12 | candidate_signals_needs_review |
| 161 | Penpot | https://penpot.app/pricing | 0 | no_reachable_source |
| 162 | ProtoPie | https://www.protopie.io/plans | 0 | no_reachable_source |
| 163 | Axure RP | https://www.axure.com/pricing | 7 | candidate_signals_needs_review |
| 164 | Balsamiq | https://balsamiq.com/pricing/ | 14 | candidate_signals_needs_review |
| 165 | Zeplin | https://zeplin.io/pricing/ | 16 | candidate_signals_needs_review |
| 166 | Descript | https://www.descript.com/pricing | 13 | candidate_signals_needs_review |
| 167 | Riverside | https://riverside.com/pricing/switch | 12 | candidate_signals_needs_review |
| 168 | StreamYard | https://streamyard.com/pricing | 11 | candidate_signals_needs_review |
| 169 | Vimeo | https://vimeo.com/upgrade-plan | 0 | no_reachable_source |
| 170 | Wistia | https://wistia.com/pricing | 16 | candidate_signals_needs_review |
| 171 | Synthesia | https://www.synthesia.io/pricing | 0 | requires_confirmation |
| 172 | HeyGen | https://app.heygen.com/ | 0 | requires_confirmation |
| 173 | ElevenLabs | https://elevenlabs.io/pricing | 16 | requires_confirmation |
| 174 | Murf AI | https://murf.ai/pricing | 15 | requires_confirmation |
| 175 | Krisp | https://krisp.ai/pricing/ | 14 | candidate_signals_needs_review |
| 176 | Otter | https://otter.ai/pricing | 16 | requires_confirmation |
| 177 | Fireflies.ai | https://fireflies.ai/pricing | 0 | requires_confirmation |
| 178 | Fathom | https://www.fathom.ai/pricing | 14 | requires_confirmation |
| 179 | Genesys Cloud CX | https://www.genesys.com/subscribe | 0 | requires_confirmation |
| 180 | Five9 | https://www.five9.com/pricing | 4 | requires_confirmation |
| 181 | NiCE CXone | https://www.nice.com/pricing | 0 | homepage_only_needs_pricing_source |
| 182 | LiveAgent | https://www.liveagent.com/pricing/ | 17 | candidate_signals_needs_review |
| 183 | Front | https://front.com/pricing | 11 | candidate_signals_needs_review |
| 184 | Kustomer | https://www.kustomer.com/pricing/ | 3 | candidate_signals_needs_review |
| 185 | tawk.to | https://www.tawk.to/add-ons/ | 11 | candidate_signals_needs_review |
| 186 | Zoho Desk | https://www.zoho.com/desk/pricing.html | 6 | candidate_signals_needs_review |
| 187 | HubSpot Service Hub | https://www.hubspot.com/pricing/service/ | 0 | pricing_page_reachable_no_signals |
| 188 | Freshservice | https://www.freshworks.com/freshservice/pricing/ | 0 | no_reachable_source |
| 189 | Jira Service Management | https://www.atlassian.com/collections/service/pricing | 0 | requires_confirmation |
| 190 | ServiceNow ITSM | https://www.servicenow.com/products/itsm/pricing.html | 0 | no_reachable_source |
| 191 | ManageEngine ServiceDesk Plus | https://www.manageengine.com/products/service-desk/pricing.html | 13 | requires_confirmation |
| 192 | NinjaOne | https://www.ninjaone.com/pricing/ | 4 | candidate_signals_needs_review |
| 193 | Atera | https://www.atera.com/msp-pricing/ | 0 | requires_confirmation |
| 194 | Microsoft Teams | https://www.microsoft.com/en-us/microsoft-teams/teams-trials | 0 | requires_confirmation |
| 195 | Webex | https://pricing.webex.com/us/en/ | 3 | requires_confirmation |
| 196 | GoTo Meeting | https://www.goto.com/pricing/meeting | 6 | requires_confirmation |
| 197 | RingCentral | https://www.ringcentral.com/pricing/business-phone | 0 | requires_confirmation |
| 198 | Dialpad | https://www.dialpad.com/pricing/ | 16 | requires_confirmation |
| 199 | 8x8 CPaaS | https://cpaas.8x8.com/en/pricing/sms-pricing/ | 8 | candidate_signals_needs_review |
| 200 | Aircall | https://aircall.io/pricing/ | 9 | candidate_signals_needs_review |
| 201 | CloudTalk | https://www.cloudtalk.io/pricing/ | 0 | no_reachable_source |
| 202 | Acuity Scheduling | https://acuityscheduling.com/pricing | 9 | candidate_signals_needs_review |
| 203 | SavvyCal | https://docs.savvycal.com/plans-and-pricing | 11 | requires_confirmation |
| 204 | Cal.com | https://cal.com/pricing | 16 | candidate_signals_needs_review |
| 205 | Apollo.io | https://www.apollo.io/pricing | 2 | candidate_signals_needs_review |
| 206 | ZoomInfo | https://www.zoominfo.com/pricing | 6 | candidate_signals_needs_review |
| 207 | Outreach | https://www.outreach.ai/pricing | 1 | requires_confirmation |
| 208 | Salesloft | https://www.salesloft.com/pricing | 2 | candidate_signals_needs_review |
| 209 | Gong | https://www.gong.io/pricing | 0 | requires_confirmation |
| 210 | Clari | https://prod.clari.com/products/forecast/ | 0 | requires_confirmation |
| 211 | 6sense | https://6sense.com/pricing | 0 | no_reachable_source |
| 212 | Demandbase | https://www.demandbase.com/pricing/ | 0 | pricing_page_reachable_no_signals |
| 213 | Chili Piper | https://www.chilipiper.com/pricing | 12 | candidate_signals_needs_review |
| 214 | Highspot | https://www.highspot.com/pricing/ | 1 | candidate_signals_needs_review |
| 215 | Seismic | https://www.seismic.com/pricing/ | 3 | candidate_signals_needs_review |
| 216 | Showpad | https://www.showpad.com/pricing | 2 | candidate_signals_needs_review |
| 217 | Braze | https://www.braze.com/pricing | 2 | candidate_signals_needs_review |
| 218 | Iterable | https://iterable.com/ | 0 | requires_confirmation |
| 219 | Customer.io | https://customer.io/pricing | 0 | requires_confirmation |
| 220 | Drip | https://www.drip.com/pricing | 0 | no_reachable_source |
| 221 | MailerLite | https://www.mailerlite.com/pricing | 0 | pricing_page_reachable_no_signals |
| 222 | Campaign Monitor | https://www.campaignmonitor.com/pricing/ | 6 | requires_confirmation |
| 223 | Constant Contact | https://www.constantcontact.com/pricing | 0 | no_reachable_source |
| 224 | AWeber | https://www.aweber.com/pricing.htm | 14 | requires_confirmation |
| 225 | GetResponse | https://www.getresponse.com/pricing | 11 | candidate_signals_needs_review |
| 226 | Moosend | https://moosend.com/pricing/ | 16 | requires_confirmation |
| 227 | Twilio Segment | https://www.twilio.com/en-us/pricing | 0 | pricing_page_reachable_no_signals |
| 228 | RudderStack | https://www.rudderstack.com/docs/dashboard-guides/billings-plans/ | 0 | requires_confirmation |
| 229 | Hightouch | https://hightouch.com/pricing | 3 | candidate_signals_needs_review |
| 230 | Workday | https://www.workday.com/en-us/products/adaptive-planning/pricing.html | 0 | no_reachable_source |
| 231 | ADP | https://www.adp.com/who-we-serve/by-partner/enterprise-resource-planning | 1 | candidate_signals_needs_review |
| 232 | Paylocity | https://www.paylocity.com/pricing/ | 0 | pricing_page_reachable_no_signals |
| 233 | UKG | https://www.ukg.com/products/ukg-ready/plans | 1 | candidate_signals_needs_review |
| 234 | Dayforce | https://www.dayforce.com/how-we-help/dayforce/payroll-solutions | 0 | pricing_page_reachable_no_signals |
| 235 | Personio | https://www.personio.com/pricing/ | 0 | no_reachable_source |
| 236 | Lever | https://www.lever.co/pricing | 1 | candidate_signals_needs_review |
| 237 | Workable | https://www.workable.com/pricing | 10 | candidate_signals_needs_review |
| 238 | Ashby | https://www.ashbyhq.com/pricing | 4 | candidate_signals_needs_review |
| 239 | 15Five | https://www.15five.com/pricing | 3 | candidate_signals_needs_review |
| 240 | Lattice | https://lattice.com/pricing | 14 | candidate_signals_needs_review |

## Completion gate
1. Compare each candidate signal to the exact structured claim (plan, amount, currency, billing cadence, region, seat/usage cap, trial, free-plan condition, or custom-quote basis).
2. Keep unsupported or mismatched claims at `requires_confirmation`; do not delete uncertainty to improve counts.
3. Add independent review evidence separately from official vendor evidence; automated schema/regression success is not independent verification.
4. Run Catalog, BENITEZH, and Zevara CI after any profile-data changes. Keep PR Draft and do not merge or deploy to Production until the user's release gate is met.

## Non-duplication note
Source retry, pricing-page discovery, and 49 rendered-page retries for IDs 141–640 are documented as completed in `D1-6-source-retry-discovery-closure-141-640-2026-12-26.md`. This batch report is a reconciliation baseline, not a repeat of those tasks.