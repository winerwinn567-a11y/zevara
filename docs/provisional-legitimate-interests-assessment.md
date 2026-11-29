# Zevara — Provisional Legitimate Interests Assessment (LIA)

**Status: DRAFT FOR CONTROLLER REVIEW — NOT APPROVED**  
**Scope:** First-party website audience measurement using Vercel Web Analytics only.  
**Prepared:** 30 November 2026  
**Controller:** Erwin Prasetya, operating the Zevara website as an individual (subject to confirmation of the actual operating arrangement).  
**Processor/service provider:** Vercel, Inc. and relevant subprocessors, subject to verification of the project-specific contract and settings.

> This is a working assessment, not legal advice, a compliance certification, or a conclusion that legitimate interests is the correct lawful basis. The controller must verify the live configuration, approve the purpose and safeguards, and obtain jurisdiction-specific advice where needed before relying on it.

## 1. Processing under review

This assessment is limited to Vercel Web Analytics used to understand aggregate website usage and improve the reliability, content, navigation, and usability of Zevara.

It does **not** cover:
- advertising, cross-site tracking, behavioural advertising, retargeting, or user-level marketing profiles;
- newsletter collection or email marketing (the newsletter remains disconnected and disabled);
- Saved Stacks or preferences stored only in a visitor's browser localStorage;
- affiliate-network tracking performed by third-party merchants or affiliate networks after a visitor follows an outbound link;
- hosting/security logs or other Vercel products beyond the extent they are technically inseparable from the analytics service.

Any expansion of purpose, data fields, vendors, or tracking technology requires a fresh assessment.

## 2. Purpose and claimed legitimate interest

**Proposed purpose:** obtain proportionate, aggregate audience measurements so the operator can identify which pages and features are useful, detect broad navigation or performance problems, prioritize editorial improvements, and maintain a sustainable public information website.

**Interest relied upon:** the operator's interest in operating, maintaining, securing, and improving a useful website, and visitors' corresponding interest in a functional and relevant service.

This purpose is not to identify individual visitors, infer sensitive traits, make decisions about them, or contact them.

## 3. Necessity test

The controller should use only the minimum analytics configuration that can reasonably achieve the stated purpose.

Before approval, verify in the live Vercel project:
- which events and fields are collected;
- whether full page URLs, query strings, referrers, IP-derived information, user-agent/device details, or identifiers are processed;
- whether custom events or outbound affiliate-click events are enabled;
- whether any third-party scripts or additional analytics providers are present;
- whether analytics can be configured to avoid collecting query-string values or other unnecessary identifiers.

Aggregate page-view and basic performance measurements may be useful for the stated purpose. Persistent visitor-level tracking, cross-site identifiers, session replay, form-field capture, precise location, or profiling are not established as necessary and must remain out of scope unless separately justified and assessed.

**Current conclusion:** necessity is plausible only for a minimal, aggregate configuration. It is not established until the live project settings and network behaviour are inspected.

## 4. Balancing test

### Factors supporting the processing
- The proposed purpose is ordinary site maintenance and improvement.
- The site is an informational SaaS comparison website; analytics is not used to make decisions about visitors.
- Vercel describes Web Analytics as cookieless and aggregate-oriented; its published documentation states that a request-derived visitor hash used for analytics is discarded after 24 hours. These provider statements must be checked against the actual product configuration and current contract.
- No newsletter is active, and this assessment does not authorize marketing or behavioural advertising.

### Factors weighing against the processing
- Visitors may not expect their browsing activity to be measured, even where analytics is cookieless.
- A visitor hash or combined technical metadata may still relate to an identifiable person and must not automatically be treated as anonymous.
- Visitors may include children or vulnerable people; the controller has not established an age profile.
- International visitors may be subject to different privacy and terminal-equipment rules.
- Vercel and its subprocessors may process data in multiple countries; project-specific transfer details and safeguards have not yet been verified.
- The operator has not yet documented the precise fields, retention periods for all related logs, or the ability to honour objections and opt-outs end-to-end.

### Provisional balancing outcome
**Undetermined — do not treat legitimate interests as approved.** The limited purpose may be proportionate if analytics is genuinely aggregate, short-lived, non-profiling, and transparently disclosed. The unresolved configuration, international transfer, retention, and jurisdictional questions prevent a final positive balance at this stage.

## 5. Safeguards required before approval

