"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const {
  selectMonitorSources,
  extractReadableText,
  isAllowedSourceUrl,
  monitorSources,
  fetchSource
} = require("../scripts/truth-observatory-monitor.cjs");

test("selects only unique official pricing references with safe HTTPS URLs", () => {
  const catalog = [
    { name: "A", slug: "a", sources: [
      { kind: "official_pricing_reference", url: "https://vendor.example/pricing" },
      { kind: "official_product_page", url: "https://vendor.example/product" }
    ] },
    { name: "A duplicate", slug: "a2", sources: [
      { kind: "official_pricing_reference", url: "https://vendor.example/pricing" }
    ] },
    { name: "Unsafe", slug: "bad", sources: [
      { kind: "official_pricing_reference", url: "http://bad.example/pricing" },
      { kind: "official_pricing_reference", url: "https://127.0.0.1/pricing" }
    ] }
  ];
  assert.deepEqual(selectMonitorSources(catalog), [
    { url: "https://vendor.example/pricing", kind: "official_pricing_reference", vendor: "A", slug: "a" }
  ]);
});

test("extracts readable text and removes scripts, styles, and markup", () => {
  const text = extractReadableText("<html><style>hide me</style><script>secret()</script><h1>Pricing &amp; plans</h1><p>Free tier</p></html>");
  assert.equal(text, "Pricing & plans Free tier");
});

test("rejects unsafe URL protocols, credentials, localhost, and private IP ranges", () => {
  for (const url of [
    "http://vendor.example/",
    "file:///etc/passwd",
    "https://user:pass@vendor.example/",
    "https://localhost/pricing",
    "https://10.0.0.1/pricing",
    "https://192.168.1.1/pricing",
    "https://172.16.0.2/pricing",
    "https://8.8.8.8/pricing"
  ]) assert.equal(isAllowedSourceUrl(url), false, url);
  assert.equal(isAllowedSourceUrl("https://vendor.example/pricing"), true);
});

test("records first successful snapshot without reporting a change", async () => {
  const result = await monitorSources({
    catalog: [{ name: "Vendor", slug: "vendor", sources: [{ kind: "official_pricing_reference", url: "https://vendor.example/pricing" }] }],
    state: { schemaVersion: 1, sources: {} },
    now: "2026-12-04T09:00:00.000Z",
    fetchImpl: async () => new Response("<h1>Plans</h1><p>$10 per month</p>", { status: 200, headers: { "content-type": "text/html" } })
  });
  assert.equal(result.report.changes.length, 0);
  assert.equal(result.report.sources.length, 1);
  assert.equal(result.report.summary.attempted, 1);
  assert.equal(result.report.newSources.length, 1);
  assert.equal(result.report.summary.newlyTracked, 1);
  assert.equal(result.state.sources["https://vendor.example/pricing"].verified, false);
  assert.match(result.state.sources["https://vendor.example/pricing"].sha256, /^[a-f0-9]{64}$/);
});

test("detects source text changes and retains excerpts for human review", async () => {
  const url = "https://vendor.example/pricing";
  const state = { schemaVersion: 1, sources: { [url]: {
    vendor: "Vendor", slug: "vendor", sha256: "old-hash", checkedAt: "2026-12-03T09:00:00.000Z",
    excerpt: "Old pricing", verified: false
  } } };
  const result = await monitorSources({
    catalog: [{ name: "Vendor", slug: "vendor", sources: [{ kind: "official_pricing_reference", url }] }],
    state, now: "2026-12-04T09:00:00.000Z",
    fetchImpl: async () => new Response("<h1>New pricing</h1><p>$15 per month</p>", { status: 200, headers: { "content-type": "text/html" } })
  });
  assert.equal(result.report.changes.length, 1);
  assert.equal(result.report.changes[0].url, url);
  assert.match(result.report.changes[0].currentExcerpt, /New pricing/);
  assert.equal(result.state.sources[url].verified, false);
});

test("preserves last good baseline when a source fetch fails", async () => {
  const url = "https://vendor.example/pricing";
  const previous = { vendor: "Vendor", slug: "vendor", sha256: "known-hash", checkedAt: "2026-12-03T09:00:00.000Z", excerpt: "Baseline", verified: false };
  const result = await monitorSources({
    catalog: [{ name: "Vendor", slug: "vendor", sources: [{ kind: "official_pricing_reference", url }] }],
    state: { schemaVersion: 1, sources: { [url]: previous } },
    now: "2026-12-04T09:00:00.000Z",
    fetchImpl: async () => new Response("Unavailable", { status: 503 })
  });
  assert.equal(result.report.failures.length, 1);
  assert.equal(result.report.summary.attempted, 1);
  assert.equal(result.state.sources[url].sha256, "known-hash");
  assert.equal(result.state.sources[url].verified, false);
});


