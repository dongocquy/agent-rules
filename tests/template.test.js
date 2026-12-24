'use strict';
// Template trong package phải khớp bản gốc và không chứa thông tin nội bộ.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const template = path.join(root, 'create-agent-rules', 'template');
const rules = fs.readdirSync(path.join(root, '.agent_rules')).sort();
const skills = fs.readdirSync(path.join(root, 'skills')).sort();
const shipped = [
  'AGENTS.md',
  ...rules.map((f) => path.join('.agent_rules', f)),
  ...skills.map((s) => path.join('skills', s, 'SKILL.md')),
];

test('template mirrors the source files', () => {
  assert.deepStrictEqual(fs.readdirSync(path.join(template, '.agent_rules')).sort(), rules);
  assert.deepStrictEqual(fs.readdirSync(path.join(template, 'skills')).sort(), skills);
  for (const file of shipped) {
    let source = fs.readFileSync(path.join(root, file), 'utf8');
    // The first line of the root AGENTS.md is a rule for this repo only.
    if (file === 'AGENTS.md') source = source.split('\n').slice(2).join('\n');
    assert.strictEqual(fs.readFileSync(path.join(template, file), 'utf8'), source, `${file} differs`);
  }
});

test('template has no internal identifiers and no dead links', () => {
  const internal = /hermes|nousresearch|dtgsoft|\/home\/|[a-z]{2}-[a-z]+-\d_[A-Za-z0-9]{9}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[1-7][0-9a-f]{3}-[0-9a-f]{12}|\b[a-z0-9]{26}\b/;
  for (const file of shipped) {
    const text = fs.readFileSync(path.join(template, file), 'utf8');
    const hit = text.split('\n').find((line) => internal.test(line) && !line.includes('00000000-'));
    assert.strictEqual(hit, undefined, `${file}: ${hit}`);
    for (const [, link] of text.matchAll(/\]\(([^)#\s]+)/g)) {
      if (!link.startsWith('http')) {
        assert.ok(fs.existsSync(path.join(template, path.dirname(file), link)), `${file}: ${link}`);
      }
    }
  }
});
