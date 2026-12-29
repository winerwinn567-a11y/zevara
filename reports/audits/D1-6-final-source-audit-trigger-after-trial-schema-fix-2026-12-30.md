# D1.6 full-catalog source audit trigger after trial evidence schema fix

Date: 2026-12-30

The catalog and BENITEZH regression suites now pass after correcting the trial evidence references for catalog IDs 1155, 1178, 1245 and 1246. Trigger the full live official-source audit against this exact PR branch head, rebuild the 1,250-profile pricing evidence review queue, and persist both reports to `d1-6-audit-reports`. This marker adds no pricing claims and does not promote any profile to verified.
