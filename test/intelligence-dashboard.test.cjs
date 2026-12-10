const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const dashboardPath = path.join(__dirname, "..", "internal", "intelligence.html");
const html = () => fs.readFileSync(dashboardPath, "utf8");

test("dashboard uses the final workspace names consistently in navigation and overview", () => {
  const source = html();
  for (const section of ["Market Intelligence", "Security Monitor", "Compliance Intelligence", "Affiliate Intelligence", "Analytics &amp; Revenue", "AI Team Operations"]) {
    assert.match(source, new RegExp(section, "i"));
  }
  assert.ok(source.includes('data-view="security"><span>⬡</span>Security Monitor</button>'));
  assert.ok(source.includes('data-view="revenue"><span>↗</span>Analytics &amp; Revenue</button>'));
  assert.ok(source.includes('data-view="agents"><span>✳</span>AI Team Operations</button>'));
});

test("unconnected metrics are explicitly marked and no fabricated KPI values are seeded", () => {
  const source = html();
  assert.match(source, /Not connected|Belum terhubung/i);
  assert.match(source, /Waiting for verified data|Menunggu data/i);
  assert.doesNotMatch(source, /\$\s?\d[\d,.]*\s?(?:M|K|million)|\b\d+(?:\.\d+)?%\s*(?:CTR|conversion|growth)/i);
});

test("dashboard is non-indexable and has no privileged API endpoint", () => {
  const source = html();
  assert.match(source, /name=["']robots["'][^>]*noindex/i);
  assert.doesNotMatch(source, /https?:\/\/[^\s"']+\/api\/(?:admin|security|revenue)/i);
});

test("dashboard is a preview shell, not an authentication implementation", () => {
  const source = html();
  assert.match(source, /Preview mode/i);
  assert.match(source, /authentication|auth/i);
  assert.match(source, /SSO|deployment protection/i);
});

test("dashboard uses a bright white theme for eye comfort", () => {
  const source = html();
  assert.match(source, /color-scheme:light/);
  assert.match(source, /--bg:#f7f9fc/);
  assert.match(source, /background:#fff/);
  assert.doesNotMatch(source, /color-scheme:dark|background:#0b1020|background:#11182a/);
});


test("market and security evidence panels link to their recorded Notion sources", () => {
  const source = html();
  assert.match(source, /https:\/\/app\.notion\.com\/p\/41ae7886d6b681e18856d14a5c984790/);
  assert.match(source, /https:\/\/app\.notion\.com\/p\/41ae7886d6b6817d9f9bd992034d883d/);
  assert.match(source, /17 Nov 2026/);
});

test("dashboard typography remains readable on desktop and mobile", () => {
  const source = html();
  assert.ok(source.includes("font:16px/1.65 Inter,system-ui,sans-serif"));
  assert.match(source, /font-size:12px/);
  assert.match(source, /min-width:600px;border-collapse:collapse/);
  assert.ok(source.includes("@media(max-width:680px)"));
});


test("dashboard supports keyboard navigation, skip link, and reduced motion", () => {
  const source = html();
  assert.match(source, /class="skip-link" href="#main-content"/);
  assert.match(source, /id="main-content" tabindex="-1"/);
  assert.match(source, /:focus-visible/);
  assert.match(source, /prefers-reduced-motion:reduce/);
  assert.match(source, /aria-label="Workspace"/);
  assert.match(source, /aria-label="Mobile workspace"/);
  assert.match(source, /aria-label="Operations"/);
  assert.match(source, /aria-current/);
  assert.match(source, /for="agentSearch"/);
});


test("mobile navigation exposes every workspace and reload control performs a real reload", () => {
  const source = html();
  const start = source.indexOf('<nav class="mobile"');
  const end = source.indexOf("</nav>", start);
  assert.ok(start >= 0 && end > start, "mobile navigation exists");
  const mobile = source.slice(start, end);
  for (const view of ["overview", "market", "security", "compliance", "affiliate", "revenue", "agents", "sources"]) {
    assert.ok(mobile.includes('data-view="' + view + '"'), view + " is available on mobile");
  }
  assert.ok(source.includes("grid-template-columns:repeat(8,minmax(74px,1fr))"));
  assert.ok(source.includes('addEventListener("click",()=>window.location.reload())'));
});


test("static dashboard exposes no client secrets, storage access, or untrusted external scripts", () => {
  const source = html();
  assert.doesNotMatch(source, /(?:sk-[A-Za-z0-9]{16,}|gh[pousr]_[A-Za-z0-9]{20,}|Bearer\s+[A-Za-z0-9._-]{16,}|api[_-]?key\s*[:=])/i);
  assert.doesNotMatch(source, /localStorage|sessionStorage|document\.cookie|fetch\s*\(|XMLHttpRequest|WebSocket/i);
  assert.doesNotMatch(source, /<script\b[^>]*\bsrc\s*=/i);
  const externalLinks = [...source.matchAll(/<a\b[^>]*href=["']https?:\/\/[^"']+["'][^>]*>/gi)].map(match => match[0]);
  for (const link of externalLinks) {
    if (/target=["']_blank/i.test(link)) {
      assert.match(link, /rel=["'][^"']*noopener[^"']*["']/i);
    }
  }
});
