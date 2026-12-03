(function(root){"use strict";
const SOURCE_TYPES=["official","independent","research","news","user-generated","other"];
const RELATIONS=["supports","contradicts","context"];
const CLAIM_STATUSES=["not-reviewed","manually-supported","manually-contradicted","insufficient-evidence","opinion"];
function date(value,label){const s=String(value||"").trim();if(!s)return"";if(!/^\d{4}-\d{2}-\d{2}$/.test(s))throw new Error(label+" must use YYYY-MM-DD.");const d=new Date(s+"T00:00:00Z");if(Number.isNaN(d.getTime())||d.toISOString().slice(0,10)!==s)throw new Error(label+" must be a valid date.");return s;}
function https(value,label){let u;try{u=new URL(String(value||""));}catch(_){throw new Error(label+" must be a valid HTTPS URL.");}if(u.protocol!=="https:"||!u.hostname)throw new Error(label+" must use HTTPS.");return u.href;}
function buildEvidenceGraph(input,options){
 const x=input||{},o=options||{},claimsIn=x.claims||[],sourcesIn=x.sources||[],linksIn=x.links||[];
 if(!Array.isArray(claimsIn)||claimsIn.length>100)throw new Error("Add up to 100 claims.");
 if(!Array.isArray(sourcesIn)||sourcesIn.length>200)throw new Error("Add up to 200 sources.");
 if(!Array.isArray(linksIn)||linksIn.length>500)throw new Error("Add up to 500 evidence links.");
 const today=date(o.today||new Date().toISOString().slice(0,10),"Today");
 const staleAfterDays=Number(o.staleAfterDays??180);if(!Number.isInteger(staleAfterDays)||staleAfterDays<1||staleAfterDays>3650)throw new Error("Stale-source window must be 1–3,650 days.");
 const ids=new Set();
 const claims=claimsIn.map(c=>{const id=String(c&&c.id||"").trim(),text=String(c&&c.text||"").trim(),status=String(c&&c.status||"not-reviewed");if(!id)throw new Error("Every claim needs a claim ID.");if(ids.has(id))throw new Error("Node IDs must be unique.");ids.add(id);if(!text||text.length>2000)throw new Error("Claim text is required and must be 2,000 characters or fewer.");if(!CLAIM_STATUSES.includes(status))throw new Error("Choose a valid manual claim review status.");return{id,text,subject:String(c.subject||"").trim().slice(0,160),status,verified:false,truthScore:null};});
 const claimIds=new Set(claims.map(c=>c.id));
 const sources=sourcesIn.map(s=>{const id=String(s&&s.id||"").trim(),title=String(s&&s.title||"").trim(),type=String(s&&s.type||"other");if(!id)throw new Error("Every source needs a source ID.");if(ids.has(id))throw new Error("Node IDs must be unique.");ids.add(id);if(!title||title.length>200)throw new Error("Source title is required and must be 200 characters or fewer.");if(!SOURCE_TYPES.includes(type))throw new Error("Choose a valid source type.");return{id,title,url:https(s.url,"Source URL"),type,publishedAt:date(s.publishedAt,"Publication date"),checkedAt:date(s.checkedAt,"Checked date")};});
 const sourceIds=new Set(sources.map(s=>s.id)),edges=[],edgeKeys=new Set();
 linksIn.forEach(l=>{const claimId=String(l&&l.claimId||""),sourceId=String(l&&l.sourceId||""),relation=String(l&&l.relation||"");if(!claimIds.has(claimId))throw new Error("Linked claim does not exist.");if(!sourceIds.has(sourceId))throw new Error("Linked source does not exist.");if(!RELATIONS.includes(relation))throw new Error("Choose a valid evidence relation.");const key=claimId+"|"+sourceId+"|"+relation;if(edgeKeys.has(key))throw new Error("Duplicate evidence links are not allowed.");edgeKeys.add(key);edges.push({claimId,sourceId,relation,note:String(l.note||"").trim().slice(0,1000)});});
 const sourceById=new Map(sources.map(s=>[s.id,s])),claimById=new Map(claims.map(c=>[c.id,c]));
 const evidenceByClaim=new Map(claims.map(c=>[c.id,[]])),linkedSources=new Set();
 edges.forEach(e=>{evidenceByClaim.get(e.claimId).push({...sourceById.get(e.sourceId),relation:e.relation,note:e.note});linkedSources.add(e.sourceId);});
 const enrichedClaims=claims.map(c=>({...c,evidence:evidenceByClaim.get(c.id)}));
 const todayMs=Date.parse(today+"T00:00:00Z"),staleSources=sources.filter(s=>{if(!s.checkedAt)return true;return (todayMs-Date.parse(s.checkedAt+"T00:00:00Z"))/86400000>staleAfterDays;});
 const staleIds=new Set(staleSources.map(s=>s.id));
 const conflictClaims=enrichedClaims.filter(c=>c.evidence.some(e=>e.relation==="supports")&&c.evidence.some(e=>e.relation==="contradicts"));
 const orphanClaims=enrichedClaims.filter(c=>c.evidence.length===0);
 const alerts=[];
 orphanClaims.forEach(c=>alerts.push({code:"orphan-claim",severity:"high",nodeId:c.id,title:"Claim has no linked source",detail:"Attach one or more sources and state whether each supports, contradicts, or contextualizes the claim."}));
 conflictClaims.forEach(c=>alerts.push({code:"conflicting-evidence",severity:"high",nodeId:c.id,title:"Conflicting evidence is linked",detail:"Review the competing passages, dates, plan scope, region, and definitions before reaching an editorial conclusion."}));
 staleSources.forEach(s=>alerts.push({code:"stale-source",severity:"medium",nodeId:s.id,title:"Source check is missing or stale",detail:"Reopen the source and record a current review date. A publication date is not a substitute for a checked date."}));
 sources.filter(s=>!linkedSources.has(s.id)).forEach(s=>alerts.push({code:"unused-source",severity:"low",nodeId:s.id,title:"Source is not linked to a claim",detail:"Connect this source to a relevant claim or remove it from the graph."}));
 enrichedClaims.filter(c=>c.status==="not-reviewed"&&c.evidence.length>0).forEach(c=>alerts.push({code:"manual-review-needed",severity:"medium",nodeId:c.id,title:"Claim has sources but no manual review",detail:"Read the cited passages and record a manual review decision; source presence alone does not support a claim."}));
 return {claims:enrichedClaims,sources,links:edges,alerts,metrics:{claims:claims.length,sources:sources.length,links:edges.length,linkedClaims:claims.length-orphanClaims.length,orphanClaims:orphanClaims.length,unusedSources:sources.length-linkedSources.size,conflicts:conflictClaims.length,staleSources:staleSources.length,claimsNeedingReview:enrichedClaims.filter(c=>c.status==="not-reviewed").length},methodology:"This graph organizes user-entered claims, source links, and manual relationships. It does not fetch pages or authenticate sources, and it does not determine whether a claim is true or calculate a truth/confidence score. 'Supports' and 'contradicts' are editorial annotations that require human review. Recheck time-sensitive claims against current, directly relevant sources."};
}

const ENTITY_TYPES=["vendor","product","category","integration"];
const ENTITY_RELATIONS=["offers","belongs-to","integrates-with","depends-on","competes-with","replaces","part-of"];
function buildEntityNetwork(input){
 const x=input||{},entitiesIn=x.entities||[],relationsIn=x.relations||[],claimsIn=x.claims||[],claimLinksIn=x.claimLinks||[];
 if(!Array.isArray(entitiesIn)||entitiesIn.length>2000)throw new Error("Network capacity is up to 2,000 entities.");
 if(!Array.isArray(relationsIn)||relationsIn.length>4000)throw new Error("Network capacity is up to 4,000 relationships.");
 if(!Array.isArray(claimsIn)||!Array.isArray(claimLinksIn)||claimLinksIn.length>500)throw new Error("Claim links need valid claim and link lists (up to 500 links).");
 const ids=new Set();
 const entities=entitiesIn.map(e=>{
  const id=String(e&&e.id||"").trim(),name=String(e&&e.name||"").trim(),type=String(e&&e.type||"");
  if(!id)throw new Error("Every entity needs an entity ID.");
  if(ids.has(id))throw new Error("Entity IDs must be unique.");
  ids.add(id);
  if(!ENTITY_TYPES.includes(type))throw new Error("Choose a valid entity type.");
  if(!name||name.length>160)throw new Error("Entity name is required and must be 160 characters or fewer.");
  const url=String(e.url||"").trim();
  const provenance=String(e.provenance||"user-entered");if(!["user-entered","catalog-import"].includes(provenance))throw new Error("Choose a valid entity provenance status.");
  return{id,type,name,url:url?https(url,"Entity URL"):"",description:String(e.description||"").trim().slice(0,500),verified:false,provenance};
 });
 const byId=new Map(entities.map(e=>[e.id,e])),edgeIds=new Set(),edgeKeys=new Set();
 const relations=relationsIn.map(r=>{
  const id=String(r&&r.id||"").trim(),from=String(r&&r.from||""),to=String(r&&r.to||""),type=String(r&&r.type||"");
  if(!id)throw new Error("Every network relationship needs an ID.");
  if(edgeIds.has(id))throw new Error("Relationship IDs must be unique.");
  edgeIds.add(id);
  if(!byId.has(from)||!byId.has(to))throw new Error("Relationship endpoint does not exist.");
  if(from===to)throw new Error("An entity cannot be related to itself.");
  if(!ENTITY_RELATIONS.includes(type))throw new Error("Choose a valid relation type.");
  const key=[from,to,type].join("|");
  if(edgeKeys.has(key))throw new Error("Duplicate network relationships are not allowed.");
  edgeKeys.add(key);
  const status=String(r.status||"user-entered");
  if(!["user-entered","user-reported","source-linked","review-needed","catalog-recorded"].includes(status))throw new Error("Choose a valid relationship provenance status.");
  return{id,from,to,type,status,note:String(r.note||"").trim().slice(0,500),verified:false};
 });
 const claimIds=new Set(claimsIn.map(c=>String(c&&c.id||"")));
 const claimLinkIds=new Set(),claimLinks=claimLinksIn.map(link=>{
  const id=String(link&&link.id||"").trim(),entityId=String(link&&link.entityId||""),claimId=String(link&&link.claimId||""),relation=String(link&&link.relation||"");
  if(!id||claimLinkIds.has(id))throw new Error("Claim link IDs must be present and unique.");
  claimLinkIds.add(id);
  if(!byId.has(entityId))throw new Error("Linked entity does not exist.");
  if(!claimIds.has(claimId))throw new Error("Linked claim does not exist.");
  if(!["about","documents","affects"].includes(relation))throw new Error("Choose a valid entity-to-claim relation.");
  return{id,entityId,claimId,relation,note:String(link.note||"").trim().slice(0,500)};
 });
 const byType=Object.fromEntries(ENTITY_TYPES.map(type=>[type,entities.filter(e=>e.type===type).length]));
 const connected=new Set();relations.forEach(r=>{connected.add(r.from);connected.add(r.to);});claimLinks.forEach(link=>connected.add(link.entityId));
 return{entities,relations,claimLinks,metrics:{entities:entities.length,relations:relations.length,claimLinks:claimLinks.length,connectedEntities:connected.size,isolatedEntities:entities.length-connected.size,byType},methodology:"This network organizes user-entered entities and relationships. Records are not independently verified and are not live vendor intelligence. Claim links connect entities to the existing claim-and-source evidence trail; they do not authenticate sources or prove relationships. Verify important integrations, ownership, dependencies, and product availability directly with the vendors."};
}

function queryEntityNetwork(network,options){
 const graph=network||{},o=options||{},entities=Array.isArray(graph.entities)?graph.entities:[],relations=Array.isArray(graph.relations)?graph.relations:[],claimLinks=Array.isArray(graph.claimLinks)?graph.claimLinks:[];
 const query=String(o.query||"").trim().toLocaleLowerCase();
 const type=String(o.type||"all"),sort=String(o.sort||"name-asc");
 if(type!=="all"&&!ENTITY_TYPES.includes(type))throw new Error("Choose a valid entity type filter.");
 if(!["name-asc","name-desc","type","connections-desc"].includes(sort))throw new Error("Choose a valid network sort order.");
 const matching=entities.filter(entity=>{
  if(type!=="all"&&entity.type!==type)return false;
  if(!query)return true;
  return [entity.name,entity.description,entity.url,entity.type].some(value=>String(value||"").toLocaleLowerCase().includes(query));
 });
 const degree=new Map(matching.map(entity=>[entity.id,0]));
 relations.forEach(relation=>{if(degree.has(relation.from)&&degree.has(relation.to)){degree.set(relation.from,degree.get(relation.from)+1);degree.set(relation.to,degree.get(relation.to)+1);}});
 const sorted=matching.slice().sort((a,b)=>{
  if(sort==="name-desc")return b.name.localeCompare(a.name);
  if(sort==="type")return a.type.localeCompare(b.type)||a.name.localeCompare(b.name);
  if(sort==="connections-desc")return degree.get(b.id)-degree.get(a.id)||a.name.localeCompare(b.name);
  return a.name.localeCompare(b.name);
 });
 const ids=new Set(sorted.map(entity=>entity.id));
 const filteredRelations=relations.filter(relation=>ids.has(relation.from)&&ids.has(relation.to));
 const filteredClaimLinks=claimLinks.filter(link=>ids.has(link.entityId));
 return{entities:sorted,relations:filteredRelations,claimLinks:filteredClaimLinks,metrics:{entities:sorted.length,relations:filteredRelations.length,claimLinks:filteredClaimLinks.length,byType:Object.fromEntries(ENTITY_TYPES.map(t=>[t,sorted.filter(e=>e.type===t).length]))}};
}

function queryEntityNeighborhood(network,options){
 const graph=network||{},o=options||{},entities=Array.isArray(graph.entities)?graph.entities:[],relations=Array.isArray(graph.relations)?graph.relations:[],claimLinks=Array.isArray(graph.claimLinks)?graph.claimLinks:[];
 const entityId=String(o.entityId||""),depth=Number(o.depth==null?1:o.depth);
 if(!entityId)throw new Error("Choose a center entity for neighborhood exploration.");
 if(!Number.isInteger(depth)||depth<1||depth>2)throw new Error("Neighborhood depth must be 1 or 2.");
 const byId=new Map(entities.map(entity=>[entity.id,entity])),center=byId.get(entityId);
 if(!center)throw new Error("The selected center entity does not exist in this network.");
 const distances=new Map([[entityId,0]]),queue=[entityId];
 while(queue.length){
  const current=queue.shift(),distance=distances.get(current);
  if(distance>=depth)continue;
  relations.forEach(relation=>{
   let next=null;
   if(relation.from===current)next=relation.to;
   else if(relation.to===current)next=relation.from;
   if(next&&byId.has(next)&&!distances.has(next)){distances.set(next,distance+1);queue.push(next);}
  });
 }
 const ids=new Set(distances.keys()),resultEntities=entities.filter(entity=>ids.has(entity.id));
 const resultRelations=relations.filter(relation=>ids.has(relation.from)&&ids.has(relation.to));
 const resultClaimLinks=claimLinks.filter(link=>ids.has(link.entityId));
 return{center,depth,entities:resultEntities,relations:resultRelations,claimLinks:resultClaimLinks,distances:Object.fromEntries(distances),metrics:{entities:resultEntities.length,relations:resultRelations.length,claimLinks:resultClaimLinks.length}};
}

function queryEntityImpact(network,options){
 const graph=network||{},o=options||{},entities=Array.isArray(graph.entities)?graph.entities:[],relations=Array.isArray(graph.relations)?graph.relations:[],entityId=String(o.entityId||""),depth=Number(o.depth==null?2:o.depth);
 if(!entityId)throw new Error("Choose an origin entity for impact analysis.");
 if(!Number.isInteger(depth)||depth<1||depth>3)throw new Error("Impact depth must be between 1 and 3.");
 const byId=new Map(entities.map(entity=>[entity.id,entity])),origin=byId.get(entityId);
 if(!origin)throw new Error("The selected origin entity does not exist in this network.");
 const distances=new Map([[entityId,0]]),parents=new Map(),queue=[entityId];
 while(queue.length){
  const current=queue.shift(),distance=distances.get(current);
  if(distance>=depth)continue;
  relations.forEach(relation=>{
   if(relation.from!==current||!byId.has(relation.to)||distances.has(relation.to))return;
   distances.set(relation.to,distance+1);parents.set(relation.to,{from:current,relationId:relation.id});queue.push(relation.to);
  });
 }
 const ids=new Set(distances.keys()),resultEntities=entities.filter(entity=>ids.has(entity.id)),resultRelations=relations.filter(relation=>ids.has(relation.from)&&ids.has(relation.to));
 const impactedEntities=resultEntities.filter(entity=>entity.id!==entityId),impactedByType=Object.fromEntries(ENTITY_TYPES.map(type=>[type,impactedEntities.filter(entity=>entity.type===type).length]));
 const paths=impactedEntities.map(entity=>{
  const chain=[entity.id];let current=entity.id;
  while(parents.has(current)){current=parents.get(current).from;chain.unshift(current);}
  return{entityId:entity.id,distance:distances.get(entity.id),entityPath:chain,relationshipPath:chain.slice(1).map(id=>parents.get(id).relationId)};
 });
 return{origin,depth,entities:resultEntities,impactedEntities,relations:resultRelations,distances:Object.fromEntries(distances),paths,impactedByType,metrics:{impactedEntities:impactedEntities.length,relationships:resultRelations.length,maxDepth:Math.max(0,...Array.from(distances.values())),byType:impactedByType}};
}

function importCatalogEntities(catalog,input){
 if(!Array.isArray(catalog))throw new Error("Catalog import expects an array.");
 if(catalog.length>2000)throw new Error("Catalog import exceeds the network capacity of 2,000 records.");
 const current=input||{},entities=Array.isArray(current.entities)?current.entities.slice():[],relations=Array.isArray(current.relations)?current.relations.slice():[],claimLinks=Array.isArray(current.claimLinks)?current.claimLinks.slice():[];
 if(entities.length>2000||relations.length>4000)throw new Error("Existing network is already at capacity.");
 const entityIds=new Set(entities.map(e=>String(e.id))),relationKeys=new Set(relations.map(r=>[r.from,r.to,r.type].join("|")));
 const categoryIds=new Map(),productsSeen=new Set();let addedProducts=0,addedCategories=0,addedRelations=0;
 const slugify=value=>String(value||"").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,100);
 for(const row of catalog){
  if(!row||typeof row!=="object")continue;
  const name=String(row.name||"").trim(),slug=slugify(row.slug||name);
  if(!name||!slug)continue;
  const productId="catalog-product-"+slug;
  if(productsSeen.has(productId))continue;
  productsSeen.add(productId);
  let url="";
  const candidate=String(row.officialWebsiteUrl||row.website||"").trim();
  if(candidate){try{url=https(candidate,"Catalog official website");}catch(_){url="";}}
  if(!entityIds.has(productId)){
   if(entities.length>=2000)throw new Error("Catalog import exceeds the network capacity of 2,000 entities.");
   entities.push({id:productId,type:"product",name,url,description:String(row.bestFor||row.desc||"").trim().slice(0,500),verified:false,provenance:"catalog-import",catalogId:row.id??null,catalogSlug:slug,catalogVerificationStatus:String(row.verificationStatus||"not-recorded"),catalogCategory:String(row.category||row.cat||"").trim()});
   entityIds.add(productId);addedProducts++;
  }
  const category=String(row.category||row.cat||"").trim();
  if(!category)continue;
  const categorySlug=slugify(category);
  if(!categorySlug)continue;
  const categoryId="catalog-category-"+categorySlug;
  if(!categoryIds.has(categoryId)&&!entityIds.has(categoryId)){
   if(entities.length>=2000)throw new Error("Catalog import exceeds the network capacity of 2,000 entities.");
   entities.push({id:categoryId,type:"category",name:category,url:"",description:"Imported from the BENITEZH software catalog.",verified:false,provenance:"catalog-import"});
   entityIds.add(categoryId);categoryIds.set(categoryId,category);addedCategories++;
  }else if(entityIds.has(categoryId))categoryIds.set(categoryId,category);
  const key=[productId,categoryId,"belongs-to"].join("|");
  if(!relationKeys.has(key)){
   if(relations.length>=4000)throw new Error("Catalog import exceeds the network capacity of 4,000 relationships.");
   relations.push({id:"catalog-category-link-"+slug+"-"+categorySlug,from:productId,to:categoryId,type:"belongs-to",status:"catalog-recorded",note:"Category label copied from the BENITEZH catalog; not independently verified.",verified:false});
   relationKeys.add(key);addedRelations++;
  }
 }
 return{entities,relations,claimLinks,addedProducts,addedCategories,addedRelations,methodology:"Catalog records are imported as product entries and category labels exactly as recorded in the BENITEZH catalog. They are not separately verified vendor profiles. Official website URLs are retained only when they are valid HTTPS URLs. No integrations, ownership, compatibility, or vendor relationships are inferred."};
}
const api={SOURCE_TYPES,RELATIONS,CLAIM_STATUSES,ENTITY_TYPES,ENTITY_RELATIONS,buildEvidenceGraph,buildEntityNetwork,queryEntityNetwork,queryEntityNeighborhood,queryEntityImpact,importCatalogEntities};if(typeof module!=="undefined"&&module.exports)module.exports=api;root.BENITEZHEvidenceGraph=api;
})(typeof globalThis!=="undefined"?globalThis:this);