test("blocks cross-host redirects rather than following an untrusted destination", async () => {
 await assert.rejects(
  fetchSource("https://vendor.example/pricing", async () => new Response("", {
   status: 302, headers: { location: "https://other.example/collect" }
  })),
  /Cross-host redirect blocked/
 );
});

test("rejects non-HTML responses instead of hashing opaque or binary content", async () => {
 await assert.rejects(
  fetchSource("https://vendor.example/pricing", async () => new Response("binary", {
   status: 200, headers: { "content-type": "application/pdf" }
  })),
  /Unsupported source content type/
 );
});


test("includes catalogued official pricing page variants but excludes product and candidate pages",()=>{
 const catalog=[
  {name:"Reference",slug:"reference",sources:[{kind:"official_pricing_reference",url:"https://a.example/pricing"}]},
  {name:"US",slug:"us",sources:[{kind:"official_us_pricing_page",url:"https://b.example/us-pricing"}]},
  {name:"Plans",slug:"plans",sources:[{kind:"official_plans_page",url:"https://c.example/plans"}]},
  {name:"Product",slug:"product",sources:[{kind:"official_product_page",url:"https://d.example/product"}]},
  {name:"Candidate",slug:"candidate",sources:[{kind:"official_product_page_candidate",url:"https://e.example/product"}]}
 ];
 const sources=selectMonitorSources(catalog);
 assert.deepEqual(sources.map(source=>source.kind),[
  "official_pricing_reference","official_us_pricing_page","official_plans_page"
 ]);
});


test("does not flag already baselined sources as newly tracked on unchanged runs", async () => {
 const url="https://vendor.example/pricing";
 const prior={vendor:"Vendor",slug:"vendor",url,sha256:"",checkedAt:"2026-12-03T09:00:00.000Z",excerpt:"",verified:false};
 const first=await monitorSources({
  catalog:[{name:"Vendor",slug:"vendor",sources:[{kind:"official_pricing_reference",url}]}],
  state:{schemaVersion:1,sources:{[url]:prior}},
  now:"2026-12-04T09:00:00.000Z",
  fetchImpl:async()=>new Response("<p>Same</p>",{status:200,headers:{"content-type":"text/html"}})
 });
 assert.equal(first.report.newSources.length,0);
 assert.equal(first.report.summary.newlyTracked,0);
});


test("publishes a new monitor report when coverage changes, but not on unchanged runs", async () => {
 const url="https://vendor.example/pricing";
 const catalog=[{name:"Vendor",slug:"vendor",sources:[{kind:"official_pricing_reference",url}]}];
 const first=await monitorSources({
  catalog,state:{schemaVersion:1,sources:{}},now:"2026-12-04T09:00:00.000Z",
  publishedReport:{schemaVersion:1,summary:{attempted:0},monitor:{sourceKinds:[]}},
  fetchImpl:async()=>new Response("<p>Stable</p>",{status:200,headers:{"content-type":"text/html"}})
 });
 assert.equal(first.publish,true);
 const next=await monitorSources({
  catalog,state:first.state,now:"2026-12-05T09:00:00.000Z",publishedReport:first.report,
  fetchImpl:async()=>new Response("<p>Stable</p>",{status:200,headers:{"content-type":"text/html"}})
 });
 assert.equal(next.publish,false);
});


test("records source recovery after a prior fetch failure without changing verification", async () => {
 const url="https://vendor.example/pricing";
 const previous={vendor:"Vendor",slug:"vendor",url,sha256:"known-hash",checkedAt:"2026-12-03T09:00:00.000Z",excerpt:"Baseline",lastAttemptAt:"2026-12-03T10:00:00.000Z",lastError:"Source returned HTTP 503.",verified:false};
 const result=await monitorSources({
  catalog:[{name:"Vendor",slug:"vendor",sources:[{kind:"official_pricing_reference",url}]}],
  state:{schemaVersion:1,sources:{[url]:previous}},
  now:"2026-12-04T09:00:00.000Z",
  fetchImpl:async()=>new Response("<p>Baseline</p>",{status:200,headers:{"content-type":"text/html"}})
 });
 assert.equal(result.report.recoveries.length,1);
 assert.equal(result.report.recoveries[0].vendor,"Vendor");
 assert.equal(result.report.recoveries[0].previousError,"Source returned HTTP 503.");
 assert.equal(result.report.summary.recovered,1);
 assert.equal(result.state.sources[url].lastError,undefined);
 assert.equal(result.state.sources[url].verified,false);
});


