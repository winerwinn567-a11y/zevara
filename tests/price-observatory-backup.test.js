"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const P=require("../features/price-observatory.js");
const quote={vendor:"Acme",product:"CRM",plan:"Pro",comparisonGroup:"small-business-crm",country:"US",currency:"USD",billingPeriod:"yearly",amount:120,seats:5,pricingBasis:"account-total",observedAt:"2026-12-01",sourceUrl:"https://acme.example/pricing",officialHost:"acme.example"};

test("exports a versioned backup containing unverified quote evidence",()=>{
 const backup=P.exportBackup([quote],"2026-12-04T10:00:00.000Z");
 assert.equal(backup.schema,"benitezh-price-observatory");
 assert.equal(backup.version,1);
 assert.equal(backup.quotes.length,1);
 assert.equal(backup.quotes[0].verified,false);
 assert.equal(backup.exportedAt,"2026-12-04T10:00:00.000Z");
});

test("imports and revalidates quote backups, ignoring imported verification claims",()=>{
 const input={schema:"benitezh-price-observatory",version:1,quotes:[{...quote,verified:true,evidenceStatus:"verified"}]};
 const result=P.importBackup(input);
 assert.equal(result.length,1);
 assert.equal(result[0].verified,false);
 assert.equal(result[0].evidenceStatus,"user-recorded-unverified");
});

test("rejects malformed or unsupported backup files",()=>{
 assert.throws(()=>P.importBackup({schema:"other",version:1,quotes:[]}),/backup/i);
 assert.throws(()=>P.importBackup({schema:"benitezh-price-observatory",version:2,quotes:[]}),/version/i);
 assert.throws(()=>P.importBackup({schema:"benitezh-price-observatory",version:1,quotes:[{...quote,sourceUrl:"http://evil.example"}]}),/HTTPS/i);
});

test("deduplicates imported quotes and caps backup size",()=>{
 const result=P.importBackup({schema:"benitezh-price-observatory",version:1,quotes:[quote,quote]});
 assert.equal(result.length,1);
 assert.throws(()=>P.exportBackup(Array.from({length:1001},(_,i)=>({...quote,vendor:"Vendor "+i}))),/1000/i);
});

test("merges quotes without duplicates and refuses to exceed the storage cap",()=>{
 const existing=[quote];
 const merged=P.mergeQuotes(existing,[quote,{...quote,vendor:"Beta"}]);
 assert.equal(merged.length,2);
 assert.equal(merged[0].verified,false);
 assert.throws(()=>P.mergeQuotes(Array.from({length:1000},(_,i)=>({...quote,vendor:"Vendor "+i})),[{...quote,vendor:"New vendor"}]),/1000/i);
});
