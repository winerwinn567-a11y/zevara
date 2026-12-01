'use strict';

const GOAL_TERMS = {
  'Research with sources': 'web research source citations cited answers research tools',
  'Work with an AI assistant': 'AI assistant writing learning research support',
  'Build and edit software': 'AI coding code editor software development codebase developer tools',
  'Plan product work': 'product management project management issue tracking product planning team planning',
  'Design and publish a website': 'website builder design publish websites CMS',
  'Build and publish an app': 'app development build apps application development full stack',
  'Combine AI work and coding': 'AI work agent coding assistant software development'
};

const TEAM_TERMS = {
  'Just me': 'solo individual freelancer',
  '2–10 people': 'small team collaboration',
  '11–50 people': 'growing organization team collaboration',
  '50+ people': 'large organization enterprise department'
};

const PRIORITY_TERMS = {
  'Easy to learn': 'easy to use beginner friendly simple intuitive',
  'Integrations': 'integrations API connected workflow',
  'Trust & security': 'security privacy compliance data protection',
  'Advanced features': 'advanced features customizable scalable'
};

function buildDiscoveryQuery(answers = {}) {
  const goals = Array.isArray(answers.goal) ? answers.goal : (answers.goal ? [answers.goal] : []);
  const parts = goals.flatMap(goal => [goal, GOAL_TERMS[goal] || '']);
  if (answers.team) parts.push(answers.team, TEAM_TERMS[answers.team] || '');
  if (answers.priority) parts.push(answers.priority, PRIORITY_TERMS[answers.priority] || '');
  return parts.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
}

function getSearchEngine(explicitEngine) {
  if (explicitEngine && typeof explicitEngine.searchTools === 'function') return explicitEngine;
  if (typeof module !== 'undefined' && module.exports) return require('../ai-search/search-engine.js');
  if (typeof window !== 'undefined' && window.BenitezSemanticSearch) return window.BenitezSemanticSearch;
  return null;
}

function isHttpsUrl(value) {
  try { return new URL(value).protocol === 'https:'; } catch (_) { return false; }
}

function findDiscoveryMatches(catalog, answers = {}, options = {}) {
  const query = buildDiscoveryQuery(answers);
  const engine = getSearchEngine(options.engine);
  if (!query || !Array.isArray(catalog) || !engine) {
    return { query, results: [], total: 0, caveats: [] };
  }

  const matches = engine.searchTools(catalog, query, { limit: options.limit || 24 }).results;
  const budget = String(answers.budget || '');
  const budgetSelected = budget === 'Free or freemium' || budget === 'Under $25 / month';
  const results = matches.map(tool => {
    let score = tool.relevanceScore || 0;
    const reasons = [...(tool.matchReasons || [])];
    const priceVerified = tool.priceVerificationStatus === 'verified';
    if (budgetSelected && priceVerified) {
      if (budget === 'Free or freemium' && tool.priceFree === true) {
        score += 4;
        reasons.unshift('Verified free plan is listed in the catalog');
      } else if (budget === 'Under $25 / month' && typeof tool.price === 'number' && tool.price <= 25) {
        score += 4;
        reasons.unshift('Verified catalog starting price is at or below $25');
      }
    }
    const priceLabel = !priceVerified
      ? 'Pricing not verified'
      : tool.priceFree === true
        ? 'Verified free plan'
        : typeof tool.price === 'number'
          ? 'Verified catalog starting price: $' + tool.price
          : 'Verified pricing amount not listed';
    return {
      ...tool,
      relevanceScore: Math.round(score * 10) / 10,
      matchReasons: [...new Set(reasons)].slice(0, 4),
      officialWebsiteUrl: isHttpsUrl(tool.officialWebsiteUrl) ? tool.officialWebsiteUrl : null,
      discoveryPriceLabel: priceLabel
    };
  }).sort((a, b) => b.relevanceScore - a.relevanceScore || a.name.localeCompare(b.name))
    .slice(0, Math.max(1, Math.min(Number(options.limit) || 12, 24)));

  const caveats = [];
  if (answers.team) caveats.push('Team size is included as discovery context, but the catalog does not contain verified seat-count suitability for every tool.');
  if (budgetSelected && !catalog.some(tool => tool.priceVerificationStatus === 'verified')) {
    caveats.push('No catalog pricing is currently marked verified. Budget was not used to exclude tools or claim affordability.');
  } else if (budgetSelected) {
    caveats.push('Budget preference only boosts tools with catalog pricing explicitly marked verified; confirm current prices with each vendor.');
  }
  return { query, results, total: results.length, caveats };
}

const api = { buildDiscoveryQuery, findDiscoveryMatches };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
if (typeof window !== 'undefined') window.BENITEZHConversationalDiscovery = api;
