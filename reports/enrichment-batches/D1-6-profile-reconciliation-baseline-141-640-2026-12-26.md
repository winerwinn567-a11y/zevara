# D1.6 profile reconciliation baseline — IDs 141–640 (2026-12-26)

This report is generated from the existing pricing evidence review queue and the new source registry. It is a triage baseline, not a vendor verification report.

```json
{
  "scope": {
    "ids": "141-640",
    "profiles": 500
  },
  "sourceCoverage": {
    "existingCandidateProfiles": 406,
    "noInitialCandidateUrl": 94,
    "searchFoundNewOfficialPage": 93,
    "unresolvedId": 586
  },
  "pricingStatus": {
    "requires_confirmation": 59,
    "candidate_signals_needs_review": 314,
    "no_reachable_source": 61,
    "pricing_page_reachable_no_signals": 49,
    "homepage_only_needs_pricing_source": 17
  },
  "nextAction": {
    "resolve_conflicting_vendor_source_claims": 59,
    "review_each_signal_against_source_context_and_complete_plan_terms": 314,
    "retry_official_source_or_find_vendor_owned_documentation": 61,
    "inspect_pricing_page_for_rendered_or_unparsed_terms": 49,
    "discover_and_verify_vendor_pricing_page": 17
  },
  "fields": {
    "pricingModel": {
      "status": {
        "draft_value_needs_independent_review": 497,
        "unknown": 3
      },
      "unknownValue": 3
    },
    "freePlan": {
      "status": {
        "draft_value_needs_independent_review": 331,
        "unknown": 169
      },
      "unknownValue": 169
    },
    "freeTrial": {
      "status": {
        "draft_value_needs_independent_review": 258,
        "unknown": 242
      },
      "unknownValue": 242
    },
    "startingPrice": {
      "status": {
        "unknown": 175,
        "draft_value_needs_independent_review": 325
      },
      "unknownValue": 175
    },
    "currency": {
      "status": {
        "unknown": 141,
        "draft_value_needs_independent_review": 359
      },
      "unknownValue": 141
    },
    "billingInterval": {
      "status": {
        "draft_value_needs_independent_review": 461,
        "unknown": 39
      },
      "unknownValue": 39
    }
  },
  "signalCounts": {
    "price": 1032,
    "usage_limit": 571,
    "billing_interval": 780,
    "free_trial": 210,
    "custom_quote": 228,
    "free_plan": 89
  },
  "totalSignals": 2910
}
```

## Interpretation
- All 500 profiles remain review drafts; search snippets and source excerpts do not independently verify claims.
- 406 profiles had at least one candidate source URL before this pass. 94 did not; 93 now have a newly discovered vendor-domain page fetched. ID 586 remains blocked by an official-host timeout.
- Existing candidate signals are not treated as confirmed prices or entitlements.
- The next step is claim-level reconciliation: compare each profile's structured values and evidenceRefs with the actual official page, then keep unresolved values unknown.