1. Verify the live Vercel Analytics configuration and record screenshots/exported settings in the private compliance evidence folder (do not publish credentials or visitor data).
2. Confirm the applicable Vercel Data Processing Addendum, subprocessor list, transfer mechanism, and project/team applicability.
3. Document retention for analytics data, hosting logs, security logs, and backups separately; do not infer all retention periods from the 24-hour visitor-hash statement.
4. Disable custom event collection that is not strictly needed; do not collect form contents, email addresses, sensitive data, or full query-string values.
5. Do not enable session replay, cross-site tracking, advertising pixels, fingerprinting, or behavioural profiling under this assessment.
6. Keep the Privacy Notice clear about purposes, provider, categories, international processing, retention limitations, rights, and contact details.
7. Provide a practical route to object or opt out where the applicable law requires it, and document how the request is applied to the analytics configuration.
8. Reassess when the analytics provider, product, data fields, purpose, retention, or relevant law changes.

## 6. Jurisdiction-specific legal checks

### Indonesia — UU No. 27 Tahun 2022 on Personal Data Protection
Article 20 requires a lawful processing basis and includes, among its bases, other legitimate interests subject to purpose, necessity, and balancing of the controller's interests against the data subject's rights. The controller must document the applicable basis and meet the law's other obligations. This assessment does not by itself establish that the Article 20(2)(f) basis is satisfied.

### European Economic Area — GDPR
GDPR Article 6(1)(f) requires necessity for a legitimate interest and a balancing test against the individual's interests and fundamental rights. The controller must also consider transparency, the right to object under Article 21, and any international-transfer requirements. This LIA is not an adequacy or transfer-impact assessment.

### United Kingdom — UK GDPR and PECR
A GDPR legitimate-interests assessment does not itself satisfy PECR. The controller must separately determine whether any analytics technology stores information on, or accesses information from, a visitor's device and whether consent is required. Do not assume that a cookieless label alone resolves PECR or equivalent rules. The ICO's published cookies guidance treats analytics cookies as not strictly necessary; the precise current technology and applicable guidance must be checked.

### United States, Canada, and Australia
This document does not conclude whether any state, federal, provincial, or national privacy statute applies to Zevara or its analytics processing. Applicability thresholds, notice duties, opt-out rights, sensitive-data rules, and cross-border requirements need a separate jurisdictional analysis based on actual audience, business activity, and data flows.

## 7. Rights, objections, and complaints

The published Privacy Notice identifies **winerwinn567@gmail.com** as the privacy contact. The controller must ensure requests are monitored and routed to a person who can act on them. Applicable rights vary by jurisdiction. Where a right to object applies to processing based on legitimate interests, the controller must assess and respond to the objection in accordance with the relevant law.

## 8. Evidence and open questions

| Item | Current status | Evidence/action required |
|---|---|---|
| Analytics product | Reported as Vercel Web Analytics | Confirm live project configuration |
| Cookieless operation | Provider-described | Inspect actual scripts, requests, and device storage |
| Visitor hash lifetime | Provider states 24 hours | Confirm current documentation and project applicability |
| Other log retention | Not established | Obtain current contractual/product retention details |
| Processor and subprocessors | Vercel identified | Confirm DPA applies to this project and current subprocessor list |
| International transfers | Not fully established | Record locations and applicable transfer safeguards |
| Custom events / affiliate click events | Not established | Inspect code and dashboard settings |
| Opt-out / objection handling | Not yet demonstrated | Define and test an operational process |
| UK PECR analysis | Open | Determine device storage/access behaviour and consent requirements |
| US state-law applicability | Open | Assess thresholds and actual business/audience facts |
| Controller approval | Pending | Controller must review, amend, date, and sign below |

## 9. Decision record — must be completed by the controller

- [ ] I confirm the purpose described above is accurate.
- [ ] I have inspected and recorded the live analytics configuration.
- [ ] I confirm no out-of-scope tracking or profiling is enabled.
- [ ] I have verified the processor contract, subprocessors, retention, and transfer safeguards.
- [ ] I have completed separate PECR/ePrivacy and relevant US/Canada/Australia applicability checks.
- [ ] I approve the balancing outcome and the lawful basis, where legally available.

**Controller decision:** PENDING — no approval recorded.  
**Controller name:** Erwin Prasetya  
**Signature/approval:** ____________________  
**Date:** ____________________  
**Review date:** ____________________

## 10. Official references

- Indonesia, UU No. 27 Tahun 2022, especially Articles 19–21: https://jdih.komdigi.go.id/produk_hukum/view/id/832/t/crc32/
- GDPR, Regulation (EU) 2016/679, Articles 6 and 21: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32016R0679
- UK ICO, Guidance on the use of cookies and similar technologies (PECR): https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/guidance-on-the-use-of-cookies-and-similar-technologies/
- Vercel Analytics Privacy: https://vercel.com/docs/analytics/privacy-policy
- Vercel Data Processing Addendum: https://vercel.com/legal/dpa
- Vercel Privacy Notice: https://vercel.com/legal/privacy-notice

**Review note:** Recheck every linked law and regulator guidance immediately before approval. This document is an internal working record, not a public-facing promise or legal opinion.
