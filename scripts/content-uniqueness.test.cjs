// City page distinctness rules for the built site (run after `npm run build`).
// A rewritten city page must be mostly its own text, must not share FAQ text with another city,
// and no city page may show the old place name lists.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, existsSync } = require('node:fs');
const { resolve, join } = require('node:path');

const ROOT = resolve(__dirname, '..');
const DIST = join(ROOT, 'dist');

// Cities rewritten so far. Add each city here when its page is rewritten.
const REWRITTEN = ['san-jose', 'san-mateo', 'redwood-city', 'hayward', 'san-leandro', 'concord', 'stockton'];
const MIN_UNIQUE_SHARE = 0.5;

const cities = [...readFileSync(join(ROOT, 'public/sitemap.xml'), 'utf8').matchAll(/<loc>\s*https:\/\/heavytowpro\.com\/towing-([a-z-]+)\s*<\/loc>/g)]
  .map((m) => m[1])
  .filter((s) => s !== 'services');

const built = existsSync(join(DIST, 'index.html'));
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;|&rsquo;|’/g, "'").replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const cityName = (slug) => slug.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');

function mainHtml(slug) {
  const html = readFileSync(join(DIST, `towing-${slug}`, 'index.html'), 'utf8');
  const a = html.indexOf('<main');
  const b = html.lastIndexOf('</main>');
  return html.slice(a, b).replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ');
}
// One entry per block of visible text, with the city's own name neutralised.
function blocks(slug) {
  const name = cityName(slug);
  return decode(mainHtml(slug).replace(/<(?:\/)?(?:p|h[1-6]|li|div|section|article|summary|details|figure|figcaption|blockquote|label|button|a|span|option|ul)\b[^>]*>/g, '\n').replace(/<[^>]+>/g, ' '))
    .split('\n')
    .map((l) => l.split(name).join('{city}').replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}
const words = (lines) => lines.reduce((n, l) => n + l.split(' ').length, 0);
const faqText = (slug) => [...mainHtml(slug).matchAll(/<details[\s\S]*?<\/details>/g)]
  .flatMap((m) => decode(m[0].replace(/<\/summary>/g, '\n').replace(/<[^>]+>/g, ' ')).split('\n'))
  .map((l) => l.split(cityName(slug)).join('{city}').replace(/\s+/g, ' ').trim())
  .filter(Boolean);

test('build output exists', () => {
  assert.ok(built, 'dist/index.html not found: run npm run build before this suite');
});

test('all 26 city pages are present in the build', { skip: !built }, () => {
  assert.equal(cities.length, 26);
  for (const c of cities) assert.ok(existsSync(join(DIST, `towing-${c}`, 'index.html')), `${c} not prerendered`);
});

test('no city page shows place name lists', { skip: !built }, () => {
  const bad = [];
  for (const c of cities) {
    const h = mainHtml(c);
    if (/>\s*Neighborhoods\s*</.test(h) || /Freeways (&amp;|&|and) landmarks/.test(h)) bad.push(c);
    if (!/<details/.test(h)) bad.push(`${c}: below the fold content missing from build`);
  }
  assert.deepEqual(bad, []);
});

test('rewritten city pages are mostly their own text', { skip: !built }, () => {
  const all = Object.fromEntries(cities.map((c) => [c, blocks(c)]));
  const bad = [];
  for (const c of REWRITTEN) {
    const others = new Set(cities.filter((o) => o !== c).flatMap((o) => all[o]));
    const own = all[c].filter((l) => !others.has(l));
    const share = words(own) / words(all[c]);
    if (share < MIN_UNIQUE_SHARE) bad.push(`${c}: ${(share * 100).toFixed(0)}% unique`);
  }
  assert.deepEqual(bad, []);
});

test('rewritten city pages share no FAQ text with another city', { skip: !built }, () => {
  const all = Object.fromEntries(cities.map((c) => [c, faqText(c)]));
  const bad = [];
  for (const c of REWRITTEN) {
    const others = new Set(cities.filter((o) => o !== c).flatMap((o) => all[o]));
    for (const l of all[c]) if (others.has(l)) bad.push(`${c}: ${l.slice(0, 70)}`);
  }
  assert.deepEqual(bad, []);
});
