'use strict';
// Property: every security rule in §5 belongs to exactly one scope row of §0.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const rules = fs.readFileSync(path.join(__dirname, '..', '.agent_rules', 'BASE_RULES.md'), 'utf8');

function scopeRows() {
  const table = rules.slice(rules.indexOf('## 0.'), rules.indexOf('## 1.'));
  return table.split('\n').filter((l) => l.startsWith('| **')).map((line) => {
    const covered = new Set();
    for (const [, from, to] of line.matchAll(/§(\d+(?:\.\d+)?)(?:–§(\d+(?:\.\d+)?))?/g)) {
      const [major, first] = from.split('.');
      if (!to) covered.add(from);
      else for (let n = Number(first); n <= Number(to.split('.')[1]); n++) covered.add(`${major}.${n}`);
    }
    return covered;
  });
}

test('each §5 rule is numbered in order and scoped exactly once', () => {
  const ids = [...rules.matchAll(/^- (5\.\d+) /gm)].map((m) => m[1]);
  assert.deepStrictEqual(ids, ids.map((_, i) => `5.${i + 1}`));
  const rows = scopeRows();
  for (const id of ids) {
    assert.strictEqual(rows.filter((r) => r.has(id)).length, 1, `§${id}`);
  }
});

test('not logging secrets applies to every project', () => {
  assert.ok(scopeRows()[0].has('4.5'));
});
