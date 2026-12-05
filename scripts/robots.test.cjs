const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');

const text = readFileSync(resolve(__dirname, '../public/robots.txt'), 'utf8');
const groups = [];
let group;
for (const raw of text.split(/\r?\n/)) {
  const line = raw.split('#')[0].trim();
  const match = line.match(/^(User-agent|Allow|Disallow):\s*(.*)$/i);
  if (!match) continue;
  const [, field, value] = match;
  if (field.toLowerCase() === 'user-agent') {
    if (!group || group.rules.length) {
      group = { agents: [], rules: [] };
      groups.push(group);
    }
    group.agents.push(value.toLowerCase());
  } else if (group) {
    group.rules.push({ allow: field.toLowerCase() === 'allow', path: value });
  }
}

function allowed(agent, path) {
  const specific = groups.filter(g => g.agents.includes(agent.toLowerCase()));
  const matched = specific.length ? specific : groups.filter(g => g.agents.includes('*'));
  const rules = matched.flatMap(g => g.rules).filter(r => r.path && path.startsWith(r.path));
  rules.sort((a, b) => b.path.length - a.path.length || Number(b.allow) - Number(a.allow));
  return rules[0]?.allow ?? true;
}

const agents = ['GPTBot', 'ChatGPT-User', 'OAI-SearchBot', 'OpenAI-SearchBot',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai',
  'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Meta-ExternalAgent',
  'Meta-ExternalFetcher', 'cohere-ai', 'Applebot-Extended'];

for (const agent of agents) {
  test(`${agent} is explicitly permitted to crawl public pages`, () => {
    assert.ok(groups.some(g => g.agents.includes(agent.toLowerCase())));
    for (const path of ['/', '/semi-truck-towing', '/services/heavy-duty', '/blog']) {
      assert.equal(allowed(agent, path), true);
    }
  });
  test(`${agent} must not crawl the internal report`, () => {
    assert.equal(allowed(agent, '/dg-seo-report'), false);
  });
}

test('custom agents can crawl public pages but not the internal report', () => {
  assert.equal(allowed('CustomAI-Agent', '/semi-truck-towing'), true);
  assert.equal(allowed('CustomAI-Agent', '/dg-seo-report'), false);
});