"""Offline, read-only audit of features/catalog.json. Writes docs/catalog-foundation/tool-audit.csv.
No network access. Official-source verification is a separate, manual step.
Usage: python3 -I scripts/catalog-foundation/audit_tools.py
"""
import csv, json, os, re, collections
from urllib.parse import urlparse
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
d = json.load(open(os.path.join(ROOT, "features", "catalog.json"), encoding="utf-8"))
def ok_https(u):
    try: p = urlparse(u or ""); return p.scheme == "https" and bool(p.netloc) and " " not in u
    except Exception: return False
def root(u):
    h = urlparse(u or "").netloc.lower(); return h[4:] if h.startswith("www.") else h
names = collections.Counter(r["name"].strip().lower() for r in d)
rows = []
for r in d:
    issues = []
    if not ok_https(r.get("officialWebsiteUrl")): issues.append("official_url_invalid")
    if r.get("pricingUrl") and not ok_https(r["pricingUrl"]): issues.append("pricing_url_invalid")
    if not (r.get("desc") or "").strip(): issues.append("no_description")
    if not (r.get("bestFor") or "").strip(): issues.append("no_best_for")
    if not r.get("pros"): issues.append("no_strengths")
    if not r.get("cons"): issues.append("no_limitations")
    if not r.get("sources"): issues.append("no_sources")
    if r.get("verificationStatus") != "verified": issues.append("not_verified")
    if names[r["name"].strip().lower()] > 1: issues.append("duplicate_name")
    if r.get("affiliate") and not ok_https(r.get("affiliateUrl")): issues.append("affiliate_url_invalid")
    fields = [bool(r.get("desc")), bool(r.get("bestFor")), bool(r.get("pros")), bool(r.get("cons")), bool(r.get("sources")), ok_https(r.get("officialWebsiteUrl"))]
    rows.append({"id": r["id"], "name": r["name"], "slug": r.get("slug"), "domain": root(r.get("officialWebsiteUrl")),
                 "completeness": sum(fields), "issue_count": len(issues), "issues": ";".join(issues),
                 "affiliate": bool(r.get("affiliate"))})
rows.sort(key=lambda x: (-x["completeness"], x["issue_count"], x["id"]))
for i, row in enumerate(rows, 1): row["priority_rank"] = i if i <= 100 else ""
out = os.path.join(ROOT, "docs", "catalog-foundation", "tool-audit.csv")
with open(out, "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)
summary = collections.Counter()
for r in rows:
    for i in filter(None, r["issues"].split(";")): summary[i] += 1
print(json.dumps({"tools": len(rows), "issue_counts": dict(summary.most_common()),
                  "top100_avg_completeness": round(sum(r["completeness"] for r in rows[:100]) / 100, 2),
                  "tools_with_full_completeness_6_of_6": sum(1 for r in rows if r["completeness"] == 6)}, indent=2))
