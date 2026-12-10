"""Deterministic, read-only analysis of features/catalog.json for the catalog foundation.

Writes review artifacts only. Never modifies catalog.json or any database.
Usage: python3 -I scripts/catalog-foundation/build_reports.py
Stdlib only (no network, no third-party packages).
"""
import csv, hashlib, json, os, re, collections
from urllib.parse import urlparse

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SRC = os.path.join(ROOT, "features", "catalog.json")
OUT = os.path.join(ROOT, "docs", "catalog-foundation")
os.makedirs(OUT, exist_ok=True)

raw = open(SRC, "rb").read()
records = json.loads(raw.decode("utf-8"))
sha = hashlib.sha256(raw).hexdigest()

# Proposed controlled taxonomy (level 1). Rules are checked in order; first match wins.
# Specific intent words come first so "Customer Support" beats generic "Customer".
RULES = [
    ("Security & Compliance",        ["security", "compliance", "identity", "password", "privacy", "governance", "audit", "authentication", "access management", "vault"]),
    ("Legal & Contracts",            ["legal", "contract", "e-signature", "e-sign", "signature", "clm"]),
    ("HR, Payroll & Recruiting",     ["payroll", "hcm", "applicant", "recruit", "hiring", "workforce", "human resource", " hr", "employee"]),
    ("Accounting & Finance",         ["accounting", "invoic", "bookkeep", "expense", "tax", "billing", "finance", "financial", "procurement", "spend", "accounts payable", "receivable"]),
    ("Payments & Commerce",          ["payment", "checkout", "merchant", "ecommerce", "e-commerce", "commerce", "point of sale", "pos", "storefront", "buy now"]),
    ("Customer Support & Service",   ["help desk", "helpdesk", "customer support", "customer service", "service desk", "contact center", "contact centre", "support"]),
    ("CRM & Sales",                  ["crm", "sales", "pipeline", "lead", "revenue", "customer success", "account management", "customer health"]),
    ("Marketing & Advertising",      ["marketing", "email", "campaign", "seo", "social media", "advertis", "webinar", "landing", "newsletter", "affiliate"]),
    ("Forms, Surveys & Workflows",   ["form", "survey", "workflow automation", "no-code", "low-code", "approval", "live q&a", "audience engagement"]),
    ("AI & Automation",              ["ai ", "ai-", "agent", "automation", "orchestration", "llm", "assistant", "chatbot"]),
    ("Data & Analytics",             ["analytics", "intelligence", "data", "business intelligence", "warehouse", "etl", "dataops", "reporting", "dashboard"]),
    ("Developer & IT Operations",    ["developer", "devops", "api", "backend", "database", "infrastructure", "it service", "itsm", "monitoring", "hosting", "cloud", "observability", "deployment", "ci/cd", "software delivery", "test", "qa", "code", "development environment", "ide"]),
    ("Project & Task Management",    ["project", "task", "kanban", "planning", "portfolio"]),
    ("Productivity & Collaboration", ["productivity", "collaboration", "communication", "chat", "knowledge", "wiki", "notes", "note-taking", "document", "office", "calendar", "meeting", "video conferencing", "workspace", "messaging", "community"]),
    ("Design & Creative",            ["design", "graphic", "photo", "video", "creative", "editing", "image", "audio", "digital asset", "presentation", "animat"]),
    ("Education & Learning",         ["learning", "education", "lms", "course", "training", "school", "tutor"]),
    ("Healthcare",                   ["health", "patient", "clinic", "medical", "pharmacy", "dental", "practice management"]),
    ("Booking & Scheduling",         ["booking", "appointment", "scheduling", "reservation", "tour & activity"]),
    ("Real Estate & Property",       ["real estate", "property", "rental", "lease"]),
    ("Field Service & Operations",   ["field service", "dispatch", "inventory", "logistics", "warehouse management", "fleet", "manufactur", "stockroom", "trades", "supply chain", "procure", "construction", "jobsite", "takeoff", "estimating"]),
    ("Events & Ticketing",           ["event", "ticketing", "attendee", "registration", "ticket sales"]),
    ("Travel & Expenses",            ["travel"]),
    ("Website & Digital Experience", ["website", "cms", "site builder", "digital experience", "web builder", "digital presence", "personalization"]),
]
OTHER = "Needs Review"

def classify(label):
    t = " " + label.lower() + " "
    hits = []
    for cat, kws in RULES:
        for kw in kws:
            if kw in t:
                hits.append((cat, kw))
                break
    if not hits:
        return OTHER, "none", "low"
    cats = {h[0] for h in hits}
    top, kw = hits[0]
    if len(cats) == 1:
        conf = "high" if len(kw) >= 5 else "medium"
    else:
        conf = "medium"   # several categories match: ambiguous, keep first, flag for review
    return top, kw, conf

labels = collections.Counter(r["category"] for r in records)
with open(os.path.join(OUT, "category-mapping.csv"), "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["source_label", "tool_count", "proposed_category", "matched_keyword", "confidence", "needs_human_review"])
    for label, n in sorted(labels.items(), key=lambda x: (-x[1], x[0])):
        cat, kw, conf = classify(label)
        review = "yes" if (conf != "high" or cat == OTHER) else "no"
        w.writerow([label, n, cat, kw, conf, review])

mapping = [classify(l) for l in labels]
by_conf = collections.Counter(c for _, _, c in mapping)
by_cat = collections.Counter()
for label, n in labels.items():
    by_cat[classify(label)[0]] += n
tools_needing_review = sum(n for label, n in labels.items() if classify(label)[2] != "high" or classify(label)[0] == OTHER)

def root_domain(url):
    h = urlparse(url or "").netloc.lower()
    return h[4:] if h.startswith("www.") else h

by_domain = collections.defaultdict(list)
for r in records:
    d = root_domain(r.get("officialWebsiteUrl"))
    if d:
        by_domain[d].append(r)
with open(os.path.join(OUT, "duplicate-candidates.csv"), "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["official_domain", "tool_count", "tool_ids", "tool_names", "suggested_action"])
    for d, rs in sorted(by_domain.items(), key=lambda x: -len(x[1])):
        if len(rs) < 2:
            continue
        names = [r["name"] for r in rs]
        action = "review: same vendor, possibly rebrand or variant of one product" if len(rs) <= 3 else "keep: likely separate products of one vendor suite; confirm"
        w.writerow([d, len(rs), ";".join(str(r["id"]) for r in rs), " | ".join(names), action])

summary = {
    "source_file": "features/catalog.json",
    "source_sha256": sha,
    "record_count": len(records),
    "distinct_source_labels": len(labels),
    "labels_singleton": sum(1 for v in labels.values() if v == 1),
    "proposed_category_count": len({classify(l)[0] for l in labels}),
    "mapping_confidence": dict(by_conf),
    "tools_by_proposed_category": dict(by_cat.most_common()),
    "tools_needing_human_review_by_category": tools_needing_review,
    "domains_with_multiple_records": sum(1 for rs in by_domain.values() if len(rs) > 1),
    "records_in_those_domains": sum(len(rs) for rs in by_domain.values() if len(rs) > 1),
    "records_dropped": 0,
    "records_modified": 0,
}
with open(os.path.join(OUT, "summary.json"), "w", encoding="utf-8") as f:
    json.dump(summary, f, indent=2, ensure_ascii=False)
print(json.dumps(summary, indent=2, ensure_ascii=False))
