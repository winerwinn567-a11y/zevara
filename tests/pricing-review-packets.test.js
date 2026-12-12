"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { buildPricingReviewPackets } = require("../features/pricing-review-packets.js");

test("creates exactly one review packet for every catalog ID, including missing source cases", () => {
  const catalog = [{id:1,name:"Alpha"},{id:2,name:"Beta"},{id:3,name:"Gamma"}];
  const audit = {items:[
    {catalogId:1,name:"Alpha",pages:[{kind:"pricing",status:"http_ok_html",url:"https://alpha.example/pricing",pricingSignals:[{type:"price",match:"$12/mo",context:"Starter $12/mo",verified:false,reviewState:"candidate_needs_review"}]}]},
    {catalogId:2,name:"Beta",pages:[{kind:"homepage",status:"http_ok_html",url:"https://beta.example/"}]},
    {catalogId:3,name:"Gamma",pages:[{kind:"pricing",status:"http_error",url:"https://gamma.example/pricing"}]}
  ]};
  const report = buildPricingReviewPackets({catalog,audit});
  assert.equal(report.summary.catalogCount,3);
  assert.equal(report.summary.uniqueCatalogIds,3);
  assert.equal(report.summary.needsClaimReview,1);
  assert.equal(report.summary.needsSourceDiscovery,2);
  assert.equal(report.packets[0].claims[0].verified,false);
  assert.equal(report.packets[0].claims[0].numericPrice,null);
  assert.equal(report.packets[0].claims[0].sourceUrl,"https://alpha.example/pricing");
});

test("rejects duplicate or unknown audit IDs and never promotes signals to verified claims", () => {
  assert.throws(()=>buildPricingReviewPackets({catalog:[{id:1},{id:1}],audit:{items:[]}}),/duplicate catalog ID/);
  assert.throws(()=>buildPricingReviewPackets({catalog:[{id:1}],audit:{items:[{catalogId:2,pages:[]}]}}),/outside catalog/);
  assert.throws(()=>buildPricingReviewPackets({catalog:[{id:1}],audit:{items:[{catalogId:1,pages:[{kind:"pricing",status:"http_ok_html",url:"https://a.example/p",pricingSignals:[{type:"price",match:"$10",verified:true}]}]}]}}),/must remain unverified/);
});