test("keeps a bounded append-only event history across monitor runs", async () => {
 const url="https://vendor.example/pricing";
 const catalog=[{name:"Vendor",slug:"vendor",sources:[{kind:"official_pricing_reference",url}]}];
 const first=await monitorSources({
  catalog,state:{schemaVersion:1,sources:{}},now:"2026-12-04T09:00:00.000Z",
  fetchImpl:async()=>new Response("<p>First version</p>",{status:200,headers:{"content-type":"text/html"}})
 });
 assert.equal(first.report.events.length,1);
 assert.equal(first.report.events[0].type,"source-added");
 const second=await monitorSources({
  catalog,state:first.state,now:"2026-12-05T09:00:00.000Z",
  fetchImpl:async()=>new Response("<p>Second version</p>",{status:200,headers:{"content-type":"text/html"}})
 });
 assert.equal(second.report.events.length,2);
 assert.equal(second.report.events[1].type,"source-changed");
 assert.equal(second.report.events[0].id,first.report.events[0].id);
 assert.equal(second.report.events.every(event=>event.verified===false),true);
 assert.equal(second.state.events.length,2);
});


test("records retrieval failures and recoveries in persistent history without verification",async()=>{
 const url="https://vendor.example/pricing";
 const catalog=[{name:"Vendor",slug:"vendor",sources:[{kind:"official_pricing_reference",url}]}];
 const failed=await monitorSources({
  catalog,state:{schemaVersion:1,sources:{}},now:"2026-12-04T09:00:00.000Z",
  fetchImpl:async()=>new Response("Unavailable",{status:503})
 });
 assert.equal(failed.report.events.length,1);
 assert.equal(failed.report.events[0].type,"source-failed");
 assert.equal(failed.report.events[0].verified,false);
 assert.equal(failed.state.sources[url].lastError,"Source returned HTTP 503.");
 const recovered=await monitorSources({
  catalog,state:failed.state,now:"2026-12-05T09:00:00.000Z",
  fetchImpl:async()=>new Response("<p>Recovered</p>",{status:200,headers:{"content-type":"text/html"}})
 });
 assert.equal(recovered.report.events.length,2);
 assert.equal(recovered.report.events[1].type,"source-recovered");
 assert.equal(recovered.report.events[1].verified,false);
 assert.equal(recovered.report.summary.recovered,1);
 assert.equal(recovered.report.newSources.length,0);
 assert.equal(recovered.state.sources[url].lastError,undefined);
});

test("caps retained monitor history at 500 events",async()=>{
 const events=Array.from({length:505},(_,i)=>({id:"event-"+i,type:"source-added",occurredAt:"2026-12-01T00:00:00.000Z",verified:false}));
 const result=await monitorSources({
  catalog:[],state:{schemaVersion:1,sources:{},events},
  now:"2026-12-04T09:00:00.000Z",
  fetchImpl:async()=>{throw new Error("not called")}
 });
 assert.equal(result.state.events.length,500);
 assert.equal(result.state.events[0].id,"event-5");
 assert.equal(result.report.events.length,500);
});


test("migrates existing source baselines into event history when legacy state has no events",async()=>{
 const url="https://vendor.example/pricing";
 const prior={vendor:"Vendor",slug:"vendor",url,sha256:"",checkedAt:"2026-12-03T09:00:00.000Z",excerpt:"Existing snapshot",verified:false};
 const result=await monitorSources({
  catalog:[{name:"Vendor",slug:"vendor",sources:[{kind:"official_pricing_reference",url}]}],
  state:{schemaVersion:1,lastRunAt:"2026-12-03T09:00:00.000Z",sources:{[url]:prior}},
  now:"2026-12-04T09:00:00.000Z",
  publishedReport:{summary:{attempted:1},monitor:{sourceKinds:["official_pricing_reference"]}},
  fetchImpl:async()=>new Response("<p>Existing snapshot</p>",{status:200,headers:{"content-type":"text/html"}})
 });
 assert.equal(result.state.events.length,1);
 assert.equal(result.state.events[0].type,"baseline-imported");
 assert.equal(result.state.events[0].occurredAt,"2026-12-03T09:00:00.000Z");
 assert.match(result.state.events[0].detail,/original snapshot date: 2026-12-03/);
 assert.equal(result.state.events[0].verified,false);
 assert.equal(result.report.events.length,1);
 assert.equal(result.publish,true);
 assert.equal(result.report.newSources.length,0);
});

