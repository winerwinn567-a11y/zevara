"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { mapPrimaryCategory, buildCategoryIndex, PRIMARY_CATEGORIES } = require("../features/category-intelligence.js");

test("maps known source categories to stable primary categories without mutating source records", () => {
  const record = { name: "Example", cat: "Email Marketing & Newsletter Software" };
  const mapped = mapPrimaryCategory(record.cat);
  assert.equal(mapped.primaryCategory, "Marketing & Growth");
  assert.equal(mapped.rawCategory, record.cat);
  assert.equal(mapped.reviewRequired, false);
  assert.equal(record.primaryCategory, undefined);
});

test("maps related category variants into the same discovery group", () => {
  const a = mapPrimaryCategory("Project Management & Team Collaboration");
  const b = mapPrimaryCategory("Agile Project Management");
  assert.equal(a.primaryCategory, "Product & Project Management");
  assert.equal(b.primaryCategory, "Product & Project Management");
});

test("keeps unknown and empty category labels visible as unclassified for review", () => {
  for (const raw of ["", "Unmapped Vendor Category 987"]) {
    const mapped = mapPrimaryCategory(raw);
    assert.equal(mapped.primaryCategory, "Unclassified");
    assert.equal(mapped.reviewRequired, true);
    assert.equal(mapped.rawCategory, raw);
  }
});

test("builds category counts across every catalog record and preserves raw labels", () => {
  const catalog = [
    { name: "A", cat: "Email Marketing" },
    { name: "B", cat: "Email & SMS Marketing" },
    { name: "C", cat: "CRM" },
    { name: "D", cat: "Vendor-only taxonomy" }
  ];
  const index = buildCategoryIndex(catalog);
  assert.equal(index.total, 4);
  assert.equal(index.mapped, 3);
  assert.equal(index.unclassified, 1);
  assert.equal(index.categories.find(x => x.name === "Marketing & Growth").count, 2);
  assert.equal(index.categories.find(x => x.name === "CRM & Sales").count, 1);
  assert.equal(index.categories.find(x => x.name === "Unclassified").count, 1);
  assert.ok(index.rawCategories.includes("Vendor-only taxonomy"));
  assert.equal(index.categories.reduce((sum, item) => sum + item.count, 0), catalog.length);
});

test("exports a stable finite taxonomy", () => {
  assert.ok(PRIMARY_CATEGORIES.includes("Unclassified"));
  assert.equal(new Set(PRIMARY_CATEGORIES).size, PRIMARY_CATEGORIES.length);
});

test("maps representative business software labels to their intended discovery groups", () => {
  assert.equal(mapPrimaryCategory("E-Signature & Document Workflows").primaryCategory, "Legal & Compliance");
  assert.equal(mapPrimaryCategory("Property Management & Real Estate Operations").primaryCategory, "Real Estate & Property");
  assert.equal(mapPrimaryCategory("Field Service Management").primaryCategory, "Business Operations");
  assert.equal(mapPrimaryCategory("Interactive Prototyping").primaryCategory, "Design & Creative");
  assert.equal(mapPrimaryCategory("Customer Engagement & Lifecycle Messaging").primaryCategory, "Customer Experience");
  assert.equal(mapPrimaryCategory("Revenue Operations & Forecasting").primaryCategory, "CRM & Sales");
});

test("maps every current catalog record and leaves zero categories unclassified", () => {
  const catalog = require("../features/catalog.json");
  const index = buildCategoryIndex(catalog);
  assert.equal(index.total, 1250);
  assert.equal(index.categories.reduce((sum, item) => sum + item.count, 0), catalog.length);
  assert.equal(index.mapped, 1250);
  assert.equal(index.unclassified, 0);
  assert.equal(index.mapped + index.unclassified, index.total);
});


