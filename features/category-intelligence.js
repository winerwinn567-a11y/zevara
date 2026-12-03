"use strict";

/*
 * BENITEZH controlled discovery taxonomy.
 * Raw vendor/editorial category labels are never overwritten. Unmatched labels
 * remain visible as Unclassified until a human review assigns a primary group.
 */
const PRIMARY_CATEGORIES = Object.freeze([
  "AI & Machine Learning",
  "Automation & Integration",
  "Business Operations",
  "CRM & Sales",
  "Customer Experience",
  "Data & Analytics",
  "Design & Creative",
  "Developer Tools",
  "Ecommerce & Retail",
  "Education & Learning",
  "Finance & Accounting",
  "Healthcare",
  "HR & Recruiting",
  "IT & Security",
  "Legal & Compliance",
  "Marketing & Growth",
  "Product & Project Management",
  "Productivity & Collaboration",
  "Real Estate & Property",
  "Scheduling & Events",
  "Travel & Expense",
  "Website & Content",
  "Unclassified"
]);

const RULES = [
  ["Healthcare", /\b(health|healthcare|medical|clinical|ehr|emr|dental|patient|behavioral health|telehealth|pharmacy)\b/],
  ["Legal & Compliance", /\b(legal|law firm|contract|signature|signing|agreement|compliance|governance|case management|ediscovery|litigation|immigration)\b/],
  ["Real Estate & Property", /\b(real estate|property management|vacation rental|rental operations|hotel property)\b/],
  ["Business Operations", /\b(field service|construction|contractor|jobsite|home service|erp|enterprise resource planning|warehouse|fulfillment|shipping|logistics|restaurant|hospitality|salon|fitness|wellness|business management|managed service provider|msp)\b/],
  ["Travel & Expense", /\b(travel|expense|corporate card|spend management|employee spend)\b/],
  ["HR & Recruiting", /\b(hr|human resources|human capital|payroll|recruit|applicant tracking|talent|workforce|employer of record|\beor\b)\b/],
  ["Finance & Accounting", /\b(accounting|accountant|bookkeeping|invoic|billing|accounts payable|accounts receivable|financial|treasury|tax|payment|payments|buy now pay later|\bbnpl\b|insurance|subscription management|quote to cash|business banking)\b/],
  ["Ecommerce & Retail", /\b(ecommerce|e-commerce|enterprise commerce|digital commerce|omnichannel|retail|shopping cart|merchant|inventory|order management|point of sale|\bpos\b|marketplace|subscription commerce)\b/],
  ["Education & Learning", /\b(education|learning|learning management|\blms\b|training|course|school|student|skills development)\b/],
  ["Scheduling & Events", /\b(scheduling|appointment|booking|event|webinar|audience engagement|live q and a|ticketing|registration|calendar|tour and activity)\b/],
  ["Customer Experience", /\b(customer support|customer service|help desk|helpdesk|live chat|contact center|call center|customer engagement|customer feedback|customer experience|customer success|reputation management|reviews & reputation)\b/],
  ["CRM & Sales", /\b(crm|sales|revenue operations|revenue orchestration|sales engagement|call tracking|lead attribution|lead generation|prospecting|sales enablement)\b/],
  ["Marketing & Growth", /\b(marketing|email|newsletter|seo|search engine optimization|social media|advertising|ad tech|content discovery|affiliate|conversion optimization|growth|loyalty|retention|marketing automation|public relations|\bpr\b)\b/],
  ["Data & Analytics", /\b(analytics|business intelligence|\bbi\b|data integration|data engineering|data platform|data warehouse|warehousing|observability|evaluation|product analytics|experimentation|reporting|survey|research|citation intelligence|kpi|\betl\b|\belt\b|\bllm ops\b)\b/],
  ["Developer Tools", /\b(developer|devops|devsecops|software development|web development|cloud deployment|cloud database|development environment|software delivery|api|git|repository|code review|testing|test management|qa|ci\/cd|container|kubernetes|model serving|runtime|framework|database|cloud data|application monitoring|feature flags|search as a service|cloud application platform|development environment|app builder|low code|no code|internal tools|backend as a service)\b/],
  ["IT & Security", /\b(security|cybersecurity|identity|authentication|access management|\biam\b|vpn|network|cloud security|cnapp|endpoint|it service management|\bitsm\b|infrastructure|hosting|backup|disaster recovery|password|secrets management|remote support|remote access|remote monitoring|managed detection|vulnerability|zero trust|incident management)\b/],
  ["Design & Creative", /\b(design|creative|graphic|video|audio|music|voice|text-to-speech|presentation|prototyp\\w*|wireframing|ui\/ux|user research|image generation|animation|photo|illustration|digital asset management|asset management|interactive presentation)\b/],
  ["Website & Content", /\b(website|web site|website builder|cms|content management|wordpress|blogging|publishing|landing page|web hosting|domain|headless|writing|editorial|grammar|style checking)\b/],
  ["Product & Project Management", /\b(project management|product management|product adoption|product onboarding|product roadmap|strategic planning|project planning|gantt|agile|issue tracking|work management|task management|professional services automation|\bpsa\b|roadmap)\b/],
  ["Productivity & Collaboration", /\b(productivity|collaboration|communication|team communication|whiteboard|knowledge management|document management|file sharing|cloud storage|note taking|workspace|intranet|community platform|document workflows|pdf editing|pdf conversion|forms|surveys|meeting intelligence|transcription|time tracking|invoicing|documentation|knowledge base|wiki|business phone|communications platform|interactive presentation)\b/],
  ["Automation & Integration", /\b(automation|workflow|integration|\bipaas\b|orchestration|no-code|low-code|rpa|business process)\b/],
  ["AI & Machine Learning", /\b(ai|artificial intelligence|machine learning|\bml\b|\bllm\b|agent|agents|model api|generative|research api|ai search|ai assistant|ai coding)\b/]
];

