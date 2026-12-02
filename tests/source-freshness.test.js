const test=require('node:test'),assert=require('node:assert/strict'),V=require('../features/source-verification.js');
test('classifies source review freshness from the checked date without claiming source authentication',()=>{
 const now=new Date('2026-12-03T12:00:00Z');
 assert.equal(V.classifyFreshness('2026-12-03',now).state,'current');
 assert.equal(V.classifyFreshness('2026-09-04',now).state,'stale');
 assert.equal(V.classifyFreshness('',now).state,'undated');
 assert.equal(V.classifyFreshness('2026-12-04',now).state,'future-date');
});
test('supports a configurable review window and rejects invalid window sizes',()=>{
 const now=new Date('2026-12-03T12:00:00Z');
 assert.equal(V.classifyFreshness('2026-11-03',now,30).state,'current');
 assert.equal(V.classifyFreshness('2026-11-02',now,30).state,'stale');
 assert.throws(()=>V.classifyFreshness('2026-12-01',now,-1),/window/i);
});