test("legacy baseline is imported exactly once across repeated monitor runs",async()=>{
 const url="https://vendor.example/pricing";
 const prior={vendor:"Vendor",slug:"vendor",url,sha256:"",checkedAt:"2026-12-03T09:00:00.000Z",excerpt:"Existing snapshot",verified:false};
 const catalog=[{name:"Vendor",slug:"vendor",sources:[{kind:"official_pricing_reference",url}]}];
 const first=await monitorSources({
  catalog,state:{schemaVersion:1,lastRunAt:"2026-12-03T09:00:00.000Z",sources:{[url]:prior}},
  now:"2026-12-04T09:00:00.000Z",
  fetchImpl:async()=>new Response("<p>Existing snapshot</p>",{status:200,headers:{"content-type":"text/html"}})
 });
 const second=await monitorSources({
  catalog,state:first.state,now:"2026-12-05T09:00:00.000Z",
  fetchImpl:async()=>new Response("<p>Existing snapshot</p>",{status:200,headers:{"content-type":"text/html"}})
 });
 assert.equal(first.state.events.filter(e=>e.type==="baseline-imported").length,1);
 assert.equal(second.state.events.filter(e=>e.type==="baseline-imported").length,1);
 assert.equal(second.state.events.length,1);
});

function legacyBaselines(count) {
  const sources = {};
  const catalog = [];
  for (let i = 0; i < count; i++) {
    const url = "https://vendor" + i + ".example/pricing";
    const checkedAt = "2026-11-" + String(10 + i).padStart(2, "0") + "T08:00:00.000Z";
    sources[url] = { vendor: "Vendor " + i, slug: "vendor-" + i, url, sha256: String(i).padStart(64, "b"), checkedAt, contentLength: 500 + i, excerpt: "Snapshot " + i, verified: false };
    catalog.push({ name: "Vendor " + i, slug: "vendor-" + i, sources: [{ kind: "official_pricing_reference", url }] });
  }
  return { state: { schemaVersion: 1, lastRunAt: "2026-11-30T00:00:00.000Z", sources }, catalog };
}

test("baseline-imported events carry each source's historical snapshot date, not the run date", async () => {
  const { state, catalog } = legacyBaselines(4);
  const result = await monitorSources({
    catalog, state, now: "2026-12-10T00:00:00.000Z",
    fetchImpl: async () => { throw new Error("offline"); }
  });
  const imported = result.state.events.filter(e => e.type === "baseline-imported");
  assert.equal(imported.length, 4);
  for (const event of imported) {
    const legacy = state.sources[event.url];
    assert.equal(event.occurredAt, legacy.checkedAt, "occurredAt must equal the legacy checkedAt for " + event.url);
    assert.notEqual(event.occurredAt, "2026-12-10T00:00:00.000Z");
    assert.equal(event.occurredAt.slice(0, 10), event.detail.match(/original snapshot date: (\d{4}-\d{2}-\d{2})/)[1]);
  }
});

test("a repeated run does not duplicate the migrated events or change their dates", async () => {
  const { state, catalog } = legacyBaselines(3);
  const offline = async () => { throw new Error("offline"); };
  const first = await monitorSources({ catalog, state, now: "2026-12-10T00:00:00.000Z", fetchImpl: offline });
  const second = await monitorSources({ catalog, state: first.state, now: "2026-12-11T00:00:00.000Z", fetchImpl: offline });
  const before = first.state.events.filter(e => e.type === "baseline-imported");
  const after = second.state.events.filter(e => e.type === "baseline-imported");
  assert.equal(after.length, 3);
  assert.deepEqual(after.map(e => [e.url, e.occurredAt, e.id]), before.map(e => [e.url, e.occurredAt, e.id]));
});

test("legacy source metadata survives a run that cannot fetch the source", async () => {
  const { state, catalog } = legacyBaselines(3);
  const result = await monitorSources({
    catalog, state, now: "2026-12-10T00:00:00.000Z",
    fetchImpl: async () => { throw new Error("offline"); }
  });
  for (const [url, legacy] of Object.entries(state.sources)) {
    const kept = result.state.sources[url];
    for (const field of Object.keys(legacy)) {
      if (field === "verified") continue;
      assert.deepEqual(kept[field], legacy[field], "field " + field + " changed for " + url);
    }
    assert.equal(kept.verified, false);
    assert.equal(typeof kept.lastError, "string");
  }
});
