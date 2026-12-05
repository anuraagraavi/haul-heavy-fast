// Sitemap rules: every listed URL is an https://heavytowpro.com page that has a real route,
// listed once, never a noindex utility page, and the index lists every child sitemap.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const { resolve } = require('node:path');

const pub = resolve(__dirname, '../public');
const app = readFileSync(resolve(__dirname, '../src/App.tsx'), 'utf8');
const routes = new Set([...app.matchAll(/path="([^"]+)"/g)].map((m) => m[1]));
const locs = (f) => [...readFileSync(resolve(pub, f), 'utf8').matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((m) => m[1]);
const main = locs('sitemap.xml');
const NOINDEX = ['/sitemap', '/thank-you', '/dg-seo-report'];

test('every sitemap URL uses the preferred https non www host', () => {
  for (const u of main) assert.match(u, /^https:\/\/heavytowpro\.com\//, u);
});

test('every sitemap URL maps to a real route and is listed once', () => {
  assert.equal(new Set(main).size, main.length);
  for (const u of main) {
    const p = u.replace('https://heavytowpro.com', '') || '/';
    if (p === '/') continue;
    assert.ok(routes.has(p), `no route for ${p}`);
  }
});

test('noindex utility pages are not in the sitemap', () => {
  for (const p of NOINDEX) assert.ok(!main.includes(`https://heavytowpro.com${p}`), p);
});

test('index references each child sitemap and children cover the main sitemap', () => {
  const children = readdirSync(pub).filter((f) => /^sitemap-(?!index).+\.xml$/.test(f));
  const indexed = locs('sitemap-index.xml');
  for (const c of children) assert.ok(indexed.includes(`https://heavytowpro.com/${c}`), c);
  const childUrls = children.flatMap(locs);
  assert.deepEqual([...childUrls].sort(), [...main].sort());
});

// Every static router page is either in the sitemap or a documented noindex exclusion,
// so a new page cannot silently miss the sitemap.
test('every static route is in the sitemap or a documented exclusion', () => {
  const listed = new Set(main.map((u) => u.replace('https://heavytowpro.com', '') || '/'));
  const missing = [...routes].filter((p) => !p.includes(':') && p !== '*' && !listed.has(p) && !NOINDEX.includes(p));
  assert.deepEqual(missing, []);
});
