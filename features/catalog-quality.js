"use strict";

const VERIFICATION_STATUSES = new Set(["verified","needs_review","outdated","discontinued","unconfirmed"]);
function isHttpsUrl(value) {
  if (typeof value !== "string" || !value.trim()) return false;
  try { const url = new URL(value); return url.protocol === "https:" && Boolean(url.hostname); }
  catch (_) { return false; }
}
function sameHttpsUrl(left,right) {
  if (!isHttpsUrl(left) || !isHttpsUrl(right)) return false;
  try { return new URL(left).href === new URL(right).href; } catch (_) { return false; }
}
function isPricingPath(value) {
  if (!isHttpsUrl(value)) return false;
  try { return /(?:^|\/)(?:pricing|plans?)(?:\/|$)/i.test(new URL(value).pathname); } catch (_) { return false; }
}
function isDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year,month,day] = value.split("-").map(Number);
  const parsed = new Date(Date.UTC(year,month-1,day));
  return parsed.getUTCFullYear()===year&&parsed.getUTCMonth()===month-1&&parsed.getUTCDate()===day;
}
function auditCatalogQuality(catalog) {
  if (!Array.isArray(catalog)) throw new Error("Catalog quality audit expects an array.");
  if (catalog.length > 5000) throw new Error("Catalog quality audit supports up to 5,000 records.");
  const issues=[],ids=new Map(),slugs=new Map(),categoryCounts=new Map();
  const metrics={total:catalog.length,officialUrlValid:0,missingOfficialUrl:0,invalidOfficialUrl:0,missingDescription:0,missingCategory:0,missingBestFor:0,missingPros:0,missingCons:0,missingAlternatives:0,pricingUrlPresent:0,missingPricingUrl:0,invalidPricingUrl:0,recordsWithoutSources:0,pricesPresent:0,pricesVerified:0,pricesUnverified:0,verifiedPriceWithoutEvidence:0,duplicateIds:0,duplicateSlugs:0,invalidAffiliateUrl:0,affiliateLinkMissing:0,verifiedWithoutEvidence:0,invalidSources:0,needsReview:0};
  const add=(record,index,code,severity,detail,recommendedAction)=>{
    issues.push({recordIndex:index+1,recordId:record&&record.id!=null?String(record.id):"",recordName:String(record&&record.name||"Unnamed record"),slug:String(record&&record.slug||""),code,severity,detail,recommendedAction});
  };
  catalog.forEach((record,index)=>{
    if(!record||typeof record!=="object"||Array.isArray(record)){
      add(null,index,"invalid-record","high","Catalog entry is not an object.","Replace the entry with a structured software record.");return;
    }
    const name=String(record.name||"").trim(),slug=String(record.slug||"").trim(),category=String(record.category||record.cat||"").trim();
    if(!name)add(record,index,"missing-name","high","Software name is missing.","Add the product's correct public name.");
    if(!slug)add(record,index,"missing-slug","high","Stable catalog slug is missing.","Add a unique, URL-safe slug.");
    if(record.id!=null&&record.id!==""){
      const key=String(record.id);
      if(ids.has(key)){metrics.duplicateIds++;add(record,index,"duplicate-id","high","Catalog ID is repeated (first seen at record "+(ids.get(key)+1)+").","Assign a unique stable ID without changing the product identity.");}
      else ids.set(key,index);
    }
    if(slug){
      const key=slug.toLowerCase();
      if(slugs.has(key)){metrics.duplicateSlugs++;add(record,index,"duplicate-slug","medium","Catalog slug is duplicated (first seen at record "+(slugs.get(key)+1)+").","Review whether these are duplicate products; if distinct, assign a unique slug.");}
      else slugs.set(key,index);
    }
    if(category)categoryCounts.set(category,(categoryCounts.get(category)||0)+1);
    else{metrics.missingCategory++;add(record,index,"missing-category","medium","Product category is missing.","Assign the most accurate existing catalog category.");}
    const description=String(record.desc||record.description||"").trim();
    if(!description){metrics.missingDescription++;add(record,index,"missing-description","medium","Product description is missing.","Add a concise factual description based on reliable sources.");}
    if(!String(record.bestFor||"").trim()){metrics.missingBestFor++;add(record,index,"missing-best-for","low","The primary use case is not documented.","Add a specific use case supported by the vendor product scope or reliable independent evidence.");}
    if(!Array.isArray(record.pros)||record.pros.length===0){metrics.missingPros++;add(record,index,"missing-pros","low","No product advantages are recorded.","Add evidence-backed strengths, or leave this field explicitly unavailable until reviewed.");}
    if(!Array.isArray(record.cons)||record.cons.length===0){metrics.missingCons++;add(record,index,"missing-cons","low","No product limitations are recorded.","Add evidence-backed limitations, or leave this field explicitly unavailable until reviewed.");}
    if(!Array.isArray(record.alternatives)||record.alternatives.length===0){metrics.missingAlternatives++;add(record,index,"missing-alternatives","low","No alternative products are recorded.","Add relevant alternatives only after confirming product overlap and documenting supporting sources.");}
    const official=String(record.officialWebsiteUrl||"").trim();
    if(!official){metrics.missingOfficialUrl++;add(record,index,"missing-official-url","high","Official website URL is missing.","Find and verify the vendor's own official website; never substitute an affiliate URL.");}
    else if(!isHttpsUrl(official)){metrics.invalidOfficialUrl++;add(record,index,"invalid-official-url","high","Official website field is not a valid absolute HTTPS URL.","Replace it only with a confirmed official HTTPS destination.");}
    else metrics.officialUrlValid++;
    const pricingUrl=String(record.pricingUrl||record.pricingLink||"").trim();
    if(!pricingUrl){metrics.missingPricingUrl++;add(record,index,"missing-pricing-url","low","No pricing-page URL is recorded.","Locate the vendor's official pricing or plans page; leave unavailable if the vendor does not publish one.");}
    else if(!isHttpsUrl(pricingUrl)){metrics.invalidPricingUrl++;add(record,index,"invalid-pricing-url","medium","Pricing-page URL is not a valid absolute HTTPS URL.","Replace it only with a confirmed official HTTPS pricing or plans destination.");}
    else metrics.pricingUrlPresent++;
    const affiliate=String(record.affiliateUrl||"").trim();
    if(affiliate&&!isHttpsUrl(affiliate)){metrics.invalidAffiliateUrl++;add(record,index,"invalid-affiliate-url","high","Affiliate URL is not a valid absolute HTTPS URL.","Confirm the approved affiliate destination or remove the invalid link.");}
    if(record.affiliate===true&&!affiliate){metrics.affiliateLinkMissing++;add(record,index,"affiliate-link-missing","medium","Affiliate is marked active but no affiliate URL is recorded.","Confirm program status and add the approved tracking URL, or change the affiliate flag.");}
    const status=String(record.verificationStatus||"needs_review");
    if(!VERIFICATION_STATUSES.has(status)){add(record,index,"invalid-verification-status","medium","Verification status is missing or unsupported.","Set a supported status; use needs_review when evidence is insufficient.");metrics.needsReview++;}
    else if(status!=="verified")metrics.needsReview++;
    const sources=Array.isArray(record.sources)?record.sources:[];
    if(sources.length===0){metrics.recordsWithoutSources++;add(record,index,"missing-sources","medium","No dated source evidence is recorded.","Add directly relevant official or independent HTTPS sources with the actual review date.");}
    const validSources=sources.filter(source=>source&&isHttpsUrl(source.url)&&isDate(source.checkedAt));
    if(sources.some(source=>!source||!isHttpsUrl(source.url)||!isDate(source.checkedAt))){
      metrics.invalidSources++;add(record,index,"invalid-source-record","medium","At least one source is missing a valid HTTPS URL or checked date.","Repair the source record and record the date it was actually reviewed.");
    }
    const hasPrice=record.price!==null&&record.price!==undefined&&record.price!=="";
    if(hasPrice)metrics.pricesPresent++;
    const priceStatus=String(record.priceVerificationStatus||"unverified");
    const pricingReference=String(record.pricingUrl||record.pricingLink||"").trim();
    const hasDatedOfficialPricingEvidence=isHttpsUrl(pricingReference)&&validSources.some(source=>{
      const kind=String(source.kind||"").toLowerCase();
      return kind.startsWith("official_")&&(/(pricing|plans?)/.test(kind)||isPricingPath(source.url))&&sameHttpsUrl(source.url,pricingReference);
    });
    if(priceStatus==="verified"){
      if(hasPrice&&hasDatedOfficialPricingEvidence)metrics.pricesVerified++;
      else{
        metrics.pricesUnverified++;metrics.verifiedPriceWithoutEvidence++;
        add(record,index,"verified-price-without-evidence","high","Price is marked verified but lacks a populated price, a matching official pricing URL, or a dated official pricing source.","Keep the price unverified until the current amount, plan, billing period, currency, region, and matching official pricing evidence have been checked.");
      }
    }else if(hasPrice){
      metrics.pricesUnverified++;
      add(record,index,"unverified-price","medium","A price value is present but is not supported by a verified pricing status and matching dated official pricing evidence.","Confirm the current plan, billing period, currency, region, and source before displaying this value as current pricing.");
    }
    if(status==="verified"&&(!isDate(record.verifiedAt)||validSources.length===0)){
      metrics.verifiedWithoutEvidence++;add(record,index,"verified-without-evidence","high","Record is marked verified but lacks a valid verification date or dated source evidence.","Downgrade to needs_review until a reviewer records valid, directly relevant evidence.");
    }
  });
  const severityOrder={high:0,medium:1,low:2};
  issues.sort((a,b)=>severityOrder[a.severity]-severityOrder[b.severity]||a.recordIndex-b.recordIndex||a.code.localeCompare(b.code));
  const percent=value=>metrics.total?Math.round(value/metrics.total*100):0;
  return{
    metrics:{
      ...metrics,uniqueCategories:categoryCounts.size,issueCount:issues.length,highIssues:issues.filter(x=>x.severity==="high").length,
      mediumIssues:issues.filter(x=>x.severity==="medium").length,officialUrlCoverage:percent(metrics.officialUrlValid),
      descriptionCoverage:percent(metrics.total-metrics.missingDescription),categoryCoverage:percent(metrics.total-metrics.missingCategory),pricingUrlCoverage:percent(metrics.pricingUrlPresent),alternativesCoverage:percent(metrics.total-metrics.missingAlternatives)
    },
    categories:Array.from(categoryCounts,([name,count])=>({name,count})).sort((a,b)=>b.count-a.count||a.name.localeCompare(b.name)),
    issues,
    methodology:"This is a structural catalog-quality audit. It checks required fields, URL format, duplicate IDs/slugs, category and description completeness, and whether verified product and price labels have dated, directly relevant evidence. A verified price additionally requires a populated price, a valid official pricing URL, and a matching dated official pricing/plans source. It does not visit URLs, test whether websites are reachable, confirm vendor ownership, validate current prices, or independently prove product claims. A syntactically valid HTTPS URL is not proof that it is the correct official destination."
  };
}
function serializeFindingsCsv(findings) {
  const columns = ["record_index","record_id","record_name","slug","code","severity","detail","recommended_action"];
  const rows = [columns, ...(Array.isArray(findings) ? findings : []).map(item => [
    item.recordIndex,item.recordId,item.recordName,item.slug,item.code,item.severity,item.detail,item.recommendedAction
  ])];
  const cell = value => {
    let text = String(value ?? "");
    // Neutralize formula starters even when preceded by spaces or control characters.
    if (/^[\u0000-\u0020]*[=+\-@]/.test(text)) text = "'" + text;
    return '"' + text.replace(/"/g, '""') + '"';
  };
  return rows.map(row => row.map(cell).join(",")).join("\r\n");
}
const api = {auditCatalogQuality,isHttpsUrl,isDate,isPricingPath,serializeFindingsCsv};
if (typeof module !== "undefined" && module.exports) module.exports = api;
if (typeof globalThis !== "undefined") globalThis.BENITEZHCatalogQuality = api;
