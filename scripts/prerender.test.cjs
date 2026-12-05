// Raw HTML metadata rules for the built site (run after `npm run build`).
// Each prerendered route must ship its own title, one description and one self canonical,
// never the site fallback, the slug fallback or another page's values. Public brand labels
// and held business claims are checked in the same raw HTML.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, existsSync } = require('node:fs');
const { resolve, join } = require('node:path');

const ROOT = resolve(__dirname, '..');
const DIST = join(ROOT, 'dist');
const SITE = 'https://heavytowpro.com';
const NOINDEX = new Set(['/thank-you']);

const routes = [...readFileSync(join(ROOT, 'public/sitemap.xml'), 'utf8').matchAll(/<loc>\s*https:\/\/heavytowpro\.com([^<]*?)\s*<\/loc>/g)]
  .map((m) => m[1] || '/');
const shell = readFileSync(join(ROOT, 'index.html'), 'utf8');
const SHELL_DESC = (shell.match(/<meta\s+name="description"\s+content="([^"]*)"/) || [])[1];
const SHELL_TITLE = (shell.match(/<title>([^<]*)<\/title>/) || [])[1];

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const file = (r) => (r === '/' ? join(DIST, 'index.html') : join(DIST, r, 'index.html'));
const head = (html) => html.slice(0, html.indexOf('</head>'));
const titleOf = (h) => decode((h.match(/<title[^>]*>([^<]*)<\/title>/) || [])[1] || '').trim();
const descs = (h) => [...h.matchAll(/<meta[^>]*name="description"[^>]*>/g)].map((m) => decode((m[0].match(/content="([^"]*)"/) || [])[1] || ''));
const canons = (h) => [...h.matchAll(/<link[^>]*rel="canonical"[^>]*>/g)].map((m) => (m[0].match(/href="([^"]*)"/) || [])[1]);
const slugTitle = (r) => r.split('/').pop().split('-').filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');

const built = existsSync(join(DIST, 'index.html'));

// Missing build output must fail the run, not pass it with skipped checks.
test('build output exists', () => {
  assert.ok(built, 'dist/index.html not found: run npm run build before this suite');
});

test('every sitemap route has its own title and one real description', { skip: !built }, () => {
  const bad = [];
  for (const r of routes) {
    if (!existsSync(file(r))) { bad.push(`${r}: not prerendered`); continue; }
    const h = head(readFileSync(file(r), 'utf8'));
    const t = titleOf(h);
    const d = descs(h);
    if (!t) bad.push(`${r}: no title`);
    if (r !== '/' && t === SHELL_TITLE) bad.push(`${r}: site fallback title`);
    // Slug fallback from scripts/prerender.cjs means the page's own Helmet never landed.
    if (r !== '/' && (t === `${slugTitle(r)} | Heavy Haulers` || /\| Heavy Haulers Blog$/.test(t) && t.startsWith(slugTitle(r)))) bad.push(`${r}: slug fallback title "${t}"`);
    if (d.length !== 1) bad.push(`${r}: ${d.length} descriptions`);
    if (r !== '/' && d[0] === SHELL_DESC) bad.push(`${r}: homepage description`);
    if (d[0] && d[0].length < 50) bad.push(`${r}: truncated description "${d[0]}"`);
  }
  assert.deepEqual(bad, []);
});

test('titles and descriptions are not shared between pages', { skip: !built }, () => {
  const seen = new Map();
  const dup = [];
  for (const r of routes) {
    if (!existsSync(file(r))) continue;
    const h = head(readFileSync(file(r), 'utf8'));
    for (const k of [`t:${titleOf(h)}`, `d:${descs(h)[0]}`]) {
      if (seen.has(k)) dup.push(`${r} shares ${k.slice(0, 2)} with ${seen.get(k)}`);
      else seen.set(k, r);
    }
  }
  assert.deepEqual(dup, []);
});

test('indexable routes carry one self canonical; the root fallback carries none', { skip: !built }, () => {
  const bad = [];
  for (const r of routes) {
    if (!existsSync(file(r))) continue;
    const c = canons(head(readFileSync(file(r), 'utf8')));
    if (r === '/') { if (c.length) bad.push(`/: fallback shell has canonical ${c}`); continue; }
    if (NOINDEX.has(r)) continue;
    if (c.length !== 1 || c[0].replace(/\/$/, '') !== `${SITE}${r}`.replace(/\/$/, '')) bad.push(`${r}: ${JSON.stringify(c)}`);
  }
  assert.deepEqual(bad, []);
});

test('public brand labels in head and schema use Heavy Haulers, not Heavy Tow Pro', { skip: !built }, () => {
  const bad = [];
  for (const r of routes) {
    if (!existsSync(file(r))) continue;
    const h = head(readFileSync(file(r), 'utf8'));
    const labels = [titleOf(h), ...descs(h), ...[...h.matchAll(/property="og:(?:title|description|site_name)"[^>]*content="([^"]*)"/g)].map((m) => m[1]),
      ...[...readFileSync(file(r), 'utf8').matchAll(/"name"\s*:\s*"([^"]*)"/g)].map((m) => m[1])];
    if (labels.some((l) => /heavy tow pro/i.test(l))) bad.push(r);
  }
  assert.deepEqual(bad, []);
});

// Claims held until the owner supplies evidence (see .lovable/claim-register.md).
const HELD = [
  [/aggregateRating|"reviewCount"|"ratingValue"/, 'rating schema'],
  [/50,000/, 'tow total'],
  [/75\+\s*ton/i, 'exact capacity'],
  [/#1\b|No\.\s?1 /, '#1 claim'],
  [/\bCTTA\b|\bITRA\b/, 'certification'],
  [/60[\s-]seconds?/i, '60 second ETA'],
  [/\bSLA (?:contracts?|guarantees?|response|accountability|agreements?|options)|service level agreement/i, 'SLA'], // a customer quoting their own SLA is not our claim,
  [/guaranteed response/i, 'guaranteed response time'],
  [/fleet contracts?\b|corporate contracts?\b/i, 'fleet contract'],
  [/priority dispatch/i, 'priority dispatch'],
  [/arrive (with)?in 15|towing in 15 minutes|respond within 15/i, '15 minutes as arrival'],
  [/quotes? (?:processed )?within 15 minutes|get back to you within 15|estimate within 15 minutes/i, '15 minute quote turnaround'],
  [/Heavy Haulers San Francisco/, 'unapproved brand variant'],
  [/Instant Pricing/i, 'instant pricing'],
];
// Blog articles are reviewed separately in the claim register; this gate covers service,
// landing, city, county and core pages.
const GATED = routes.filter((r) => !r.startsWith('/blog/'));

test('held claims do not appear in gated pages', { skip: !built }, () => {
  const bad = [];
  for (const r of GATED) {
    if (!existsSync(file(r))) continue;
    const html = readFileSync(file(r), 'utf8').replace(/<script type="module"[\s\S]*?<\/script>/g, '');
    for (const [rx, label] of HELD) if (rx.test(html)) bad.push(`${r}: ${label}`);
  }
  assert.deepEqual(bad, []);
});