function normalizeCategory(value) {
  return typeof value === "string"
    ? value.normalize("NFKC").toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim()
    : "";
}

function mapPrimaryCategory(rawCategory) {
  const raw = typeof rawCategory === "string" ? rawCategory.trim() : "";
  const normalized = normalizeCategory(raw);
  if (!normalized) return { primaryCategory: "Unclassified", rawCategory: raw, reviewRequired: true };
  for (const [primaryCategory, pattern] of RULES) {
    if (pattern.test(normalized)) {
      return { primaryCategory, rawCategory: raw, reviewRequired: false };
    }
  }
  return { primaryCategory: "Unclassified", rawCategory: raw, reviewRequired: true };
}

function buildCategoryIndex(catalog) {
  if (!Array.isArray(catalog)) throw new Error("Category index expects a catalog array.");
  const counts = new Map();
  const rawCategories = new Set();
  let mapped = 0;
  let unclassified = 0;
  for (const record of catalog) {
    const raw = record && (record.cat || record.category);
    const result = mapPrimaryCategory(raw);
    counts.set(result.primaryCategory, (counts.get(result.primaryCategory) || 0) + 1);
    if (result.rawCategory) rawCategories.add(result.rawCategory);
    if (result.reviewRequired) unclassified++;
    else mapped++;
  }
  const categories = Array.from(counts, ([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  return {
    total: catalog.length,
    mapped,
    unclassified,
    rawCategoryCount: rawCategories.size,
    rawCategories: Array.from(rawCategories).sort((a, b) => a.localeCompare(b)),
    categories
  };
}

const api = { PRIMARY_CATEGORIES, normalizeCategory, mapPrimaryCategory, buildCategoryIndex };
if (typeof module !== "undefined" && module.exports) module.exports = api;
if (typeof globalThis !== "undefined") globalThis.BENITEZHCategoryIntelligence = api;
