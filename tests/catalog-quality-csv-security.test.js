const test=require("node:test");
const assert=require("node:assert/strict");
const {serializeFindingsCsv}=require("../features/catalog-quality.js");

test("CSV export neutralizes spreadsheet formulas including whitespace-prefixed payloads",()=>{
 const csv=serializeFindingsCsv([{recordIndex:1,recordId:"=1+1",recordName:"  @SUM(A1:A2)",slug:"-2+3",code:"+cmd",severity:"high",detail:"\t=HYPERLINK(\"https://evil.example\")",recommendedAction:"\r+1"}]);
 assert.match(csv,/"'=1\+1"/);
 assert.match(csv,/"'  @SUM\(A1:A2\)"/);
 assert.match(csv,/"'-2\+3"/);
 assert.match(csv,/"'\+cmd"/);
 assert.match(csv,/"'\t=HYPERLINK/);
 assert.match(csv,/"'\r\+1"/);
});

test("CSV export quotes embedded commas, quotes and line breaks",()=>{
 const csv=serializeFindingsCsv([{recordIndex:2,recordId:"id",recordName:'Acme, "Mail"',slug:"acme",code:"missing",severity:"medium",detail:"line one\nline two",recommendedAction:"Review, then verify"}]);
 assert.ok(csv.includes('"Acme, ""Mail"""'));
 assert.ok(csv.includes('"line one\nline two"'));
 assert.ok(csv.includes('"Review, then verify"'));
});
