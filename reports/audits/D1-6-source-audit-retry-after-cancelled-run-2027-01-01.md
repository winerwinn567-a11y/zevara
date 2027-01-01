# D1.6 source audit retry marker — 2027-01-01

The previous push-triggered catalog audit run for the 1207–1218 evidence refresh was cancelled before its job started. This marker requests a fresh full-catalog audit and review-queue rebuild against the current PR #208 head. No new vendor research is performed by this marker; it only requests regeneration of the derived audit and queue after the documented profile data changes.

Do not repeat the 1207–1218 source checks or any previously reviewed URL.