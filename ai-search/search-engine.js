'use strict';

const INTENTS = [
  { category: 'AI Assistants', terms: ['ai assistant','general purpose assistant','writing support','research support','learning support','coding support'] },
  { category: 'AI Research & Search', terms: ['web research','source citations','cited answers','research with citations','answer engine','ai search'] },
  { category: 'AI Developer Tools', terms: ['ai coding','coding agent','code editor','software development','codebase','developer tools'] },
  { category: 'Product & Project Management', terms: ['product development','product management','project management','issue tracking','product planning','team planning'] },
  { category: 'Website Builders', terms: ['website builder','build websites','publish websites','cms website','website design'] },
  { category: 'App Development Platforms', terms: ['build apps','app development','application development','publish apps','full stack'] },
  { category: 'AI Assistants & Coding Agents', terms: ['ai work agent','coding assistant','work and code','ai agent for work'] }
];

const STOP = new Set(['a','an','and','are','as','at','be','best','for','from','i','in','is','it','me','my','of','on','or','please','the','to','tool','tools','want','with','you','your','find','need','help']);

function normalize(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9+.#\s-]/g, ' ').replace(/\s+/g, ' ').trim();
}

function tokens(value) {
  return normalize(value).split(' ').filter((word) => word.length > 1 && !STOP.has(word));
}

function interpretQuery(query) {
  const normalized = ' ' + normalize(query) + ' ';
  const discovery = typeof window !== 'undefined' && window.BenitezSoftwareUniverse\n    ? window.BenitezSoftwareUniverse.resolveDiscoveryIntent(query)\n    : null;\n  const expandedQuery = discovery ? discovery.expandedQuery : query;\n  const queryTokens = tokens(expandedQuery);
  const categories = [];
  const matchedTerms = [];
  for (const intent of INTENTS) {
    const matches = intent.terms.filter((term) => {
      const termNorm = normalize(term);
      return normalized.includes(' ' + termNorm + ' ') || (termNorm.includes(' ') && normalized.includes(termNorm));
    });
    if (matches.length) {
      categories.push(intent.category);
      matchedTerms.push(...matches);
    }
  }
  const freeRequested = /\b(free|no cost|zero cost|without paying)\b/.test(normalized);
  const budget = /\b(cheap|affordable|low cost|budget)\b/.test(normalized);
  if (discovery) {\n    for (const category of discovery.categories) {\n      if (!categories.includes(category)) categories.push(category);\n    }\n    matchedTerms.push(...discovery.topics);\n  }\n  return { primary: categories[0] || null, categories, matchedTerms, tokens: queryTokens, freeRequested, budgetRequested: budget };
}

function scoreTool(tool, intent) {
  const fields = [
    { value: tool.name, weight: 5 },
    { value: tool.cat || tool.category, weight: 3 },
    { value: tool.bestFor, weight: 3 },
    { value: tool.desc, weight: 2 },
    { value: (tool.pros || []).join(' '), weight: 1.4 },
    { value: (tool.features || []).join(' '), weight: 1.2 },
    { value: (tool.cons || []).join(' '), weight: 0.4 },
    { value: (tool.alternatives || []).join(' '), weight: 0.3 }
  ];
  let score = 0;
  const reasons = [];
  const querySet = new Set(intent.tokens);
  for (const field of fields) {
    const matched = tokens(field.value).filter((token) => querySet.has(token));
    if (matched.length) {
      score += matched.length * field.weight;
      if (reasons.length < 3) reasons.push('Matches ' + matched.slice(0, 3).join(', '));
    }
  }
  const category = tool.cat || tool.category || '';
  const categoryTokens = new Set(tokens(category));
  const intentCategoryTokens = intent.categories.flatMap((name) => tokens(name));
  const categoryOverlap = intentCategoryTokens.filter((token) => categoryTokens.has(token));
  if (intent.categories.includes(category)) {
    score += 8;
    reasons.unshift('Fits ' + category);
  } else if (categoryOverlap.length) {
    score += Math.min(5, categoryOverlap.length * 1.5);
    reasons.unshift('Related category: ' + category);
  }
  if (intent.freeRequested && tool.priceFree === true) {
    score += 3;
    reasons.unshift('Has a free plan in the catalog');
  }
  if (intent.budgetRequested && typeof tool.price === 'number' && tool.price <= 25) {
    score += 1.5;
    reasons.unshift('Catalog starting price is in a lower-cost range');
  }
  return { score, reasons: [...new Set(reasons)] };
}

function searchTools(catalog, query, options = {}) {
  const intent = interpretQuery(query);
  if (!Array.isArray(catalog) || !normalize(query)) return { results: [], interpretedIntent: intent, total: 0 };
  const results = catalog
    .filter((tool) => !options.freeOnly || tool.priceFree === true)
    .map((tool) => {
      const match = scoreTool(tool, intent);
      return { ...tool, relevanceScore: Math.round(match.score * 10) / 10, matchReasons: match.reasons };
    })
    .filter((tool) => tool.relevanceScore > 0)
    .sort((a, b) => b.relevanceScore - a.relevanceScore || a.name.localeCompare(b.name))
    .slice(0, Math.max(1, Math.min(Number(options.limit) || 8, 24)));
  return { results, interpretedIntent: intent, total: results.length };
}

if (typeof module !== 'undefined' && module.exports) module.exports = { interpretQuery, searchTools };
if (typeof window !== 'undefined') window.BenitezSemanticSearch = { interpretQuery, searchTools };
