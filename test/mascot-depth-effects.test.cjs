const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('public hero mascot is not confined to a thumbnail-sized box and has layered depth effects', () => {
  assert.match(html, /#hybrid-home \.hybrid-hero-photo #zevara-mascot \.zm-character\s*\{[^}]*width:\s*min\(.*?\)/s,
    'hero mascot should scale responsively beyond a small fixed thumbnail');
  assert.match(html, /\.zm-character[^}]*perspective|\.zm-character[^}]*transform-style:\s*preserve-3d/s,
    'mascot should use layered depth styling');
  assert.match(html, /prefers-reduced-motion:\s*reduce/,
    'motion effects must respect reduced-motion preferences');
  assert.match(html, /@media\s*\(max-width:\s*640px\)[\s\S]*?\.zm-character/,
    'mascot sizing must remain responsive on mobile');
});