test("classifies the 73 previously unclassified vendor labels with explicit reviewed mappings", () => {
  const reviewed = {
    "Academic Literature Discovery & Visualization": "Data & Analytics",
    "Academic Search & Discovery": "Data & Analytics",
    "Animated Presentations": "Design & Creative",
    "Assessment & Grading Software": "Education & Learning",
    "Benefits Administration & Employee Engagement": "HR & Recruiting",
    "Browser-Based Development Environments": "Developer Tools",
    "Cloud Development Environments": "Developer Tools",
    "Collaborative Docs & Workspaces": "Productivity & Collaboration",
    "Community & Membership Platforms": "Productivity & Collaboration",
    "Community Messaging": "Productivity & Collaboration",
    "Conversation Intelligence": "Customer Experience",
    "Creator Commerce": "Ecommerce & Retail",
    "Creator Sponsorship Management": "Marketing & Growth",
    "Customer & Employee Experience Management": "Customer Experience",
    "Customer Community Software": "Customer Experience",
    "Digital Asset Subscription": "Design & Creative",
    "Digital Products & Courses": "Education & Learning",
    "Document Processing & Data Extraction": "Productivity & Collaboration",
    "Employee Benefits & Benefits Administration": "HR & Recruiting",
    "Employee Benefits Administration": "HR & Recruiting",
    "Encrypted Collaborative Office Suite": "Productivity & Collaboration",
    "File Conversion & Document Processing": "Productivity & Collaboration",
    "File Processing & Media APIs": "Developer Tools",
    "File Upload & Delivery APIs": "Developer Tools",
    "File Upload & Transformation APIs": "Developer Tools",
    "Font Subscription": "Design & Creative",
    "Free Font Library": "Design & Creative",
    "Free Stock Media": "Design & Creative",
    "Hotel Commerce & Channel Management": "Business Operations",
    "Icon & Symbol Library": "Design & Creative",
    "Icon Library": "Design & Creative",
    "Icon Toolkit": "Design & Creative",
    "Image Optimization & Delivery": "Developer Tools",
    "Interactive Content Creation": "Design & Creative",
    "Interactive Lessons & Classroom Engagement": "Education & Learning",
    "Managed Cloud Databases": "Developer Tools",
    "Meeting Notes & Intelligence": "Productivity & Collaboration",
    "Meeting Recording & Insights": "Productivity & Collaboration",
    "MLOps & Experiment Tracking": "Developer Tools",
    "Multistreaming": "Design & Creative",
    "Online Courses & Professional Certificates": "Education & Learning",
    "Online Office Suite & Document Editing": "Productivity & Collaboration",
    "Online Proctoring & Assessment Services": "Education & Learning",
    "Open-Source Code Editors": "Developer Tools",
    "Open-Source Community Forums": "Productivity & Collaboration",
    "Open-Source Image Upscaling": "Design & Creative",
    "Open-Source Read-It-Later": "Productivity & Collaboration",
    "Outliner & Knowledge Graph": "Productivity & Collaboration",
    "Performance Management & Employee Engagement": "HR & Recruiting",
    "Process & SOP Management": "Business Operations",
    "Product Reviews & Customer Content": "Customer Experience",
    "Ratings, Reviews & User-Generated Content": "Customer Experience",
    "Read-It-Later & Reading": "Productivity & Collaboration",
    "Returns & Post-Purchase Management": "Ecommerce & Retail",
    "Screen Recording & Editing": "Design & Creative",
    "Search Engine Data APIs": "Developer Tools",
    "Secure Digital Assessment & Exam Management": "Education & Learning",
    "Secure Team Messaging": "Productivity & Collaboration",
    "Sponsorship Management": "Marketing & Growth",
    "Spreadsheet & Data Integrations": "Data & Analytics",
    "Stock Media Library": "Design & Creative",
    "Stock Photography": "Design & Creative",
    "Systematic Review & Evidence Management": "Data & Analytics",
    "Systematic Review & Evidence Synthesis": "Data & Analytics",
    "Threaded Team Chat": "Productivity & Collaboration",
    "UX Flow Inspiration": "Design & Creative",
    "Virtual & Hybrid Events": "Scheduling & Events",
    "Virtual Summit Platform": "Scheduling & Events",
    "Visual Content & Presentations": "Design & Creative",
    "Visual Frontend Development": "Developer Tools",
    "Visual Mobile & Web App Development": "Developer Tools",
    "Web Typography": "Design & Creative",
    "Webinars & Digital Engagement": "Scheduling & Events"
  };
  for (const [raw, expected] of Object.entries(reviewed)) {
    const actual = mapPrimaryCategory(raw);
    assert.equal(actual.primaryCategory, expected, raw);
    assert.equal(actual.reviewRequired, false, raw);
    assert.equal(actual.rawCategory, raw, raw);
  }
});
